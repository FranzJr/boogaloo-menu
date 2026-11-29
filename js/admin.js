/* Lógica del portal de staff: login (admin o colaborador), hub de secciones
   y gestión de pedidos en curso. */

const ADMIN_SESSION_KEY = 'boogaloo_admin_session_v1';
const fmt = (n) => '¥' + Number(n || 0).toLocaleString('ja-JP');

let identity = null; // { esAdmin, usuario|clienteId, nombre, token, rol? }
let currentFilter = 'activos';
let ordersCache = [];

function loadAdminSession() {
  try {
    return JSON.parse(localStorage.getItem(ADMIN_SESSION_KEY) || 'null');
  } catch (e) {
    return null;
  }
}
function saveAdminSession(s) {
  localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(s));
}
function clearAdminSession() {
  localStorage.removeItem(ADMIN_SESSION_KEY);
}

// Detecta quién está identificado en este navegador: primero admin (Usuarios),
// si no, un colaborador ya identificado en Session (misma sesión que usa el
// sitio de clientes y turnos.html, así no hay que loguearse dos veces).
function detectIdentity() {
  const admin = loadAdminSession();
  if (admin && admin.token) {
    return { esAdmin: true, usuario: admin.usuario, token: admin.token, rol: admin.rol, nombre: admin.usuario };
  }
  if (Session.isColaborador()) {
    return {
      esAdmin: false,
      clienteId: Session.data.clienteId,
      token: Session.data.token,
      nombre: Session.data.nombre,
    };
  }
  return null;
}

function authParams() {
  return identity.esAdmin ? { usuario: identity.usuario, token: identity.token } : { clienteId: identity.clienteId, token: identity.token };
}

function identityLabel() {
  return identity.esAdmin ? identity.usuario + ' · ' + (identity.rol || 'admin') : identity.nombre;
}

// ---------------- Vistas ----------------

function hideAllViews() {
  mountSiteNav('site-nav-mount', '');
  document.getElementById('login-view').style.display = 'none';
  document.getElementById('hub-view').style.display = 'none';
  document.getElementById('panel-view').style.display = 'none';
  document.getElementById('reservas-view').style.display = 'none';
  document.getElementById('menu-view').style.display = 'none';
  document.getElementById('inscripciones-view').style.display = 'none';
  document.getElementById('inventario-view').style.display = 'none';
  document.getElementById('analytics-view').style.display = 'none';
  document.getElementById('hygiene-view').style.display = 'none';
  document.getElementById('ventas-view').style.display = 'none';
  document.getElementById('recibos-view').style.display = 'none';
  document.getElementById('notificaciones-view').style.display = 'none';
}

function showLogin(message) {
  hideAllViews();
  document.getElementById('login-view').style.display = 'block';
  const err = document.getElementById('login-error');
  if (message) {
    err.textContent = message;
    err.classList.add('show');
  } else {
    err.classList.remove('show');
  }
}

function showHub() {
  hideAllViews();
  document.getElementById('hub-view').style.display = 'block';
  document.getElementById('hub-who-label').textContent = identityLabel();
  // La analítica (tráfico del sitio) queda reservada al admin, igual que nómina.
  document.getElementById('hub-analytics-btn').style.display = identity.esAdmin ? '' : 'none';
  document.getElementById('hub-ventas-btn').style.display = identity.esAdmin ? '' : 'none';
}

function showPanel() {
  hideAllViews();
  document.getElementById('panel-view').style.display = 'block';
  document.getElementById('who-label').textContent = identityLabel();
  fetchOrders();
}

function showReservas() {
  hideAllViews();
  document.getElementById('reservas-view').style.display = 'block';
  document.getElementById('reservas-who-label').textContent = identityLabel();
  fetchReservas();
  fetchHorarioSemanal();
}

function showInscripciones() {
  hideAllViews();
  document.getElementById('inscripciones-view').style.display = 'block';
  document.getElementById('inscripciones-who-label').textContent = identityLabel();
  fetchInscripciones();
}

function showMenuAdmin() {
  hideAllViews();
  document.getElementById('menu-view').style.display = 'block';
  document.getElementById('menu-who-label').textContent = identityLabel();
  fetchAgotados();
  fetchInsumos();
  fetchRecetas();
  loadSiteConfig();
}

function showInventario() {
  hideAllViews();
  document.getElementById('inventario-view').style.display = 'block';
  document.getElementById('inventario-who-label').textContent = identityLabel();
  fetchInsumos();
}

function showHygiene() {
  hideAllViews();
  document.getElementById('hygiene-view').style.display = 'block';
  document.getElementById('hygiene-who-label').textContent = identityLabel();
  renderHygieneCalendar();
  loadHygieneClosedDays().then(loadHygieneMonth);
}

// Configuración del sitio (solo admin): mostrar/ocultar el aviso de envíos en el home.
async function loadSiteConfig() {
  const box = document.getElementById('site-config');
  box.style.display = identity.esAdmin ? 'block' : 'none';
  if (!identity.esAdmin) return;
  document.getElementById('cfg-ship-banner-label').textContent = I18n.t('cfgShipBanner');
  try {
    const res = await apiCall('obtenerConfig', {});
    document.getElementById('cfg-ship-banner').checked = !!res.config.shipBanner;
  } catch (err) {
    document.getElementById('cfg-saved').textContent = err.message;
  }
}

document.getElementById('cfg-ship-banner').addEventListener('change', async (e) => {
  const cb = e.target;
  const note = document.getElementById('cfg-saved');
  cb.disabled = true;
  try {
    await apiCall('guardarConfig', { ...authParams(), clave: 'shipBanner', valor: cb.checked });
    note.textContent = I18n.t('cfgSaved');
  } catch (err) {
    cb.checked = !cb.checked;
    note.textContent = I18n.t('couldNotUpdatePrefix') + err.message;
  }
  cb.disabled = false;
});

// ---------------- Analítica (datos de ejemplo — ver js/analytics-data.js) ----------------

let anData = null;
let anTimer = null;

async function loadAnalytics(silent) {
  const msg = document.getElementById('an-status');
  if (!silent) msg.textContent = I18n.t('loadingText');
  try {
    anData = await fetchAnalyticsData();
    msg.textContent = anData.dataSince ? I18n.t('anDataSince', anData.dataSince) : '';
    renderAnalytics();
  } catch (err) {
    if (err.codigo === 'noAutorizado' || err.codigo === 'sesionExpirada') {
      identity = null;
      clearAdminSession();
      Session.clear();
      showLogin(I18n.t('sessionExpiredMsg'));
      return;
    }
    msg.textContent = I18n.t('errorLoadingPrefix') + err.message;
  }
}

function showAnalytics() {
  hideAllViews();
  document.getElementById('analytics-view').style.display = 'block';
  document.getElementById('analytics-who-label').textContent = identityLabel();
  loadAnalytics(false);
  clearInterval(anTimer);
  // "En línea ahora" cambia rápido: se refresca solo mientras el panel está abierto.
  anTimer = setInterval(() => {
    if (document.getElementById('analytics-view').style.display === 'none') return clearInterval(anTimer);
    loadAnalytics(true);
  }, 30000);
}

function anLangText(field) {
  const lang = (typeof I18n !== 'undefined' && I18n.lang) || 'es';
  return field[lang] || field.es || '';
}

function renderAnalytics() {
  renderAnKpis();
  renderAnTrendChart();
  renderAnByPageChart();
  renderAnDeviceChart();
  renderAnFunnelChart();
  renderAnHoursChart();
  renderAnSourcesChart();
  renderAnLanguagesChart();
  renderAnRecommendations();
  renderAnVisitorsTable();
}

function anPctLabel(n) {
  const sign = n > 0 ? '+' : '';
  return sign + Math.round(n) + '%';
}

function renderAnKpis() {
  const d = anData;
  const trendToday = ((d.visitsToday - d.visitsYesterday) / Math.max(1, d.visitsYesterday)) * 100;
  const trendMonth = ((d.visitsThisMonth - d.visitsLastMonthToDate) / Math.max(1, d.visitsLastMonthToDate)) * 100;
  const tiles = [
    {
      live: true,
      value: String(d.onlineNow),
      label: `<span class="an-live-dot"></span>${I18n.t('anOnlineNow')}`,
    },
    {
      value: String(d.visitsToday),
      label: I18n.t('anVisitsToday'),
      trend: trendToday,
      trendText: d.visitsYesterday > 0 ? I18n.t('anVsYesterday', anPctLabel(trendToday)) : '',
    },
    {
      value: d.visitsThisMonth.toLocaleString('ja-JP'),
      label: I18n.t('anVisitsMonth'),
      trend: trendMonth,
      trendText: d.visitsLastMonthToDate > 0 ? I18n.t('anVsLastMonth', anPctLabel(trendMonth)) : '',
    },
    { value: d.conversionPct.toFixed(1) + '%', label: I18n.t('anConversion') },
    { value: I18n.t('anMinutesShort', d.avgSessionMinutes), label: I18n.t('anAvgSession') },
    { value: d.bounceRatePct + '%', label: I18n.t('anBounceRate') },
  ];
  document.getElementById('an-kpis').innerHTML = tiles.map((tile) => `
    <div class="st${tile.live ? ' an-live' : ''}">
      <b>${tile.value}</b>
      <small>${tile.label}</small>
      ${tile.trendText ? `<small class="an-kpi-trend ${tile.trend >= 0 ? 'up' : 'down'}">${tile.trendText}</small>` : ''}
    </div>
  `).join('');
}

function renderAnTrendChart() {
  const series = anData.dailySeries;
  const n = series.length;
  const W = 640, H = 200, mL = 34, mR = 10, mT = 14, mB = 24;
  const plotW = W - mL - mR, plotH = H - mT - mB;
  const maxVal = Math.max(1, ...series.map((d) => d.visits)) * 1.15;
  const x = (i) => mL + (n > 1 ? i / (n - 1) : 0) * plotW;
  const y = (v) => mT + plotH - (v / maxVal) * plotH;

  const linePath = series.map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(d.visits).toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${x(n - 1).toFixed(1)},${(mT + plotH).toFixed(1)} L${x(0).toFixed(1)},${(mT + plotH).toFixed(1)} Z`;

  const gridVals = [0, Math.round(maxVal / 2), Math.round(maxVal)];
  const gridLines = gridVals.map((v) => `
    <line x1="${mL}" y1="${y(v).toFixed(1)}" x2="${W - mR}" y2="${y(v).toFixed(1)}" stroke="var(--border)" stroke-width="1" />
    <text x="0" y="${(y(v) + 3).toFixed(1)}" font-size="9" fill="var(--ink-soft)">${v}</text>
  `).join('');

  const labelIdxs = [0, Math.floor((n - 1) / 2), n - 1];
  const dateLabels = labelIdxs.map((i) => `
    <text x="${x(i).toFixed(1)}" y="${H - 4}" font-size="9" fill="var(--ink-soft)" text-anchor="${i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}">${series[i].date.slice(5)}</text>
  `).join('');

  document.getElementById('an-trend-chart').innerHTML = `
    <div class="an-trend-wrap">
      <svg class="an-trend-svg" viewBox="0 0 ${W} ${H}" id="an-trend-svg">
        <defs>
          <linearGradient id="an-trend-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--co-blue)" stop-opacity="0.35" />
            <stop offset="100%" stop-color="var(--co-blue)" stop-opacity="0" />
          </linearGradient>
        </defs>
        ${gridLines}
        <path class="an-trend-area" d="${areaPath}" />
        <path class="an-trend-line" d="${linePath}" />
        <line class="an-trend-guide" id="an-trend-guide" x1="0" y1="${mT}" x2="0" y2="${mT + plotH}" />
        <circle class="an-trend-dot" id="an-trend-dot" r="4" cx="0" cy="0" />
        ${dateLabels}
        <rect class="an-trend-hit" id="an-trend-hit" x="${mL}" y="0" width="${plotW}" height="${H}" />
      </svg>
      <div class="an-tooltip" id="an-trend-tooltip"></div>
    </div>
  `;

  const svg = document.getElementById('an-trend-svg');
  const hit = document.getElementById('an-trend-hit');
  const guide = document.getElementById('an-trend-guide');
  const dot = document.getElementById('an-trend-dot');
  const tooltip = document.getElementById('an-trend-tooltip');
  const wrap = svg.parentElement;

  function showAt(clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    const fraction = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const i = Math.round(fraction * (n - 1));
    const px = x(i), py = y(series[i].visits);
    guide.setAttribute('x1', px); guide.setAttribute('x2', px);
    guide.classList.add('show');
    dot.setAttribute('cx', px); dot.setAttribute('cy', py);
    dot.classList.add('show');
    const wrapRect = wrap.getBoundingClientRect();
    tooltip.textContent = `${series[i].date} — ${series[i].visits}`;
    tooltip.style.left = (clientX - wrapRect.left) + 'px';
    tooltip.style.top = (clientY - wrapRect.top) + 'px';
    tooltip.classList.add('show');
  }
  function hide() {
    guide.classList.remove('show');
    dot.classList.remove('show');
    tooltip.classList.remove('show');
  }
  hit.addEventListener('mousemove', (e) => showAt(e.clientX, e.clientY));
  hit.addEventListener('mouseleave', hide);
  hit.addEventListener('touchmove', (e) => {
    if (e.touches[0]) showAt(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  hit.addEventListener('touchend', hide);
}

function renderAnByPageChart() {
  const pages = anData.byPage;
  const max = Math.max(1, ...pages.map((p) => p.visits));
  document.getElementById('an-bypage-chart').innerHTML = pages.map((p) => `
    <div class="an-bar-row">
      <div class="an-bar-label"><span>${anLangText(p.nombre)}</span><span class="n">${p.visits}</span></div>
      <div class="an-bar-track"><div class="an-bar-fill" style="width:${Math.max(4, (p.visits / max) * 100)}%;"></div></div>
    </div>
  `).join('');
}

function renderAnDeviceChart() {
  const dv = anData.device;
  const rows = [
    { label: I18n.t('anDeviceMobile'), pct: dv.mobilePct },
    { label: I18n.t('anDeviceDesktop'), pct: dv.desktopPct },
    { label: I18n.t('anDeviceTablet'), pct: dv.tabletPct },
  ];
  document.getElementById('an-device-chart').innerHTML = rows.map((r) => `
    <div class="an-bar-row">
      <div class="an-bar-label"><span>${r.label}</span><span class="n">${r.pct}%</span></div>
      <div class="an-bar-track"><div class="an-bar-fill" style="width:${Math.max(4, r.pct)}%;"></div></div>
    </div>
  `).join('');
}

function renderAnFunnelChart() {
  const f = anData.funnel;
  const stages = [
    { key: 'visits', label: I18n.t('anFunnelVisits'), value: f.visits, tint: 0.25 },
    { key: 'viewedMenu', label: I18n.t('anFunnelViewedMenu'), value: f.viewedMenu, tint: 0.5 },
    { key: 'addedCart', label: I18n.t('anFunnelAddedCart'), value: f.addedCart, tint: 0.72 },
    { key: 'completed', label: I18n.t('anFunnelCompleted'), value: f.completed, tint: 1 },
  ];
  const max = Math.max(1, stages[0].value);
  document.getElementById('an-funnel-chart').innerHTML = stages.map((s) => `
    <div class="an-funnel-row">
      <div class="an-funnel-label"><span>${s.label}</span><span class="pct">${s.value.toLocaleString('ja-JP')} (${Math.round((s.value / max) * 100)}%)</span></div>
      <div class="an-funnel-track"><div class="an-funnel-fill" style="width:${Math.max(4, (s.value / max) * 100)}%; background: color-mix(in srgb, var(--co-blue) ${Math.round(s.tint * 100)}%, #cfe0f2);"></div></div>
    </div>
  `).join('');
}

function renderAnHoursChart() {
  const hours = anData.hours;
  const max = Math.max(1, ...hours);
  const W = 640, H = 120, base = 100, bw = W / 24;
  const bars = hours.map((v, h) => {
    const bh = Math.max(v ? 3 : 0, (v / max) * 80);
    return `<rect x="${(h * bw + 2).toFixed(1)}" y="${(base - bh).toFixed(1)}" width="${(bw - 4).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="var(--co-blue)" opacity="${v === max ? 1 : 0.45}"><title>${String(h).padStart(2, '0')}:00 — ${v}</title></rect>`;
  }).join('');
  const labels = [0, 6, 12, 18, 23].map((h) => `<text x="${(h * bw + bw / 2).toFixed(1)}" y="116" font-size="9" fill="var(--ink-soft)" text-anchor="middle">${String(h).padStart(2, '0')}</text>`).join('');
  document.getElementById('an-hours-chart').innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;">${bars}${labels}</svg>`;
}

function anBarList(rows, total) {
  return rows.map((r) => `
    <div class="an-bar-row">
      <div class="an-bar-label"><span>${r.label}</span><span class="n">${Math.round((r.v / total) * 100)}%</span></div>
      <div class="an-bar-track"><div class="an-bar-fill" style="width:${Math.max(4, (r.v / total) * 100)}%;"></div></div>
    </div>`).join('');
}

function renderAnSourcesChart() {
  const total = anData.sources.reduce((s, x) => s + x.v, 0);
  document.getElementById('an-sources-chart').innerHTML = total
    ? anBarList(anData.sources.map((x) => ({ label: anLangText(AN_SOURCES[x.k] || AN_SOURCES.otro), v: x.v })), total)
    : `<p class="subt">${I18n.t('anNoDataShort')}</p>`;
}

function renderAnLanguagesChart() {
  const total = anData.languages.reduce((s, x) => s + x.v, 0);
  const names = { es: 'Español', en: 'English', ja: '日本語', pt: 'Português' };
  document.getElementById('an-languages-chart').innerHTML = total
    ? anBarList(anData.languages.map((x) => ({ label: names[x.k] || x.k.toUpperCase(), v: x.v })), total)
    : `<p class="subt">${I18n.t('anNoDataShort')}</p>`;
}

function renderAnRecommendations() {
  const lang = (typeof I18n !== 'undefined' && I18n.lang) || 'es';
  const recs = computeAnRecommendations(anData, lang);
  document.getElementById('an-recommendations').innerHTML = recs.map((r) => `
    <div class="an-rec ${r.severity}">
      <span class="an-rec-dot"></span>
      <div>
        <p class="an-rec-title">${r.title}</p>
        <p class="an-rec-body">${r.body}</p>
      </div>
    </div>
  `).join('');
}

function renderAnVisitorsTable() {
  const rows = anData.visitorsToday;
  const deviceLabel = { mobile: I18n.t('anDeviceMobile'), desktop: I18n.t('anDeviceDesktop'), tablet: I18n.t('anDeviceTablet') };
  document.getElementById('an-visitors-table').innerHTML = `
    <thead>
      <tr>
        <th>${I18n.t('anColVisitorId')}</th>
        <th>${I18n.t('anColFirstSeen')}</th>
        <th>${I18n.t('anColPages')}</th>
        <th>${I18n.t('anColLastPage')}</th>
        <th>${I18n.t('anColDevice')}</th>
        <th>${I18n.t('anColType')}</th>
      </tr>
    </thead>
    <tbody>
      ${rows.map((v) => `
        <tr>
          <td>${v.id}</td>
          <td>${v.firstSeen}</td>
          <td>${v.pages}</td>
          <td>${anLangText(v.lastPage.nombre)}</td>
          <td>${deviceLabel[v.device]}</td>
          <td><span class="an-type-tag ${v.isNew ? 'new' : 'returning'}">${v.isNew ? I18n.t('anNew') : I18n.t('anReturning')}</span></td>
        </tr>
      `).join('')}
    </tbody>
  `;
}

document.getElementById('login-btn').addEventListener('click', doLogin);
document.getElementById('login-clave').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') doLogin();
});

async function doLogin() {
  const usuario = document.getElementById('login-usuario').value.trim();
  const clave = document.getElementById('login-clave').value;
  if (!usuario || !clave) return showLogin(I18n.t('fillUserPassError'));
  const btn = document.getElementById('login-btn');
  btn.disabled = true;
  btn.textContent = I18n.t('enteringBtn');
  try {
    const res = await apiCall('loginAdmin', { usuario, clave });
    saveAdminSession({ usuario: res.usuario, token: res.token, rol: res.rol });
    identity = { esAdmin: true, usuario: res.usuario, token: res.token, rol: res.rol, nombre: res.usuario };
    showLogin(null);
    routeFromHash();
    return;
  } catch (err) {
    // No es admin: intenta como colaborador (mismo campo usado como correo).
    try {
      const res = await apiCall('loginCliente', { email: usuario, clave });
      if (res.cliente.rol !== 'colaborador') {
        // No revela si la cuenta existe: mismo mensaje que credenciales inválidas.
        throw new Error(I18n.t('wrongCredentialsError'));
      }
      Session.setCliente(res.cliente);
      identity = { esAdmin: false, clienteId: res.cliente.id, token: res.cliente.token, nombre: res.cliente.nombre };
      showLogin(null);
      routeFromHash();
      return;
    } catch (err2) {
      showLogin(I18n.t('wrongCredentialsError'));
    }
  } finally {
    btn.disabled = false;
    btn.textContent = I18n.t('enterBtn');
  }
}

function doLogout() {
  if (identity && identity.esAdmin) {
    clearAdminSession();
  } else {
    Session.clear();
  }
  identity = null;
  showLogin(null);
}

document.getElementById('hub-logout-btn').addEventListener('click', doLogout);
document.getElementById('logout-btn').addEventListener('click', doLogout);
document.getElementById('reservas-logout-btn').addEventListener('click', doLogout);
document.getElementById('menu-logout-btn').addEventListener('click', doLogout);
document.getElementById('inventario-logout-btn').addEventListener('click', doLogout);
document.getElementById('hygiene-logout-btn').addEventListener('click', doLogout);

document.getElementById('hub-pedidos-btn').addEventListener('click', () => (location.hash = 'pedidos'));
document.getElementById('hub-turnos-btn').addEventListener('click', () => {
  window.location.href = 'turnos.html';
});
document.getElementById('hub-reservas-btn').addEventListener('click', () => (location.hash = 'reservas'));
document.getElementById('hub-menu-btn').addEventListener('click', () => (location.hash = 'menu'));
document.getElementById('hub-eventos-btn').addEventListener('click', () => (location.hash = 'eventos'));
document.getElementById('inscripciones-back-to-hub-btn').addEventListener('click', goHub);
document.getElementById('inscripciones-logout-btn').addEventListener('click', doLogout);
document.getElementById('hub-inventario-btn').addEventListener('click', () => (location.hash = 'inventario'));
document.getElementById('hub-analytics-btn').addEventListener('click', () => (location.hash = 'analitica'));
document.getElementById('hub-ventas-btn').addEventListener('click', () => (location.hash = 'ventas'));
document.getElementById('hub-recibos-btn').addEventListener('click', () => (location.hash = 'recibos'));
document.getElementById('rcl-back-btn').addEventListener('click', goHub);
document.getElementById('rcl-logout-btn').addEventListener('click', doLogout);
document.getElementById('rcl-refresh-btn').addEventListener('click', () => loadRecibos(false));

document.getElementById('hub-notificaciones-btn').addEventListener('click', () => (location.hash = 'notificaciones'));
document.getElementById('ntf-back-btn').addEventListener('click', goHub);
document.getElementById('ntf-logout-btn').addEventListener('click', doLogout);
document.getElementById('ntf-refresh-btn').addEventListener('click', () => loadNotificaciones(false));
document.getElementById('vt-back-btn').addEventListener('click', goHub);
document.getElementById('vt-logout-btn').addEventListener('click', doLogout);
document.getElementById('vt-refresh-btn').addEventListener('click', () => loadVentas(false));
document.getElementById('hub-higiene-btn').addEventListener('click', () => (location.hash = 'higiene'));
document.getElementById('back-to-hub-btn').addEventListener('click', goHub);
document.getElementById('reservas-back-to-hub-btn').addEventListener('click', goHub);
document.getElementById('inventario-back-to-hub-btn').addEventListener('click', goHub);
document.getElementById('menu-back-to-hub-btn').addEventListener('click', goHub);
document.getElementById('analytics-back-to-hub-btn').addEventListener('click', goHub);
document.getElementById('hygiene-back-to-hub-btn').addEventListener('click', goHub);
document.getElementById('analytics-logout-btn').addEventListener('click', doLogout);
document.getElementById('analytics-regenerate-btn').addEventListener('click', () => loadAnalytics(false));

document.getElementById('refresh-btn').addEventListener('click', fetchOrders);

document.getElementById('filter-row').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  document.querySelectorAll('#filter-row [data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
  renderOrders();
});

async function fetchOrders() {
  const list = document.getElementById('orders-list');
  list.innerHTML = `<div class="empty-state">${I18n.t('loadingOrders')}</div>`;
  try {
    const res = await apiCall('listarPedidos', authParams());
    ordersCache = res.pedidos;
    renderOrders();
  } catch (err) {
    if (err.codigo === 'noAutorizado' || err.codigo === 'sesionExpirada') {
      identity = null;
      clearAdminSession();
      Session.clear();
      showLogin(I18n.t('sessionExpiredMsg'));
      return;
    }
    list.innerHTML = `<div class="empty-state">${I18n.t('errorLoadingPrefix')}${err.message}</div>`;
  }
}

function estadoClass(estado) {
  const e = (estado || '').toLowerCase();
  if (e === 'cobrado') return 'cobrado';
  if (e === 'entregado') return 'entregado';
  return 'pendiente';
}

function estadoLabel(estado) {
  const e = (estado || '').toLowerCase();
  if (e === 'cobrado') return I18n.t('statusCobrado');
  if (e === 'entregado') return I18n.t('statusEntregado');
  return I18n.t('statusPendiente');
}

// Lista plana de <option> con todos los productos del menú (para el
// selector de "agregar item" en un pedido existente y en el pedido nuevo).
function menuItemOptionsHtml() {
  return MENU_CATEGORIES.map((cat) =>
    (cat.items || [])
      .map((it) => `<option value="${it.sku}">${mi(it.nombre)} — ${fmt(it.precio)}</option>`)
      .join('')
  ).join('');
}

function renderOrders() {
  const list = document.getElementById('orders-list');
  let pedidos = ordersCache;
  if (currentFilter === 'activos') pedidos = pedidos.filter((p) => p.Estado !== 'Cobrado');
  if (currentFilter === 'cobrados') pedidos = pedidos.filter((p) => p.Estado === 'Cobrado');

  if (!pedidos.length) {
    list.innerHTML = `<div class="empty-state">${I18n.t('noOrdersView')}</div>`;
    return;
  }

  const opciones = menuItemOptionsHtml();

  list.innerHTML = pedidos
    .map((p) => {
      const fecha = new Date(p.Fecha).toLocaleString('ja-JP');
      const pagado = p.Pagado === 'Si' || p.Pagado === true;
      const itemsHtml = p.Items.map(
        (it, idx) => `
        <div class="order-item-row">
          <button class="check-toggle ${it.entregado ? 'done' : ''}" data-pedido="${p.ID}" data-sku="${it.sku}" data-entregado="${!it.entregado}" type="button" title="${I18n.t('markDeliveredTitle')}">${it.entregado ? '✓' : ''}</button>
          <span class="n">${it.cantidad}x ${it.nombre}</span>
          <span class="p">${fmt(it.subtotal)}</span>
          ${pagado ? '' : `<button class="item-remove-btn" data-quitar-pedido="${p.ID}" data-item-index="${idx}" type="button" title="${I18n.t('removeItemBtn')}">×</button>`}
        </div>`
      ).join('');

      const addItemHtml = pagado
        ? ''
        : `
        <div class="order-add-item" data-order-add>
          <select class="order-add-select">${opciones}</select>
          <input type="number" class="order-add-qty" min="1" value="1" />
          <button class="ghost-btn" data-agregar-item="${p.ID}" type="button">${I18n.t('addItemToOrderBtn')}</button>
        </div>`;

      return `
      <div class="order-card">
        <div class="order-card-head">
          <div>
            <div class="id">${p.ID}</div>
            <div class="meta">${fecha} · ${p.Cliente} (${p.Tipo})${p.Telefono ? ' · ' + p.Telefono : ''}</div>
          </div>
          <span class="status-tag ${estadoClass(p.Estado)}">${estadoLabel(p.Estado)}</span>
        </div>
        <div class="order-items">${itemsHtml}</div>
        ${addItemHtml}
        <div class="order-card-footer">
          <span class="order-total">${I18n.t('totalPrefix')}${fmt(p.Total)}</span>
          <div class="order-actions">
            <button class="btn-paid ${pagado ? 'done' : ''}" data-pagar="${p.ID}" data-valor="${!pagado}" type="button">
              ${pagado ? I18n.t('paidDoneBtn') : I18n.t('markPaidBtn')}
            </button>
            <button class="ghost-btn" data-recibo="${p.ID}" type="button">${p.ReciboToken ? '🧾 ' : ''}${I18n.t('rcAdminBtn')}</button>
            <button class="ghost-btn" data-eliminar="${p.ID}" type="button">${I18n.t('deleteBtn')}</button>
          </div>
        </div>
      </div>`;
    })
    .join('');
}

document.getElementById('orders-list').addEventListener('click', async (e) => {
  const toggleBtn = e.target.closest('[data-pedido]');
  const pagarBtn = e.target.closest('[data-pagar]');
  const eliminarBtn = e.target.closest('[data-eliminar]');
  const quitarBtn = e.target.closest('[data-quitar-pedido]');
  const agregarBtn = e.target.closest('[data-agregar-item]');
  const reciboBtn = e.target.closest('[data-recibo]');

  if (reciboBtn) {
    openReceiptModal(reciboBtn.dataset.recibo, 'pedido');
    return;
  }

  if (quitarBtn) {
    if (!confirm(I18n.t('confirmRemoveItem'))) return;
    quitarBtn.disabled = true;
    try {
      await apiCall('quitarItemPedido', {
        ...authParams(),
        pedidoId: quitarBtn.dataset.quitarPedido,
        itemIndex: quitarBtn.dataset.itemIndex,
      });
      await fetchOrders();
    } catch (err) {
      alert(I18n.t('couldNotUpdatePrefix') + err.message);
      quitarBtn.disabled = false;
    }
    return;
  }

  if (agregarBtn) {
    const card = agregarBtn.closest('[data-order-add]');
    const sku = card.querySelector('.order-add-select').value;
    const cantidad = Math.max(1, parseInt(card.querySelector('.order-add-qty').value, 10) || 1);
    agregarBtn.disabled = true;
    try {
      await apiCall('agregarItems', {
        ...authParams(),
        pedidoId: agregarBtn.dataset.agregarItem,
        items: [{ sku, cantidad }],
      });
      await fetchOrders();
    } catch (err) {
      alert(I18n.t('couldNotUpdatePrefix') + err.message);
      agregarBtn.disabled = false;
    }
    return;
  }

  if (toggleBtn) {
    toggleBtn.disabled = true;
    try {
      await apiCall('actualizarPedido', {
        ...authParams(),
        pedidoId: toggleBtn.dataset.pedido,
        itemSku: toggleBtn.dataset.sku,
        entregado: toggleBtn.dataset.entregado === 'true',
      });
      await fetchOrders();
    } catch (err) {
      alert(I18n.t('couldNotUpdatePrefix') + err.message);
      toggleBtn.disabled = false;
    }
    return;
  }

  if (pagarBtn) {
    pagarBtn.disabled = true;
    try {
      await apiCall('actualizarPedido', {
        ...authParams(),
        pedidoId: pagarBtn.dataset.pagar,
        pagado: pagarBtn.dataset.valor === 'true',
      });
      await fetchOrders();
    } catch (err) {
      alert(I18n.t('couldNotUpdatePrefix') + err.message);
      pagarBtn.disabled = false;
    }
    return;
  }

  if (eliminarBtn) {
    if (!confirm(I18n.t('confirmDelete', eliminarBtn.dataset.eliminar))) return;
    eliminarBtn.disabled = true;
    try {
      await apiCall('eliminarPedido', {
        ...authParams(),
        pedidoId: eliminarBtn.dataset.eliminar,
      });
      await fetchOrders();
    } catch (err) {
      alert(I18n.t('couldNotDeletePrefix') + err.message);
      eliminarBtn.disabled = false;
    }
  }
});

// ---------------- Nuevo pedido manual (mesa/cliente sin cuenta) ----------------
// Crea un pedido nuevo e independiente -- nunca se agrega a un pedido
// existente, así que dos clientes nunca terminan mezclados en el mismo pedido.

let nuevoPedidoItems = []; // [{sku, cantidad}]

function renderNewOrderModal() {
  const body = document.getElementById('new-order-modal-body');
  const itemsHtml = nuevoPedidoItems.length
    ? nuevoPedidoItems
        .map((it, idx) => {
          const def = MENU_INDEX[it.sku];
          return `
        <div class="order-item-row">
          <span class="n">${it.cantidad}x ${mi(def.nombre)}</span>
          <span class="p">${fmt(def.precio * it.cantidad)}</span>
          <button class="item-remove-btn" data-quitar-nuevo="${idx}" type="button" title="${I18n.t('removeItemBtn')}">×</button>
        </div>`;
        })
        .join('')
    : `<p class="subt">${I18n.t('newOrderNoItems')}</p>`;

  const total = nuevoPedidoItems.reduce((s, it) => s + MENU_INDEX[it.sku].precio * it.cantidad, 0);

  body.innerHTML = `
    <h2>${I18n.t('newOrderTitle')}</h2>
    <div class="form-error" id="new-order-error" style="display:none;"></div>
    <div class="field"><label>${I18n.t('newOrderNameLabel')}</label><input id="new-order-nombre" type="text" /></div>
    <div class="field"><label>${I18n.t('newOrderPhoneLabel')}</label><input id="new-order-telefono" type="text" /></div>
    <div class="order-add-item" data-order-add>
      <select class="order-add-select" id="new-order-select">${menuItemOptionsHtml()}</select>
      <input type="number" class="order-add-qty" id="new-order-qty" min="1" value="1" />
      <button class="ghost-btn" id="new-order-add-btn" type="button">${I18n.t('addItemToOrderBtn')}</button>
    </div>
    <div class="order-items" style="margin:10px 0;">${itemsHtml}</div>
    <div class="order-total" style="margin-bottom:14px;">${I18n.t('totalPrefix')}${fmt(total)}</div>
    <button class="primary-btn" id="new-order-submit-btn" type="button" style="width:100%;">${I18n.t('newOrderSubmitBtn')}</button>
    <button class="link-btn" id="new-order-cancel-btn" type="button" style="width:100%; margin-top:8px;">${I18n.t('cancelBtn')}</button>
  `;

  document.getElementById('new-order-add-btn').addEventListener('click', () => {
    const sku = document.getElementById('new-order-select').value;
    const cantidad = Math.max(1, parseInt(document.getElementById('new-order-qty').value, 10) || 1);
    const existing = nuevoPedidoItems.find((it) => it.sku === sku);
    if (existing) existing.cantidad += cantidad;
    else nuevoPedidoItems.push({ sku, cantidad });
    renderNewOrderModal();
  });

  document.getElementById('new-order-cancel-btn').addEventListener('click', closeNewOrderModal);

  document.getElementById('new-order-submit-btn').addEventListener('click', async () => {
    const nombre = document.getElementById('new-order-nombre').value.trim();
    const errorBox = document.getElementById('new-order-error');
    if (!nombre) {
      errorBox.textContent = I18n.t('newOrderNameRequired');
      errorBox.style.display = 'block';
      return;
    }
    if (!nuevoPedidoItems.length) {
      errorBox.textContent = I18n.t('newOrderNoItems');
      errorBox.style.display = 'block';
      return;
    }
    errorBox.style.display = 'none';
    const submitBtn = document.getElementById('new-order-submit-btn');
    submitBtn.disabled = true;
    try {
      await apiCall('crearPedido', {
        cliente: {
          nombre,
          telefono: document.getElementById('new-order-telefono').value.trim(),
          tipo: 'invitado',
        },
        items: nuevoPedidoItems,
      });
      closeNewOrderModal();
      await fetchOrders();
    } catch (err) {
      errorBox.textContent = I18n.t('couldNotUpdatePrefix') + err.message;
      errorBox.style.display = 'block';
      submitBtn.disabled = false;
    }
  });

  body.querySelectorAll('[data-quitar-nuevo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      nuevoPedidoItems.splice(parseInt(btn.dataset.quitarNuevo, 10), 1);
      renderNewOrderModal();
    });
  });
}

function openNewOrderModal() {
  nuevoPedidoItems = [];
  renderNewOrderModal();
  document.getElementById('new-order-modal').classList.add('open');
}

function closeNewOrderModal() {
  document.getElementById('new-order-modal').classList.remove('open');
}

document.getElementById('new-order-btn').addEventListener('click', openNewOrderModal);

// ---------------- Menú (productos agotados) ----------------

let agotadosCache = new Set();

async function fetchAgotados() {
  const list = document.getElementById('menu-admin-list');
  list.innerHTML = `<div class="empty-state">${I18n.t('loadingOrders')}</div>`;
  try {
    const res = await apiCall('listarAgotados', {});
    agotadosCache = new Set(res.skus || []);
    renderMenuAdmin();
  } catch (err) {
    list.innerHTML = `<div class="empty-state">${I18n.t('errorLoadingPrefix')}${err.message}</div>`;
  }
}

function renderMenuAdmin() {
  const list = document.getElementById('menu-admin-list');
  list.innerHTML = MENU_CATEGORIES.map((cat) => {
    const items = [].concat(cat.items || [], cat.extras || []);
    const rowsHtml = items
      .map((it) => {
        const agotado = agotadosCache.has(it.sku);
        const tieneReceta = (recetasCache[it.sku] || []).length > 0;
        return `
        <div class="order-item-row">
          <span class="n">${mi(it.nombre)} · ${fmt(it.precio)}</span>
          <button class="ghost-btn" data-receta="${it.sku}" data-nombre="${mi(it.nombre)}" type="button">
            ${tieneReceta ? '✓ ' : ''}${I18n.t('recetaBtn')}
          </button>
          <button class="btn-agotado ${agotado ? 'done' : ''}" data-toggle-agotado="${it.sku}" data-valor="${!agotado}" type="button">
            ${agotado ? I18n.t('markAvailableBtn') : I18n.t('markAgotadoBtn')}
          </button>
        </div>`;
      })
      .join('');
    return `
      <div class="menu-admin-section">
        <h3>${mi(cat.nombre)}</h3>
        ${rowsHtml}
      </div>`;
  }).join('');
}

document.getElementById('menu-admin-list').addEventListener('click', async (e) => {
  const recetaBtn = e.target.closest('[data-receta]');
  if (recetaBtn) return openRecetaModal(recetaBtn.dataset.receta, recetaBtn.dataset.nombre);

  const btn = e.target.closest('[data-toggle-agotado]');
  if (!btn) return;
  btn.disabled = true;
  try {
    await apiCall('marcarAgotado', {
      ...authParams(),
      sku: btn.dataset.toggleAgotado,
      agotado: btn.dataset.valor === 'true',
    });
    await fetchAgotados();
  } catch (err) {
    alert(I18n.t('couldNotUpdatePrefix') + err.message);
    btn.disabled = false;
  }
});

// ---------------- Recetas (qué insumos consume cada producto) ----------------

let recetasCache = {}; // sku -> [{insumoId, cantidad}]

async function fetchRecetas() {
  try {
    const res = await apiCall('listarRecetas', {});
    recetasCache = res.recetas || {};
    if (document.getElementById('menu-view').style.display !== 'none') renderMenuAdmin();
  } catch (err) {
    recetasCache = {};
  }
}

const recetaModal = document.getElementById('receta-modal');
recetaModal.addEventListener('click', (e) => {
  if (e.target === recetaModal) recetaModal.classList.remove('open');
});

function openRecetaModal(sku, nombre) {
  const actuales = {};
  (recetasCache[sku] || []).forEach((it) => (actuales[it.insumoId] = it.cantidad));

  const rowsHtml = insumosCache.length
    ? insumosCache
        .map(
          (ins) => `
        <div class="order-item-row">
          <span class="n">${ins.nombre}${ins.unidad ? ` (${ins.unidad})` : ''}</span>
          <input type="number" min="0" step="any" class="order-add-qty" style="width:80px;" data-receta-cantidad="${ins.id}" value="${actuales[ins.id] || ''}" placeholder="0" />
        </div>`
        )
        .join('')
    : `<p class="subt">${I18n.t('noInsumosYet')}</p>`;

  document.getElementById('receta-modal-body').innerHTML = `
    <h2>${I18n.t('recetaModalTitle')}</h2>
    <p class="subt">${nombre}</p>
    <p class="subt">${I18n.t('recetaModalHint')}</p>
    <div id="receta-rows">${rowsHtml}</div>
    <button class="primary-btn" id="receta-save-btn" type="button" style="width:100%; margin-top:12px;">${I18n.t('recetaSaveBtn')}</button>
    <button class="link-btn" id="receta-cancel-btn" type="button" style="width:100%; margin-top:8px;">${I18n.t('cancelBtn')}</button>
  `;
  recetaModal.classList.add('open');

  document.getElementById('receta-cancel-btn').onclick = () => recetaModal.classList.remove('open');
  document.getElementById('receta-save-btn').onclick = async () => {
    const items = [...document.querySelectorAll('[data-receta-cantidad]')]
      .map((inp) => ({ insumoId: inp.dataset.recetaCantidad, cantidad: Number(inp.value) || 0 }))
      .filter((it) => it.cantidad > 0);
    const saveBtn = document.getElementById('receta-save-btn');
    saveBtn.disabled = true;
    try {
      await apiCall('guardarReceta', { ...authParams(), sku, items });
      await fetchRecetas();
      recetaModal.classList.remove('open');
    } catch (err) {
      alert(I18n.t('couldNotUpdatePrefix') + err.message);
      saveBtn.disabled = false;
    }
  };
}

// ---------------- Inventario (insumos y stock) ----------------

let insumosCache = [];

async function fetchInsumos() {
  const list = document.getElementById('insumos-list');
  try {
    const res = await apiCall('listarInsumos', {});
    insumosCache = res.insumos || [];
    if (list && document.getElementById('inventario-view').style.display !== 'none') renderInsumos();
  } catch (err) {
    insumosCache = [];
    if (list) list.innerHTML = `<div class="empty-state">${I18n.t('errorLoadingPrefix')}${err.message}</div>`;
  }
}

function renderInsumos() {
  const list = document.getElementById('insumos-list');
  if (!insumosCache.length) {
    list.innerHTML = `<div class="empty-state">${I18n.t('noInsumosYet')}</div>`;
    return;
  }
  list.innerHTML = insumosCache
    .map(
      (ins) => `
    <div class="order-item-row">
      <span class="n">${ins.nombre}${ins.unidad ? ` (${ins.unidad})` : ''}</span>
      <span class="p">${I18n.t('stockLabel')}: ${ins.stock}</span>
      <input type="number" step="any" class="order-add-qty" style="width:80px;" data-stock-delta="${ins.id}" placeholder="±" />
      <button class="ghost-btn" data-ajustar="${ins.id}" type="button">${I18n.t('applyBtn')}</button>
      <button class="item-remove-btn" data-eliminar-insumo="${ins.id}" type="button" title="${I18n.t('deleteBtn')}">×</button>
    </div>`
    )
    .join('');
}

document.getElementById('insumo-add-btn').addEventListener('click', async () => {
  const nombreInp = document.getElementById('insumo-nombre');
  const unidadInp = document.getElementById('insumo-unidad');
  const nombre = nombreInp.value.trim();
  if (!nombre) return;
  const btn = document.getElementById('insumo-add-btn');
  btn.disabled = true;
  try {
    await apiCall('guardarInsumo', { ...authParams(), nombre, unidad: unidadInp.value.trim() });
    nombreInp.value = '';
    unidadInp.value = '';
    await fetchInsumos();
  } catch (err) {
    alert(I18n.t('couldNotUpdatePrefix') + err.message);
  }
  btn.disabled = false;
});

document.getElementById('insumos-list').addEventListener('click', async (e) => {
  const ajustarBtn = e.target.closest('[data-ajustar]');
  if (ajustarBtn) {
    const input = document.querySelector(`[data-stock-delta="${ajustarBtn.dataset.ajustar}"]`);
    const delta = Number(input.value);
    if (!delta) return;
    ajustarBtn.disabled = true;
    try {
      await apiCall('ajustarStock', { ...authParams(), insumoId: ajustarBtn.dataset.ajustar, delta });
      await fetchInsumos();
    } catch (err) {
      alert(I18n.t('couldNotUpdatePrefix') + err.message);
      ajustarBtn.disabled = false;
    }
    return;
  }

  const delBtn = e.target.closest('[data-eliminar-insumo]');
  if (delBtn) {
    if (!confirm(I18n.t('confirmDeleteInsumo'))) return;
    delBtn.disabled = true;
    try {
      await apiCall('eliminarInsumo', { ...authParams(), insumoId: delBtn.dataset.eliminarInsumo });
      await fetchInsumos();
    } catch (err) {
      alert(I18n.t('couldNotDeletePrefix') + err.message);
      delBtn.disabled = false;
    }
  }
});

// ---------------- Inscripciones a eventos ----------------

let inscripcionesCache = [];

async function fetchInscripciones() {
  const list = document.getElementById('inscripciones-list');
  list.innerHTML = `<div class="empty-state">${I18n.t('loadingText')}</div>`;
  try {
    const res = await apiCall('listarInscripciones', authParams());
    inscripcionesCache = res.inscripciones;
    renderInscripciones();
  } catch (err) {
    list.innerHTML = `<div class="empty-state">${I18n.t('errorLoadingPrefix')}${err.message}</div>`;
  }
}

function renderInscripciones() {
  const list = document.getElementById('inscripciones-list');
  if (!inscripcionesCache.length) {
    list.innerHTML = `<div class="empty-state">${I18n.t('evAdminNone')}</div>`;
    return;
  }
  const grupos = {};
  inscripcionesCache.forEach((r) => {
    const key = r.FechaEvento + '|' + r.Evento;
    (grupos[key] = grupos[key] || { fecha: r.FechaEvento, evento: r.Evento, filas: [] }).filas.push(r);
  });
  const estadoLabel = { Pendiente: 'evStatusPendiente', Pagado: 'evStatusPagado', Cancelado: 'evStatusCancelado' };
  list.innerHTML = Object.values(grupos)
    .map((g) => {
      const activas = g.filas.filter((r) => r.Estado !== 'Cancelado');
      const personas = activas.reduce((s, r) => s + (Number(r.Personas) || 0), 0);
      const total = activas.reduce((s, r) => s + (Number(r.Total) || 0), 0);
      const filas = g.filas
        .map(
          (r) => `
        <div class="order-card">
          <div class="order-card-head">
            <div>
              <div class="id">${r.Nombre} · ${r.Personas} ${I18n.t('evAdminPeople')}</div>
              <div class="meta">${r.Email}${r.Telefono ? ' · ' + r.Telefono : ''}${r.Actividad ? ' · ' + r.Actividad : ''}${r.Notas ? '<br>' + String(r.Notas).replace(/</g, '&lt;') : ''}</div>
            </div>
            <span class="status-tag ${r.Estado === 'Pagado' ? 'cobrado' : r.Estado === 'Cancelado' ? 'cancelada' : 'pendiente'}">${I18n.t(estadoLabel[r.Estado] || 'evStatusPendiente')}</span>
          </div>
          <div class="order-card-footer">
            <span class="order-total">${fmt(r.Total)}</span>
            <div class="order-actions">
              ${r.Estado !== 'Pagado' && r.Estado !== 'Cancelado' ? `<button class="btn-paid" data-insc="${r.ID}" data-estado="Pagado" type="button">${I18n.t('evMarkPaid')}</button>` : ''}
              ${r.Estado !== 'Cancelado' ? `<button class="ghost-btn" data-insc-recibo="${r.ID}" type="button">${r.ReciboToken ? '🧾 ' : ''}${I18n.t('rcAdminBtn')}</button>` : ''}
              ${r.Estado !== 'Cancelado' ? `<button class="ghost-btn" data-insc="${r.ID}" data-estado="Cancelado" type="button">${I18n.t('evCancelReg')}</button>` : ''}
            </div>
          </div>
        </div>`
        )
        .join('');
      return `<div class="menu-admin-section"><h3>${g.fecha} · ${g.evento} — ${personas} ${I18n.t('evAdminPeople')} · ${fmt(total)}</h3>${filas}</div>`;
    })
    .join('');
}

document.getElementById('inscripciones-list').addEventListener('click', async (e) => {
  const reciboBtn = e.target.closest('[data-insc-recibo]');
  if (reciboBtn) {
    openReceiptModal(reciboBtn.dataset.inscRecibo, 'inscripcion');
    return;
  }
  const btn = e.target.closest('[data-insc]');
  if (!btn) return;
  btn.disabled = true;
  try {
    await apiCall('actualizarInscripcion', { ...authParams(), inscripcionId: btn.dataset.insc, estado: btn.dataset.estado });
    await fetchInscripciones();
  } catch (err) {
    alert(I18n.t('couldNotUpdatePrefix') + err.message);
    btn.disabled = false;
  }
});

// ---------------- Reservas ----------------

let currentReservasFilter = 'pendientes';
let reservasCache = [];

function estadoReservaClass(estado) {
  const e = (estado || '').toLowerCase();
  if (e === 'confirmada') return 'confirmada';
  if (e === 'cancelada') return 'cancelada';
  if (e === 'pendienterevision') return 'pendienterevision';
  return 'pendiente';
}
function estadoReservaLabel(estado) {
  const e = (estado || '').toLowerCase();
  if (e === 'confirmada') return I18n.t('rsEstadoConfirmada');
  if (e === 'cancelada') return I18n.t('rsEstadoCancelada');
  if (e === 'pendienterevision') return I18n.t('rsEstadoPendienteRevision');
  return I18n.t('rsEstadoPendiente');
}

document.getElementById('reservas-refresh-btn').addEventListener('click', fetchReservas);

document.getElementById('reservas-filter-row').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-rfilter]');
  if (!btn) return;
  currentReservasFilter = btn.dataset.rfilter;
  document.querySelectorAll('#reservas-filter-row [data-rfilter]').forEach((b) => b.classList.toggle('active', b === btn));
  renderReservas();
});

async function fetchReservas() {
  const list = document.getElementById('reservas-list');
  list.innerHTML = `<div class="empty-state">${I18n.t('loadingOrders')}</div>`;
  try {
    const res = await apiCall('listarReservas', authParams());
    reservasCache = res.reservas;
    renderReservas();
  } catch (err) {
    if (err.codigo === 'noAutorizado' || err.codigo === 'sesionExpirada') {
      identity = null;
      clearAdminSession();
      Session.clear();
      showLogin(I18n.t('sessionExpiredMsg'));
      return;
    }
    list.innerHTML = `<div class="empty-state">${I18n.t('rsErrorLoadingPrefix')}${err.message}</div>`;
  }
}

function renderReservas() {
  const list = document.getElementById('reservas-list');
  let reservas = reservasCache;
  if (currentReservasFilter === 'pendientes') reservas = reservas.filter((r) => r.Estado === 'Pendiente');
  if (currentReservasFilter === 'revision') reservas = reservas.filter((r) => r.Estado === 'PendienteRevision');
  if (currentReservasFilter === 'confirmadas') reservas = reservas.filter((r) => r.Estado === 'Confirmada');

  if (!reservas.length) {
    list.innerHTML = `<div class="empty-state">${I18n.t('rsNoReservasView')}</div>`;
    return;
  }

  list.innerHTML = reservas
    .map((r) => {
      const itemsHtml = (r.Items || [])
        .map((it) => `<div class="order-item-row"><span class="n">${it.cantidad}x ${it.nombre}</span><span class="p">${fmt(it.subtotal)}</span></div>`)
        .join('');
      const puedeConfirmar = r.Estado === 'Pendiente' || r.Estado === 'PendienteRevision';
      const puedeCancelar = r.Estado !== 'Cancelada';

      return `
      <div class="order-card">
        <div class="order-card-head">
          <div>
            <div class="id">${r.ID}</div>
            <div class="meta">${r.Fecha} ${r.Hora} · ${r.Personas} × · ${r.Nombre} (${r.Tipo})${r.Telefono ? ' · ' + r.Telefono : ''}</div>
          </div>
          <span class="status-tag ${estadoReservaClass(r.Estado)}">${estadoReservaLabel(r.Estado)}</span>
        </div>
        ${itemsHtml ? `<div class="order-items">${itemsHtml}</div>` : ''}
        ${r.Notas ? `<p class="subt" style="margin:6px 0;">${r.Notas}</p>` : ''}
        <div class="order-card-footer">
          <div class="order-actions">
            ${puedeConfirmar ? `<button class="btn-paid" data-confirmar-reserva="${r.ID}" type="button">${I18n.t('rsConfirmarBtn')}</button>` : ''}
            ${puedeCancelar ? `<button class="ghost-btn" data-cancelar-reserva="${r.ID}" type="button">${I18n.t('rsCancelarBtn')}</button>` : ''}
          </div>
        </div>
      </div>`;
    })
    .join('');
}

document.getElementById('reservas-list').addEventListener('click', async (e) => {
  const confirmarBtn = e.target.closest('[data-confirmar-reserva]');
  const cancelarBtn = e.target.closest('[data-cancelar-reserva]');

  if (confirmarBtn) {
    confirmarBtn.disabled = true;
    try {
      await apiCall('actualizarReserva', { ...authParams(), reservaId: confirmarBtn.dataset.confirmarReserva, estado: 'Confirmada' });
      await fetchReservas();
    } catch (err) {
      alert(I18n.t('couldNotUpdatePrefix') + err.message);
      confirmarBtn.disabled = false;
    }
    return;
  }

  if (cancelarBtn) {
    if (!confirm(I18n.t('rsConfirmCancelar'))) return;
    cancelarBtn.disabled = true;
    try {
      await apiCall('actualizarReserva', { ...authParams(), reservaId: cancelarBtn.dataset.cancelarReserva, estado: 'Cancelada' });
      await fetchReservas();
    } catch (err) {
      alert(I18n.t('couldNotUpdatePrefix') + err.message);
      cancelarBtn.disabled = false;
    }
  }
});

// ---------------- Horario del negocio ----------------

let horarioSemanalCache = {};

// Público (no requiere login): la misma acción que usan turnos.html/reserva.html.
async function fetchHorarioSemanal() {
  try {
    const res = await apiCall('configTurnos', {});
    horarioSemanalCache = res.horarioSemanal || {};
    renderHorarioSemanal();
  } catch (err) {
    document.getElementById('horario-body').innerHTML = `<p class="subt">—</p>`;
  }
}

function renderHorarioSemanal() {
  const el = document.getElementById('horario-body');
  const weekdays = I18n.t('tnWeekdays');
  el.innerHTML = [0, 1, 2, 3, 4, 5, 6]
    .map((dia) => {
      const d = horarioSemanalCache[dia] || { abierto: false, horaInicio: '', horaFin: '' };
      return `
      <div class="tn-mode-row">
        <span class="name">${weekdays[dia]}</span>
        <label style="display:flex; align-items:center; gap:4px; font-size:0.8rem; white-space:nowrap;">
          <input type="checkbox" data-horario-abierto="${dia}" ${d.abierto ? 'checked' : ''} /> ${I18n.t('horarioAbiertoLabel')}
        </label>
        <input type="time" data-horario-inicio="${dia}" value="${d.horaInicio || ''}" style="width:100px; padding:6px 8px; border-radius:8px; border:1px solid var(--border); font:inherit;" />
        <input type="time" data-horario-fin="${dia}" value="${d.horaFin || ''}" style="width:100px; padding:6px 8px; border-radius:8px; border:1px solid var(--border); font:inherit;" />
        <button class="ghost-btn" data-save-horario="${dia}" type="button">${I18n.t('tnSetRate')}</button>
      </div>`;
    })
    .join('');
}

document.getElementById('horario-body').addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-save-horario]');
  if (!btn) return;
  const dia = btn.dataset.saveHorario;
  const abierto = document.querySelector(`[data-horario-abierto="${dia}"]`).checked;
  const horaInicio = document.querySelector(`[data-horario-inicio="${dia}"]`).value;
  const horaFin = document.querySelector(`[data-horario-fin="${dia}"]`).value;
  btn.disabled = true;
  try {
    await apiCall('actualizarHorarioSemanal', { ...authParams(), diaSemana: Number(dia), abierto, horaInicio, horaFin });
    await fetchHorarioSemanal();
  } catch (err) {
    alert(I18n.t('couldNotUpdatePrefix') + err.message);
  }
  btn.disabled = false;
});

// ---------------- Control sanitario (backend: hoja Higiene) ----------------
// Definición del formulario en js/hygiene-data.js. Los registros se guardan en el
// spreadsheet (acciones listarHigiene / guardarHigiene); no hay datos de ejemplo.

let currentHyMonth = new Date();
let hygieneCache = {}; // fecha -> registro guardado
let hygieneLoading = false;

function hyGetRecord(fechaStr) {
  if (hygieneCache[fechaStr]) return hygieneCache[fechaStr];
  if (hyIsClosed(fechaStr)) return { fecha: fechaStr, cerrado: true };
  return undefined;
}

async function loadHygieneMonth() {
  const year = currentHyMonth.getFullYear();
  const month = currentHyMonth.getMonth();
  const desde = hyDateStr(new Date(year, month, 1));
  const hasta = hyDateStr(new Date(year, month + 1, 0));
  const note = document.getElementById('hygiene-demo-banner');
  hygieneLoading = true;
  note.textContent = I18n.t('loadingText');
  try {
    const res = await apiCall('listarHigiene', { ...authParams(), desde, hasta });
    Object.keys(hygieneCache).forEach((f) => { if (f >= desde && f <= hasta) delete hygieneCache[f]; });
    res.registros.forEach((r) => (hygieneCache[r.fecha] = r));
    note.textContent = I18n.t('hyDemoBanner');
  } catch (err) {
    if (err.codigo === 'noAutorizado' || err.codigo === 'sesionExpirada') {
      identity = null;
      clearAdminSession();
      Session.clear();
      showLogin(I18n.t('sessionExpiredMsg'));
      return;
    }
    note.textContent = I18n.t('errorLoadingPrefix') + err.message;
  }
  hygieneLoading = false;
  renderHygieneCalendar();
}

// Los días cerrados salen del horario real del negocio (hoja Horario).
async function loadHygieneClosedDays() {
  try {
    const res = await apiCall('configTurnos', {});
    const semana = res.horarioSemanal || {};
    const cerrados = [0, 1, 2, 3, 4, 5, 6].filter((d) => semana[d] && semana[d].abierto === false);
    if (cerrados.length) HYGIENE_CLOSED_WEEKDAYS = cerrados;
  } catch (err) {
    // usa el valor de respaldo
  }
}

// Cumple la normativa si cada ítem diario está en orden: temperaturas dentro
// del límite y los check obligatorios en true. El control de plagas (mensual)
// no se exige todos los días, así que no afecta este resultado.
function hyItemOk(it, items) {
  const val = items[it.id];
  if (it.type === 'temp') return val !== undefined && val !== '' && !isNaN(Number(val)) && Number(val) <= it.max;
  if (it.monthly) return true;
  return val === true;
}

// Nevera ≤10°C y congelador ≤-15°C: si la nevera está por debajo del congelador
// casi seguro se escribieron al revés.
function hySwapped(items) {
  const n = Number(items.nevera), c = Number(items.congelador);
  return items.nevera !== '' && items.congelador !== '' && !isNaN(n) && !isNaN(c) && n < c;
}

function hyIsCompliant(record) {
  if (!record || !record.items) return false;
  return HYGIENE_ITEMS.every((it) => hyItemOk(it, record.items));
}

function hyComputeStatus(fechaStr, record) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (hyParseDate(fechaStr) > today) return 'future';
  if (!record) return 'missing';
  if (record.cerrado) return 'closed';
  return hyIsCompliant(record) ? 'ok' : 'incomplete';
}

function hyStatusLabel(status) {
  if (status === 'closed') return I18n.t('hyStatusClosed');
  if (status === 'ok') return I18n.t('hyStatusOk');
  if (status === 'incomplete') return I18n.t('hyStatusIncomplete');
  if (status === 'missing') return I18n.t('hyStatusMissing');
  return I18n.t('hyStatusFuture');
}

function hyBuildMonthMatrix(year, month) {
  const first = new Date(year, month, 1);
  const startWeekday = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const weeks = [];
  let week = new Array(startWeekday).fill(null);
  for (let d = 1; d <= daysInMonth; d++) {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }
  return weeks;
}

function renderHygieneCalendar() {
  const year = currentHyMonth.getFullYear();
  const month = currentHyMonth.getMonth();
  const weekdays = I18n.t('tnWeekdays');
  const monthLabels = I18n.t('tnMonthLabels');

  document.getElementById('hy-month-label').textContent = `${monthLabels[month]} ${year}`;
  document.getElementById('hy-table-head').innerHTML = weekdays.map((w) => `<th>${w}</th>`).join('');

  const weeks = hyBuildMonthMatrix(year, month);
  document.getElementById('hy-table-body').innerHTML = weeks
    .map(
      (week) => `<tr>${week
        .map((day) => {
          if (!day) return '<td class="tn-empty"></td>';
          const fechaStr = hyDateStr(new Date(year, month, day));
          const status = hyComputeStatus(fechaStr, hyGetRecord(fechaStr));
          const clickable = status !== 'future';
          return `<td data-fecha="${fechaStr}" class="${clickable ? 'hy-clickable' : ''}">
            <span class="n">${day}</span>
            ${clickable ? `<span class="hy-chip hy-${status}">${hyStatusLabel(status)}</span>` : ''}
          </td>`;
        })
        .join('')}</tr>`
    )
    .join('');

  document.getElementById('hy-list').innerHTML = weeks
    .reduce((flat, week) => flat.concat(week), [])
    .filter((day) => day)
    .map((day) => {
      const d = new Date(year, month, day);
      const fechaStr = hyDateStr(d);
      const status = hyComputeStatus(fechaStr, hyGetRecord(fechaStr));
      const clickable = status !== 'future';
      return `<div class="tn-li" ${clickable ? `data-fecha="${fechaStr}"` : 'style="cursor:default; opacity:0.55;"'}>
        <span class="d">${day}</span>
        <span class="w">${weekdays[d.getDay()]}</span>
        <span class="p">${hyStatusLabel(status)}</span>
        <span class="tn-dot hy-dot-${status}"></span>
      </div>`;
    })
    .join('');

  renderHygieneLegend();
}

function renderHygieneLegend() {
  document.getElementById('hy-legend').innerHTML = ['ok', 'incomplete', 'missing', 'closed', 'future']
    .map((status) => `<div class="tn-lg"><span class="tn-dot hy-dot-${status}"></span><div><b>${hyStatusLabel(status)}</b></div></div>`)
    .join('');
}

document.getElementById('hy-prev').addEventListener('click', () => {
  currentHyMonth = new Date(currentHyMonth.getFullYear(), currentHyMonth.getMonth() - 1, 1);
  renderHygieneCalendar();
  loadHygieneMonth();
});
document.getElementById('hy-next').addEventListener('click', () => {
  currentHyMonth = new Date(currentHyMonth.getFullYear(), currentHyMonth.getMonth() + 1, 1);
  renderHygieneCalendar();
  loadHygieneMonth();
});


document.getElementById('hy-table-body').addEventListener('click', (e) => {
  const td = e.target.closest('td[data-fecha]');
  if (td) openHygieneModal(td.dataset.fecha);
});
document.getElementById('hy-list').addEventListener('click', (e) => {
  const row = e.target.closest('[data-fecha]');
  if (row) openHygieneModal(row.dataset.fecha);
});

// ---------------- Modal de detalle / edición de un día ----------------

const hyModal = document.getElementById('hy-modal');
const hyModalBody = document.getElementById('hy-modal-body');
let hyModalFecha = null;

function closeHygieneModal() {
  hyModal.classList.remove('open');
}
hyModal.addEventListener('click', (e) => {
  if (e.target === hyModal) closeHygieneModal();
});

function hygieneItemGroupHtml(groupKey, titleKey, items) {
  const rows = HYGIENE_ITEMS.filter((it) => it.group === groupKey)
    .map((it) => {
      if (it.type === 'temp') {
        const val = items[it.id] !== undefined ? items[it.id] : '';
        return `
        <div class="hy-item-row">
          <span class="hy-item-label">${it.es} / ${it.ja}</span>
          <input type="number" class="hy-item-input" data-item="${it.id}" value="${val}" />
        </div>`;
      }
      const checked = items[it.id] === true;
      const tag = it.monthly ? ` ${I18n.t('hyMonthlyTag')}` : '';
      return `
        <div class="hy-item-row">
          <label class="hy-item-check">
            <input type="checkbox" data-item="${it.id}" ${checked ? 'checked' : ''} />
            <span>${it.es} / ${it.ja}${tag}</span>
          </label>
        </div>`;
    })
    .join('');
  return `<div class="hy-group"><h3>${I18n.t(titleKey)}</h3>${rows}</div>`;
}

function hygieneModalBodyHtml(fechaStr) {
  const record = hyGetRecord(fechaStr);
  const status = hyComputeStatus(fechaStr, record);
  const d = hyParseDate(fechaStr);
  const dateLabel = `${d.getDate()} ${I18n.t('tnMonthLabels')[d.getMonth()]} ${d.getFullYear()} (${I18n.t('tnWeekdays')[d.getDay()]})`;

  if (status === 'closed') {
    return `
      <h2>${I18n.t('hyDayDetailTitle', dateLabel)}</h2>
      <p class="subt">${I18n.t('hyClosedDayNote')}</p>
      <button class="ghost-btn" id="hy-modal-close" type="button" style="width:100%;">${I18n.t('closeBtn')}</button>
    `;
  }

  const items = (record && record.items) || {};
  const firma = (record && record.firma) || '';
  const notas = (record && record.notas) || '';
  const quien = record && record.registradoPor
    ? `<p class="subt">${I18n.t('hySavedBy', record.registradoPor, record.actualizado ? new Date(record.actualizado).toLocaleString('ja-JP') : '')}</p>`
    : '';
  // Si el día se guardó pero falta algo para quedar completo, dice qué.
  const faltan = record && record.items ? HYGIENE_ITEMS.filter((it) => !hyItemOk(it, record.items)) : [];
  const faltanHtml = faltan.length
    ? `<p class="rc-hint">${I18n.t('hyMissingPrefix')}${faltan.map((it) => {
      const name = I18n.lang === 'ja' ? it.ja : it.es;
      const v = items[it.id];
      return it.type === 'temp' && v !== undefined && v !== '' ? `${name} (${v}°C, ≤${it.max}°C)` : name;
    }).join(', ')}</p>${hySwapped(items) ? `<p class="rc-hint">${I18n.t('hySwapHint')}</p>` : ''}`
    : '';
  return `
    <h2>${I18n.t('hyDayDetailTitle', dateLabel)}</h2>
    ${quien}
    ${faltanHtml}
    ${status === 'missing' ? `<p class="subt">${I18n.t('hyNoRecordNote')}</p>` : ''}
    ${hygieneItemGroupHtml('general', 'hyGeneralGroup', items)}
    ${hygieneItemGroupHtml('importante', 'hyImportanteGroup', items)}
    <div class="field"><label>${I18n.t('hySignatureLabel')}</label><input type="text" id="hy-modal-firma" maxlength="20" value="${String(firma).replace(/"/g, '&quot;')}" /></div>
    <div class="field"><label>${I18n.t('hyNotesLabel')}</label><textarea id="hy-modal-notas" rows="2" maxlength="500">${String(notas).replace(/</g, '&lt;')}</textarea></div>
    <button class="primary-btn" id="hy-modal-save" type="button" style="width:100%;">${I18n.t('hySaveBtn')}</button>
    <button class="ghost-btn" id="hy-modal-close" type="button" style="width:100%; margin-top:8px;">${I18n.t('closeBtn')}</button>
  `;
}

function openHygieneModal(fechaStr) {
  hyModalFecha = fechaStr;
  hyModalBody.innerHTML = hygieneModalBodyHtml(fechaStr);
  hyModal.classList.add('open');
  const closeBtn = document.getElementById('hy-modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeHygieneModal);
  const saveBtn = document.getElementById('hy-modal-save');
  if (saveBtn) saveBtn.addEventListener('click', saveHygieneDay);
}

async function saveHygieneDay() {
  const fechaStr = hyModalFecha;
  const items = {};
  HYGIENE_ITEMS.forEach((it) => {
    const el = hyModalBody.querySelector(`[data-item="${it.id}"]`);
    if (!el) return;
    items[it.id] = it.type === 'temp' ? (el.value === '' ? '' : Number(el.value)) : el.checked;
  });
  const firma = document.getElementById('hy-modal-firma').value.trim();
  const notas = document.getElementById('hy-modal-notas').value.trim();
  const saveBtn = document.getElementById('hy-modal-save');
  saveBtn.disabled = true;
  try {
    await apiCall('guardarHigiene', { ...authParams(), fecha: fechaStr, items, firma, notas });
    closeHygieneModal();
    await loadHygieneMonth();
    // Verifica que el día quedó leíble: si no aparece, no se da por guardado.
    alert(I18n.t(hygieneCache[fechaStr] ? 'hySavedOk' : 'hySaveNotVisible'));
  } catch (err) {
    alert(I18n.t('couldNotUpdatePrefix') + err.message);
    saveBtn.disabled = false;
  }
}

// ---------------- Idioma ----------------

function applyStaticI18n() {
  if (typeof applyLayoutI18n === 'function') applyLayoutI18n();
  document.getElementById('admin-panel-title').textContent = I18n.t('adminPanelTitle');
  document.getElementById('admin-login-sub').textContent = I18n.t('adminLoginSub');
  document.getElementById('admin-usuario-label').textContent = I18n.t('usuarioLabel');
  document.getElementById('admin-clave-label').textContent = I18n.t('passwordLabel');
  document.getElementById('login-btn').textContent = I18n.t('enterBtn');
  document.getElementById('hub-title').textContent = I18n.t('adminPanelTitle');
  document.getElementById('hub-subtitle').textContent = I18n.t('hubSubtitle');
  document.getElementById('hub-pedidos-btn').textContent = I18n.t('ordersTitle');
  document.getElementById('hub-turnos-btn').textContent = I18n.t('hubTurnosBtn');
  document.getElementById('hub-reservas-btn').textContent = I18n.t('hubReservasBtn');
  document.getElementById('hub-logout-btn').textContent = I18n.t('logoutBtn');
  document.getElementById('admin-orders-title').textContent = I18n.t('ordersTitle');
  document.getElementById('logout-btn').textContent = I18n.t('logoutBtn');
  document.getElementById('back-to-hub-btn').textContent = I18n.t('backToHubBtn');
  document.querySelector('[data-filter="activos"]').textContent = I18n.t('filterActive');
  document.querySelector('[data-filter="cobrados"]').textContent = I18n.t('filterPaid');
  document.querySelector('[data-filter="todos"]').textContent = I18n.t('filterAll');
  document.getElementById('refresh-btn').textContent = I18n.t('refreshBtn');
  document.getElementById('new-order-btn').textContent = I18n.t('newOrderBtn');
  document.getElementById('admin-reservas-title').textContent = I18n.t('hubReservasBtn');
  document.getElementById('reservas-back-to-hub-btn').textContent = I18n.t('backToHubBtn');
  document.getElementById('reservas-logout-btn').textContent = I18n.t('logoutBtn');
  document.querySelector('[data-rfilter="pendientes"]').textContent = I18n.t('rsFilterPendientes');
  document.querySelector('[data-rfilter="revision"]').textContent = I18n.t('rsFilterRevision');
  document.querySelector('[data-rfilter="confirmadas"]').textContent = I18n.t('rsFilterConfirmadas');
  document.querySelector('[data-rfilter="todas"]').textContent = I18n.t('rsFilterTodas');
  document.getElementById('reservas-refresh-btn').textContent = I18n.t('refreshBtn');
  document.getElementById('horario-title').textContent = I18n.t('horarioTitle');
  document.getElementById('hub-menu-btn').textContent = I18n.t('hubMenuBtn');
  document.getElementById('admin-menu-title').textContent = I18n.t('menuAdminTitle');
  document.getElementById('menu-back-to-hub-btn').textContent = I18n.t('backToHubBtn');
  document.getElementById('menu-logout-btn').textContent = I18n.t('logoutBtn');
  document.getElementById('hub-inventario-btn').textContent = I18n.t('hubInventarioBtn');
  document.getElementById('admin-inventario-title').textContent = I18n.t('hubInventarioBtn');
  document.getElementById('inventario-back-to-hub-btn').textContent = I18n.t('backToHubBtn');
  document.getElementById('inventario-logout-btn').textContent = I18n.t('logoutBtn');
  document.getElementById('insumo-nombre').placeholder = I18n.t('insumoNombrePlaceholder');
  document.getElementById('insumo-unidad').placeholder = I18n.t('insumoUnidadPlaceholder');
  document.getElementById('insumo-add-btn').textContent = I18n.t('addInsumoBtn');
  document.getElementById('hub-analytics-btn').textContent = I18n.t('anHubBtn');
  document.getElementById('hub-eventos-btn').textContent = I18n.t('hubEventosBtn');
  document.getElementById('admin-inscripciones-title').textContent = I18n.t('evAdminTitle');
  document.getElementById('inscripciones-back-to-hub-btn').textContent = I18n.t('backToHubBtn');
  document.getElementById('inscripciones-logout-btn').textContent = I18n.t('logoutBtn');
  document.getElementById('analytics-title').textContent = I18n.t('anTitle');
  document.getElementById('analytics-regenerate-btn').textContent = I18n.t('refreshBtn');
  document.getElementById('analytics-back-to-hub-btn').textContent = I18n.t('backToHubBtn');
  document.getElementById('analytics-logout-btn').textContent = I18n.t('logoutBtn');
  document.getElementById('an-trend-title').textContent = I18n.t('anTrendChartTitle');
  document.getElementById('an-bypage-title').textContent = I18n.t('anByPageTitle');
  document.getElementById('an-device-title').textContent = I18n.t('anByDeviceTitle');
  document.getElementById('an-funnel-title').textContent = I18n.t('anFunnelTitle');
  document.getElementById('an-hours-title').textContent = I18n.t('anHoursTitle');
  document.getElementById('an-sources-title').textContent = I18n.t('anSourcesTitle');
  document.getElementById('an-languages-title').textContent = I18n.t('anLanguagesTitle');
  document.getElementById('an-recommendations-title').textContent = I18n.t('anRecommendationsTitle');
  document.getElementById('an-visitors-title').textContent = I18n.t('anVisitorsTodayTitle');
  document.getElementById('hub-higiene-btn').textContent = I18n.t('hubHigieneBtn');
  document.getElementById('hygiene-title').textContent = I18n.t('hubHigieneBtn');
  document.getElementById('hygiene-back-to-hub-btn').textContent = I18n.t('backToHubBtn');
  document.getElementById('hygiene-logout-btn').textContent = I18n.t('logoutBtn');
  document.getElementById('hygiene-demo-banner').textContent = I18n.t('hyDemoBanner');
  vtApplyStatic();
  rclApplyStatic();
}

function onLangChange() {
  applyStaticI18n();
  if (document.getElementById('panel-view').style.display !== 'none') renderOrders();
  if (document.getElementById('reservas-view').style.display !== 'none') {
    renderReservas();
    renderHorarioSemanal();
  }
  if (document.getElementById('menu-view').style.display !== 'none') renderMenuAdmin();
  if (document.getElementById('inventario-view').style.display !== 'none') renderInsumos();
  if (document.getElementById('analytics-view').style.display !== 'none' && anData) renderAnalytics();
  if (document.getElementById('inscripciones-view').style.display !== 'none') renderInscripciones();
  if (document.getElementById('hygiene-view').style.display !== 'none') renderHygieneCalendar();
  if (document.getElementById('ventas-view').style.display !== 'none' && vtData) renderVentas();
  if (document.getElementById('recibos-view').style.display !== 'none') renderRecibos();
  if (document.getElementById('notificaciones-view').style.display !== 'none') renderNotificaciones();
}

renderLangSelect(document.getElementById('admin-lang-slot'));
renderLangSelect(document.getElementById('hub-lang-slot'));
renderLangSelect(document.getElementById('panel-lang-slot'));
renderLangSelect(document.getElementById('reservas-lang-slot'));
renderLangSelect(document.getElementById('analytics-lang-slot'));
renderLangSelect(document.getElementById('vt-lang-slot'));
renderLangSelect(document.getElementById('rcl-lang-slot'));
renderLangSelect(document.getElementById('ntf-lang-slot'));
renderLangSelect(document.getElementById('menu-lang-slot'));
renderLangSelect(document.getElementById('inscripciones-lang-slot'));
renderLangSelect(document.getElementById('inventario-lang-slot'));
renderLangSelect(document.getElementById('hygiene-lang-slot'));

// ---------------- Rutas (admin.html#pedidos, #reservas, #menu...) ----------------
// El menú único del sitio enlaza a estas secciones; cada una se abre por su hash.

const ROUTES = {
  pedidos: showPanel,
  reservas: showReservas,
  menu: showMenuAdmin,
  inventario: showInventario,
  eventos: showInscripciones,
  analitica: showAnalytics,
  ventas: showVentas,
  recibos: showRecibos,
  notificaciones: showNotificaciones,
  higiene: showHygiene,
  config: () => {
    showMenuAdmin();
    setTimeout(() => document.getElementById('site-config').scrollIntoView({ behavior: 'smooth', block: 'center' }), 400);
  },
};
const ADMIN_ONLY_ROUTES = ['analitica', 'ventas', 'config'];

function routeFromHash() {
  if (!identity) return;
  const route = (location.hash || '').replace('#', '');
  const fn = ROUTES[route];
  if (!fn || (ADMIN_ONLY_ROUTES.indexOf(route) !== -1 && !identity.esAdmin)) return showHub();
  fn();
}

function goHub() {
  if (location.hash) location.hash = '';
  else showHub();
}

window.addEventListener('hashchange', routeFromHash);

// ---------------- Init ----------------

applyStaticI18n();
identity = detectIdentity();
if (identity) {
  routeFromHash();
} else {
  showLogin(null);
}


// ---------------- Recibos / facturas de un pedido ----------------
// Emite un recibo (領収書) o factura (請求書) con una URL pública (recibo.html?t=TOKEN)
// que el cliente puede abrir y descargar sin cuenta. Ver generarRecibo en el backend.

const rcModal = document.getElementById('rc-modal');
const rcModalBody = document.getElementById('rc-modal-body');
let rcNegocio = null;

rcModal.addEventListener('click', (e) => {
  if (e.target === rcModal) rcModal.classList.remove('open');
});

function reciboUrl(token) {
  return new URL('recibo.html?t=' + encodeURIComponent(token), location.href).href;
}

function escAttr(s) {
  return String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

// Un recibo se emite para un pedido o para una inscripción a un evento; ambos
// se manejan igual en el modal. receiptDoc() los normaliza.
function receiptDoc(kind, id) {
  if (kind === 'inscripcion') {
    const r = inscripcionesCache.find((x) => x.ID === id);
    if (!r) return null;
    return {
      kind, row: r, id: r.ID, payloadKey: 'inscripcionId',
      label: `${r.ID} · ${r.Nombre} · ${r.Evento} · ${fmt(r.Total)}`,
      pagado: r.Estado === 'Pagado', defaultDest: r.Nombre || '',
      refresh: renderInscripciones,
    };
  }
  const p = ordersCache.find((x) => x.ID === id);
  if (!p) return null;
  return {
    kind, row: p, id: p.ID, payloadKey: 'pedidoId',
    label: `${p.ID} · ${p.Cliente} · ${fmt(p.Total)}`,
    pagado: p.Pagado === 'Si' || p.Pagado === true, defaultDest: '',
    refresh: renderOrders,
  };
}

async function openReceiptModal(id, kind) {
  const p = receiptDoc(kind, id);
  if (!p) return;
  rcModal.classList.add('open');
  rcModalBody.innerHTML = `<p>${I18n.t('loadingText')}</p>`;
  try {
    if (!rcNegocio) rcNegocio = (await apiCall('datosNegocioRecibo', authParams())).negocio;
  } catch (err) {
    rcNegocio = rcNegocio || {};
  }
  rcNegocio = negocioConDefectos(rcNegocio);
  renderReceiptModal(p);
}

function renderReceiptModal(p) {
  const pagado = p.pagado;
  const row = p.row;
  let previo = {};
  try { previo = JSON.parse(row.ReciboDatos || '{}') || {}; } catch (e) { previo = {}; }
  const tipo = previo.tipo || (pagado ? 'recibo' : 'factura');
  const consumo = previo.consumo || 'local';
  const sel = (v, cur) => (v === cur ? ' selected' : '');
  const url = row.ReciboToken ? reciboUrl(row.ReciboToken) : '';
  const n = rcNegocio;

  rcModalBody.innerHTML = `
    <h2>${I18n.t('rcModalTitle')}</h2>
    <p class="subt">${escAttr(p.label)}</p>
    ${pagado ? '' : `<p class="rc-hint">${I18n.t('rcUnpaidReceipt')}</p>`}
    <div class="rc-row" style="margin-bottom:10px;">
      <label>${I18n.t('rcTypeLabel')}
        <select id="rcm-tipo">
          <option value="recibo"${sel('recibo', tipo)}${pagado ? '' : ' disabled'}>${I18n.t('rcReceipt')} 領収書</option>
          <option value="factura"${sel('factura', tipo)}>${I18n.t('rcInvoice')} 請求書</option>
        </select>
      </label>
      <label>${I18n.t('rcConsumoLabel')}
        <select id="rcm-consumo">
          <option value="local"${sel('local', consumo)}>${I18n.t('rcDineIn')}</option>
          <option value="llevar"${sel('llevar', consumo)}>${I18n.t('rcTakeout')}</option>
        </select>
      </label>
    </div>
    <div class="rc-row" style="margin-bottom:10px;">
      <label class="rc-grow">${I18n.t('rcRecipientLabel')}
        <input type="text" id="rcm-dest" maxlength="60" value="${escAttr(previo.destinatario || p.defaultDest)}" placeholder="${escAttr(I18n.t('rcRecipientPh'))}" />
      </label>
      <label class="rc-grow">${I18n.t('rcPurposeLabel')}
        <input type="text" id="rcm-concepto" maxlength="80" value="${escAttr(previo.concepto || '')}" placeholder="${escAttr(I18n.t('rcPurposeDefault'))}" />
      </label>
    </div>
    <button class="primary-btn" id="rcm-issue" type="button">${I18n.t(url ? 'rcReissueBtn' : 'rcIssueBtn')}</button>
    <div class="form-error" id="rcm-error"></div>
    ${url ? `
      <label style="display:block; margin-top:14px; font-size:13px; color:var(--ink-soft);">${I18n.t('rcLinkLabel')}</label>
      <div class="rc-share-box">
        <input type="text" id="rcm-url" readonly value="${escAttr(url)}" />
        <button class="ghost-btn" id="rcm-copy" type="button">${I18n.t('rcCopyLink')}</button>
        ${navigator.share ? `<button class="ghost-btn" id="rcm-share" type="button">${I18n.t('rcShareBtn')}</button>` : ''}
        <a class="ghost-btn" href="${escAttr(url)}" target="_blank" rel="noopener" style="text-decoration:none;">${I18n.t('rcOpenBtn')}</a>
        ${identity.esAdmin ? `<button class="ghost-btn" id="rcm-revoke" type="button">${I18n.t('rcRevokeBtn')}</button>` : ''}
      </div>
      <p class="rc-hint">${rclStatusLine(row)}</p>` : ''}
    ${identity.esAdmin ? `
      <details open style="margin-top:14px;">
        <summary style="cursor:pointer;">${I18n.t('rcBizTitle')}</summary>
        <div class="rc-row" style="margin-top:8px;">
          <label class="rc-grow">${I18n.t('rcBizName')}<input type="text" id="rcb-nombre" maxlength="60" value="${escAttr(n.nombre)}" /></label>
          <label class="rc-grow">${I18n.t('rcBizPhone')}<input type="text" id="rcb-telefono" maxlength="30" value="${escAttr(n.telefono)}" /></label>
        </div>
        <div class="rc-row" style="margin-top:8px;">
          <label class="rc-grow">${I18n.t('rcBizAddr')}<input type="text" id="rcb-direccion" maxlength="120" value="${escAttr(n.direccion)}" /></label>
          <label class="rc-grow">${I18n.t('rcBizReg')}<input type="text" id="rcb-registro" maxlength="14" value="${escAttr(n.registro)}" placeholder="T1234567890123" /></label>
        </div>
        <button class="ghost-btn" id="rcb-save" type="button" style="margin-top:8px;">${I18n.t('rcBizSave')}</button>
      </details>` : ''}
    <button class="ghost-btn" id="rcm-close" type="button" style="margin-top:12px;">${I18n.t('closeBtn')}</button>`;

  const err = (m) => {
    const el = document.getElementById('rcm-error');
    el.textContent = m;
    el.classList.toggle('show', !!m);
  };
  document.getElementById('rcm-close').onclick = () => rcModal.classList.remove('open');

  document.getElementById('rcm-issue').onclick = async (ev) => {
    const btn = ev.currentTarget;
    btn.disabled = true;
    err('');
    const datos = {
      tipo: document.getElementById('rcm-tipo').value,
      consumo: document.getElementById('rcm-consumo').value,
      destinatario: document.getElementById('rcm-dest').value.trim(),
      concepto: document.getElementById('rcm-concepto').value.trim(),
    };
    // El admin puede corregir los datos del negocio justo al emitir: se aplican a este
    // documento y quedan guardados para los siguientes.
    const negocio = identity.esAdmin
      ? {
          nombre: document.getElementById('rcb-nombre').value,
          telefono: document.getElementById('rcb-telefono').value,
          direccion: document.getElementById('rcb-direccion').value,
          registro: document.getElementById('rcb-registro').value,
        }
      : undefined;
    try {
      const res = await apiCall('generarRecibo', { ...authParams(), [p.payloadKey]: p.id, ...datos, negocio });
      row.ReciboToken = res.token;
      row.ReciboDatos = JSON.stringify(datos);
      if (res.negocio) rcNegocio = negocioConDefectos(res.negocio);
      p.refresh();
      renderReceiptModal(p);
    } catch (e) {
      err(e.message);
      btn.disabled = false;
    }
  };

  if (url) {
    document.getElementById('rcm-copy').onclick = async () => {
      try {
        await navigator.clipboard.writeText(url);
        alert(I18n.t('rcCopied'));
      } catch (e) {
        document.getElementById('rcm-url').select();
      }
    };
    const shareBtn = document.getElementById('rcm-share');
    if (shareBtn) shareBtn.onclick = () => navigator.share({ title: 'Boogaloo', url }).catch(() => {});
    const revoke = document.getElementById('rcm-revoke');
    if (revoke) {
      revoke.onclick = async () => {
        if (!confirm(I18n.t('rcRevokeConfirm'))) return;
        try {
          await apiCall('revocarRecibo', { ...authParams(), [p.payloadKey]: p.id });
          row.ReciboToken = '';
          row.ReciboDatos = '';
          p.refresh();
          renderReceiptModal(p);
        } catch (e) {
          err(e.message);
        }
      };
    }
  }

  const bizSave = document.getElementById('rcb-save');
  if (bizSave) {
    bizSave.onclick = async () => {
      bizSave.disabled = true;
      err('');
      try {
        const res = await apiCall('guardarDatosNegocioRecibo', {
          ...authParams(),
          negocio: {
            nombre: document.getElementById('rcb-nombre').value,
            telefono: document.getElementById('rcb-telefono').value,
            direccion: document.getElementById('rcb-direccion').value,
            registro: document.getElementById('rcb-registro').value,
          },
        });
        rcNegocio = negocioConDefectos(res.negocio);
        alert(I18n.t('rcBizSaved'));
      } catch (e) {
        err(e.message);
      }
      bizSave.disabled = false;
    };
  }
}
