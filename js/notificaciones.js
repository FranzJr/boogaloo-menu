/* Historial de notificaciones por correo (admin.html#notificaciones): recibos, reservas,
   pedidos, inscripciones y envíos. Estado: Enviado = se mandó y nadie lo ha abierto;
   Leído = el píxel de seguimiento registró la apertura. El backend (Apps Script) es quien
   guarda estas filas en la hoja "Notificaciones" cada vez que envía un correo. */

const NTF = {
  title: L('Notificaciones', 'Notifications', '通知', 'Notificações'),
  st: {
    enviado: L('Enviado', 'Sent', '送信済み', 'Enviado'),
    leido: L('Leído', 'Read', '既読', 'Lido'),
  },
  fAll: L('Todas', 'All', 'すべて', 'Todas'),
  fUnread: L('Sin leer', 'Unread', '未読', 'Não lidas'),
  fRead: L('Leídas', 'Read', '既読', 'Lidas'),
  empty: L('Todavía no se ha enviado ninguna notificación.', 'No notifications sent yet.', 'まだ通知は送信されていません。', 'Ainda não há notificações enviadas.'),
  emptyFilter: L('Ninguna notificación en este filtro.', 'No notifications in this filter.', 'この条件に該当する通知はありません。', 'Nenhuma notificação neste filtro.'),
  hintTrack: L('El estado cuenta cuando se abre el correo (vía el píxel de seguimiento). Puede tardar unos segundos en reflejarse.', 'Status counts when the email is opened (via the tracking pixel). It can take a few seconds to show up.', '状態はメールが開封されたとき（追跡ピクセル経由）に記録されます。反映まで数秒かかることがあります。', 'O estado conta quando o e-mail é aberto (via pixel de rastreamento). Pode levar alguns segundos para aparecer.'),
  para: { cliente: L('Cliente', 'Customer', 'お客様', 'Cliente'), interno: L('Interno', 'Internal', '社内', 'Interno') },
  tipo: {
    recibo: L('Recibo', 'Receipt', '領収書', 'Recibo'),
    'reserva-confirmada': L('Reserva confirmada', 'Reservation confirmed', '予約確定', 'Reserva confirmada'),
    'reserva-cancelada': L('Reserva cancelada', 'Reservation cancelled', '予約キャンセル', 'Reserva cancelada'),
    'aviso-reserva': L('Aviso: reserva nueva', 'Alert: new reservation', '通知：新規予約', 'Aviso: nova reserva'),
    'aviso-pedido': L('Aviso: pedido nuevo', 'Alert: new order', '通知：新規注文', 'Aviso: novo pedido'),
    'aviso-envio': L('Aviso: envío nuevo', 'Alert: new delivery', '通知：新規配送', 'Aviso: nova entrega'),
    'inscripcion-confirmada': L('Inscripción confirmada', 'Sign-up confirmed', '申込確定', 'Inscrição confirmada'),
    'aviso-inscripcion': L('Aviso: inscripción nueva', 'Alert: new sign-up', '通知：新規申込', 'Aviso: nova inscrição'),
    bienvenida: L('Bienvenida', 'Welcome', 'ようこそ', 'Boas-vindas'),
  },
  to: L('Para', 'To', '宛先', 'Para'),
  sentAt: L((t) => `Enviado ${t}`, (t) => `Sent ${t}`, (t) => `送信 ${t}`, (t) => `Enviado ${t}`),
  readAt: L((t) => `Leído ${t}`, (t) => `Read ${t}`, (t) => `既読 ${t}`, (t) => `Lido ${t}`),
  notRead: L('Nadie lo ha abierto', 'Nobody has opened it', 'まだ誰も開いていません', 'Ninguém abriu ainda'),
  refLabel: L('Referencia', 'Reference', '参照', 'Referência'),
  statusLabel: L('Estado', 'Status', '状態', 'Estado'),
  refresh: L('Actualizar', 'Refresh', '更新', 'Atualizar'),
};

let ntfData = [];
let ntfFilter = 'todas';

function ntfT(o, ...args) {
  const v = o[(typeof I18n !== 'undefined' && I18n.lang) || 'es'] || o.es;
  return typeof v === 'function' ? v(...args) : v;
}

const ntfLocale = () => ({ es: 'es-CO', en: 'en-US', ja: 'ja-JP', pt: 'pt-BR' }[I18n.lang] || 'es-CO');

function ntfTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d)) return String(iso);
  const opts = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  if (d.getFullYear() !== new Date().getFullYear()) opts.year = 'numeric';
  return d.toLocaleString(ntfLocale(), opts);
}

function ntfEsc(s) {
  return String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

// Reutiliza las clases .rcl-badge de recibos.js: enviado = gris, visto/leído = azul.
function ntfBadge(leido) {
  const estado = leido ? 'leido' : 'enviado';
  const cssClass = leido ? 'rcl-visto' : 'rcl-enviado';
  const hora = leido ? ` · ${ntfEsc(ntfTime(leido))}` : '';
  return `<span class="rcl-badge ${cssClass}">${ntfEsc(ntfT(NTF.st[estado]))}${hora}</span>`;
}

function ntfApplyStatic() {
  document.getElementById('ntf-title').textContent = ntfT(NTF.title);
  document.getElementById('ntf-back-btn').textContent = I18n.t('backToHubBtn');
  document.getElementById('ntf-logout-btn').textContent = I18n.t('logoutBtn');
  document.getElementById('ntf-refresh-btn').textContent = ntfT(NTF.refresh);
  const hub = document.getElementById('hub-notificaciones-btn');
  if (hub) hub.textContent = ntfT(NTF.title);
}

async function loadNotificaciones(silent) {
  const msg = document.getElementById('ntf-status');
  if (!silent) msg.textContent = I18n.t('loadingText');
  try {
    ntfData = (await apiCall('listarNotificaciones', authParams())).notificaciones;
    msg.textContent = '';
    renderNotificaciones();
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

function showNotificaciones() {
  hideAllViews();
  document.getElementById('notificaciones-view').style.display = 'block';
  document.getElementById('ntf-who-label').textContent = identityLabel();
  ntfApplyStatic();
  loadNotificaciones(false);
}

function renderNotificaciones() {
  ntfApplyStatic();
  const counts = { todas: ntfData.length, noleido: 0, leido: 0 };
  ntfData.forEach((n) => counts[n.leido ? 'leido' : 'noleido']++);
  const filters = [
    ['todas', NTF.fAll, counts.todas],
    ['noleido', NTF.fUnread, counts.noleido],
    ['leido', NTF.fRead, counts.leido],
  ];
  document.getElementById('ntf-filters').innerHTML = filters
    .map(([id, label, n]) => `<button data-ntf-filter="${id}" type="button" class="${ntfFilter === id ? 'active' : ''}">${ntfEsc(ntfT(label))} (${n})</button>`)
    .join('');

  const rows = ntfFilter === 'todas' ? ntfData : ntfData.filter((n) => (ntfFilter === 'leido' ? n.leido : !n.leido));
  const list = document.getElementById('ntf-list');
  if (!rows.length) {
    list.innerHTML = `<p class="subt">${ntfEsc(ntfT(ntfData.length ? NTF.emptyFilter : NTF.empty))}</p>`;
    return;
  }
  list.innerHTML = rows.map((n) => {
    const lines = [
      n.enviado ? ntfT(NTF.sentAt, ntfTime(n.enviado)) : '',
      n.leido ? ntfT(NTF.readAt, ntfTime(n.leido)) : ntfT(NTF.notRead),
      n.refId ? `${ntfT(NTF.refLabel)}: ${n.refId}` : '',
    ].filter(Boolean);
    return `
      <div class="order-card rcl-card">
        <div class="rcl-head">
          <div><b>${ntfEsc(ntfT(NTF.tipo[n.tipo] || n.tipo))}</b> <span class="rcl-total">${ntfEsc(ntfT(NTF.para[n.para] || n.para))}</span></div>
          ${ntfBadge(n.leido)}
        </div>
        <p class="subt" style="margin:4px 0 8px;">${ntfEsc(n.destinatario || '—')} · ${ntfEsc(n.asunto || '')}</p>
        <div class="rcl-lines">${lines.map((l) => `<div>${ntfEsc(l)}</div>`).join('')}</div>
      </div>`;
  }).join('') + `<p class="subt" style="margin-top:14px;">${ntfEsc(ntfT(NTF.hintTrack))}</p>`;
}

document.getElementById('ntf-filters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-ntf-filter]');
  if (!b) return;
  ntfFilter = b.dataset.ntfFilter;
  renderNotificaciones();
});
