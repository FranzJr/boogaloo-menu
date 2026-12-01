/* Página /calendario/ — solo para administradores.
   Muestra la plantilla mensual (plantilla.html, 1080×1440, la misma que se
   publica en Instagram) escalada al ancho de la pantalla, con selector de mes
   e idioma (日本語 / Español). La plantilla se usa con ?render=1 para ocultar su
   panel de edición.

   Meses disponibles: los que tengan archivo meses/AAAA-MM.js. Para publicar un
   mes nuevo basta subir ese archivo (ver meses/2026-12.js); no hay que tocar
   este script. El mes que se abre por defecto es el actual (hora de Japón) o,
   si todavía no existe, el último publicado. */

const CL_L = (es, en, ja, pt) => ({ es, en, ja, pt });
// OJO: I18n es un `const` global (no cuelga de window), por eso se usa typeof.
const clLangNow = () => (typeof I18n !== 'undefined' && I18n.lang) || 'es';
const clT = (f) => f[clLangNow()] || f.es;

const CL = {
  pageSubtitle: CL_L('Calendario', 'Calendar', '営業日カレンダー', 'Calendário'),
  frameTitle: CL_L('Calendario de atención de Boogaloo', 'Boogaloo opening calendar', 'Boogaloo の営業日カレンダー', 'Calendário de funcionamento do Boogaloo'),
  note: CL_L(
    'Las fechas y horarios pueden cambiar en días especiales. ¿Quieres venir? Reserva tu mesa.',
    'Dates and hours may change on special days. Planning a visit? Book your table.',
    '特別な日は営業日・営業時間が変わることがあります。ご来店前にご予約もできます。',
    'Datas e horários podem mudar em dias especiais. Quer vir? Reserve sua mesa.'
  ),
  denied: CL_L(
    'Esta sección es solo para administradores. Inicia sesión como admin para verla.',
    'This section is for admins only. Sign in as an admin to view it.',
    'このページは管理者専用です。管理者としてログインしてください。',
    'Esta seção é só para administradores. Entre como admin para vê-la.'
  ),
  reserve: CL_L('Reservar mesa', 'Book a table', '席を予約する', 'Reservar mesa'),
};

const CL_MESES = {
  es: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  pt: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
};
function clMonthLabel(ym) {
  const [y, m] = ym.split('-').map(Number);
  const lang = clLangNow();
  if (lang === 'ja') return `${y}年${m}月`;
  return `${CL_MESES[lang][m - 1]} ${y}`;
}

// La plantilla solo existe en japonés y español: inglés y portugués se muestran en español.
function clDefaultLang() {
  return clLangNow() === 'ja' ? 'ja' : 'es';
}

let clMonths = []; // ['2026-12', ...] con archivo publicado
let clMonth = '';
let clLang = clDefaultLang();
let clLangChosen = false;

// Mes actual en hora de Japón, como 'AAAA-MM'.
function clNowYM() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit' }).format(new Date()).split('-');
  return parts[0] + '-' + parts[1];
}
function clAddMonths(ym, n) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + n, 1));
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0');
}

async function clDiscoverMonths() {
  const now = clNowYM();
  const candidates = [];
  for (let n = -2; n <= 3; n++) candidates.push(clAddMonths(now, n));
  const found = await Promise.all(
    candidates.map((ym) =>
      fetch(`meses/${ym}.js`, { method: 'HEAD' })
        .then((r) => (r.ok ? ym : null))
        .catch(() => null)
    )
  );
  clMonths = found.filter(Boolean);
  if (!clMonths.length) clMonths = [now]; // sin archivo: la plantilla usa el horario normal (meses/base.js)
  clMonth = clMonths.includes(now) ? now : clMonths.filter((m) => m <= now).pop() || clMonths[0];
}

// ---------------- Cabecera / pie ----------------

function clRenderHeader() {
  const mount = document.getElementById('cl-header-mount');
  mount.innerHTML = `
    <div class="flag-stripe"></div>
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="../index.html" style="text-decoration:none; color:inherit;">
          <picture>
            <source media="(max-width: 640px)" srcset="../img/logo/logo-mobile.png" />
            <img class="brand-logo" src="../img/logo/logo-web.png" alt="Boogaloo" />
          </picture>
          <div class="brand-text">
            <h1 class="sr-only">Boogaloo</h1>
            <p id="cl-page-subtitle"></p>
          </div>
        </a>
        <div class="header-actions">
          <span id="cl-lang-select-slot"></span>
          <a class="cart-btn" href="../index.html" style="text-decoration:none;">←</a>
        </div>
      </div>
    </header>
  `;
  mount.insertAdjacentHTML('beforeend', '<div id="cl-nav-mount"></div>');
  mountSiteNav('cl-nav-mount', '../');
  renderLangSelect(document.getElementById('cl-lang-select-slot'));
}

function clRenderFooter() {
  document.getElementById('cl-footer-mount').innerHTML = `
    <footer class="site-footer">
      <div class="site-footer-inner">
        <span id="cl-footer-text"></span>
        <nav class="footer-links">
          <a href="../index.html" id="cl-footer-menu-link"></a>
          <a href="../about.html" id="cl-footer-historia-link"></a>
          <a href="https://instagram.com/boogaloo.jp" target="_blank" rel="noopener">Instagram</a>
        </nav>
        <span class="footer-copyright" id="cl-footer-copyright"></span>
      </div>
    </footer>
  `;
}

// ---------------- Lienzo escalado ----------------

function clFit() {
  const stage = document.getElementById('cl-stage');
  const frame = document.getElementById('cl-frame');
  const scale = stage.clientWidth / 1080;
  frame.style.transform = `scale(${scale})`;
  stage.style.height = Math.round(1440 * scale) + 'px';
}

function clLoadFrame() {
  const frame = document.getElementById('cl-frame');
  const src = `plantilla.html?mes=${encodeURIComponent(clMonth)}&lang=${clLang}&render=1`;
  if (frame.getAttribute('src') !== src) frame.setAttribute('src', src);
  frame.title = clT(CL.frameTitle);
}

function clRenderControls() {
  const months = document.getElementById('cl-months');
  months.innerHTML = clMonths
    .map((ym) => `<button type="button" class="cl-chip" data-month="${ym}" aria-pressed="${ym === clMonth}">${clMonthLabel(ym)}</button>`)
    .join('');
  months.style.display = clMonths.length > 1 ? '' : 'none';
  document.getElementById('cl-langs').innerHTML = [['ja', '日本語'], ['es', 'Español']]
    .map(([k, label]) => `<button type="button" class="cl-chip" data-lang="${k}" aria-pressed="${k === clLang}">${label}</button>`)
    .join('');
}

function clApplyStaticI18n() {
  if (typeof applyLayoutI18n === 'function') applyLayoutI18n();
  if (!CL_ADMIN) {
    const d = document.getElementById('cl-denied');
    d.textContent = clT(CL.denied);
    d.style.display = '';
    document.getElementById('cl-controls').style.display = 'none';
    document.getElementById('cl-stage').style.display = 'none';
    document.getElementById('cl-note').style.display = 'none';
  }
  document.documentElement.lang = clLangNow();
  document.getElementById('cl-page-subtitle').textContent = clT(CL.pageSubtitle);
  document.getElementById('cl-footer-text').textContent = I18n.t('footerText');
  document.getElementById('cl-footer-menu-link').textContent = I18n.t('backToMenuBtn');
  document.getElementById('cl-footer-historia-link').textContent = I18n.t('abNavHistoria');
  document.getElementById('cl-footer-copyright').textContent = I18n.t('abCopyright', new Date().getFullYear());
  document.getElementById('cl-note').innerHTML = `${clT(CL.note)} <a href="../reserva.html">${clT(CL.reserve)}</a>`;
}

function onLangChange() {
  if (!clLangChosen) clLang = clDefaultLang();
  clApplyStaticI18n();
  if (!CL_ADMIN) return;
  clRenderControls();
  clLoadFrame();
}

// ---------------- Init ----------------

// Acceso: solo con sesión de admin en este navegador (igual que el resto de secciones de staff).
// Es una barrera de interfaz: el sitio es estático, así que no sustituye a un control en servidor.
function clEsAdmin() {
  const who = typeof detectStaffIdentity === 'function' ? detectStaffIdentity() : null;
  return !!(who && who.esAdmin);
}
const CL_ADMIN = clEsAdmin();

clRenderHeader();
clRenderFooter();
clApplyStaticI18n();

document.getElementById('cl-months').addEventListener('click', (e) => {
  const b = e.target.closest('[data-month]');
  if (!b) return;
  clMonth = b.dataset.month;
  clRenderControls();
  clLoadFrame();
});
document.getElementById('cl-langs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-lang]');
  if (!b) return;
  clLang = b.dataset.lang;
  clLangChosen = true;
  clRenderControls();
  clLoadFrame();
});
if (CL_ADMIN) {
  window.addEventListener('resize', clFit);
  clFit();
  clDiscoverMonths().then(() => {
    clRenderControls();
    clLoadFrame();
    clFit();
  });
}
