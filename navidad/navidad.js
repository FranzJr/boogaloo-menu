/* Landing de Navidad (/navidad/) — "Navidad con amor".
   Los combos se arman SOLO con platos del menú (js/menu-data.js) y su precio es
   la suma de los precios de carta: no hay descuento inventado. Para reservar con
   un combo se pasan los platos por la URL a reserva.html (?items=sku:cant,...),
   y el servidor sigue calculando precios con su propio menú. Los textos viven en
   este archivo con L(es, en, ja, pt) para no inflar js/i18n.js. */

const fmtY = (n) => '¥' + Math.round(Number(n) || 0).toLocaleString('ja-JP');

// Navidad a medianoche (hora de Japón). Pasada esa fecha, la cuenta atrás se convierte en un saludo.
const NAVIDAD_FECHA = new Date('2026-12-25T00:00:00+09:00');

const NV = {
  pageSubtitle: L('Navidad con amor', 'Christmas with love', '愛をこめたクリスマス', 'Natal com amor'),
  eyebrow: L('Navidad 2026 · Nagoya', 'Christmas 2026 · Nagoya', 'クリスマス2026 · 名古屋', 'Natal 2026 · Nagoya'),
  title: L('Navidad con amor, sabor colombiano', 'Christmas with love, Colombian flavor', '愛をこめて、コロンビアの味のクリスマス', 'Natal com amor, sabor colombiano'),
  subtitle: L(
    'Esta Navidad no la pases sola ni solo: ven a compartir una mesa llena de colores, aromas y cariño colombiano en el corazón de Nagoya.',
    "Don't spend this Christmas alone: come share a table full of color, aroma and Colombian warmth in the heart of Nagoya.",
    'この冬は、色と香りとコロンビアのぬくもりがあふれる食卓を、名古屋のまんなかで一緒に囲みませんか。',
    'Não passe este Natal sozinho: venha compartilhar uma mesa cheia de cor, aroma e carinho colombiano no coração de Nagoya.'
  ),
  ctaCombos: L('Ver los combos', 'See the combos', 'コンボを見る', 'Ver os combos'),
  ctaReserve: L('Reservar mesa', 'Book a table', '席を予約する', 'Reservar mesa'),
  badge: L('Hecho a mano con amor', 'Handmade with love', '愛をこめて手作り', 'Feito à mão com amor'),
  countdownDays: (d) => L(
    `Faltan ${d} ${d === 1 ? 'día' : 'días'} para Navidad`,
    `${d} ${d === 1 ? 'day' : 'days'} until Christmas`,
    `クリスマスまであと${d}日`,
    `Faltam ${d} ${d === 1 ? 'dia' : 'dias'} para o Natal`
  ),
  countdownToday: L('¡Hoy es Nochebuena! 🎄', "It's Christmas Eve! 🎄", '今日はクリスマスイブ！🎄', 'Hoje é véspera de Natal! 🎄'),
  countdownDone: L('¡Feliz Navidad! 🎅', 'Merry Christmas! 🎅', 'メリークリスマス！🎅', 'Feliz Natal! 🎅'),
  notes: [
    {
      icon: '❤️',
      title: L('Hecho con cariño', 'Made with care', '心をこめて', 'Feito com carinho'),
      text: L('Recetas colombianas de siempre, preparadas a mano.', 'Classic Colombian recipes, made by hand.', 'いつものコロンビアのレシピを、ひとつずつ手作りで。', 'Receitas colombianas de sempre, feitas à mão.'),
    },
    {
      icon: '🎁',
      title: L('Para compartir', 'Made to share', 'シェアして楽しむ', 'Para compartilhar'),
      text: L('Combos pensados para dos, para cuatro o para una tarde dulce.', 'Combos for two, for four, or for a sweet afternoon.', '2人にも4人にも、甘いひとときにも。', 'Combos para dois, para quatro ou para uma tarde doce.'),
    },
    {
      icon: '🎄',
      title: L('Tu mesa te espera', 'Your table awaits', 'お席をご用意します', 'Sua mesa te espera'),
      text: L('Reserva en un minuto y llega a disfrutar.', 'Book in a minute and just come enjoy.', '1分で予約、あとは楽しむだけ。', 'Reserve em um minuto e venha aproveitar.'),
    },
  ],
  combosTitle: L('Elige tu combo de Navidad', 'Pick your Christmas combo', 'クリスマスコンボを選ぼう', 'Escolha seu combo de Natal'),
  combosSubtitle: L('Platos del menú, armados para compartir.', 'Dishes from our menu, put together for sharing.', 'メニューの料理を、シェアしやすい組み合わせにしました。', 'Pratos do cardápio, montados para compartilhar.'),
  forPeople: (n) => L(`Para ${n}`, `For ${n}`, `${n}名さま向け`, `Para ${n}`),
  tag: { amor: L('El favorito de las parejas', 'A couple favorite', 'カップルに人気', 'Favorito dos casais'), familia: L('Para la mesa grande', 'For the big table', 'みんなで囲む食卓に', 'Para a mesa grande'), dulce: L('Para algo dulce', 'For something sweet', '甘いものをご希望なら', 'Para algo doce') },
  menuPrice: L('precio de carta', 'menu price', 'メニュー価格', 'preço de carta'),
  reserveCombo: L('Reservar con este combo', 'Book with this combo', 'このコンボで予約', 'Reservar com este combo'),
  fineprint: L(
    'Los combos son una sugerencia armada con platos del menú, al precio de carta. Al reservar podrás cambiar cantidades y platos. Avísanos de alergias en las notas.',
    'Combos are a suggestion built from menu dishes at menu prices. When booking you can change quantities and dishes. Let us know about allergies in the notes.',
    'コンボはメニューの料理を通常価格で組み合わせたご提案です。予約時に数量や料理を変更できます。アレルギーはご予約のメモでお知らせください。',
    'Os combos são uma sugestão montada com pratos do cardápio, ao preço de carta. Ao reservar você pode mudar quantidades e pratos. Avise sobre alergias nas notas.'
  ),
  cardTitle: L('Regala una invitación con amor', 'Send an invitation with love', '愛をこめて、お誘いを贈ろう', 'Envie um convite com amor'),
  cardText: L(
    'Escríbele a esa persona especial y compártele esta página: la mejor excusa para una cena juntos.',
    'Write to that special someone and share this page: the best excuse for dinner together.',
    '大切な人にメッセージを添えて、このページを送りましょう。一緒に食事をするきっかけに。',
    'Escreva para aquela pessoa especial e compartilhe esta página: a melhor desculpa para um jantar juntos.'
  ),
  cardToLabel: L('¿Para quién es? (nombre)', 'Who is it for? (name)', 'お名前（宛先）', 'Para quem é? (nome)'),
  cardToPlaceholder: L('Ej. Mamá, Yuki, mi amor…', 'e.g. Mom, Yuki, my love…', '例：ママ、ゆき、大好きな人', 'Ex.: Mãe, Yuki, meu amor…'),
  cardMessage: (to) => L(
    `${to ? to + ', ' : ''}te invito a celebrar la Navidad en Boogaloo ❤️🎄 Arepas, bandeja paisa y mucho cariño colombiano en Nagoya.`,
    `${to ? to + ', ' : ''}I'd love to celebrate Christmas with you at Boogaloo ❤️🎄 Arepas, bandeja paisa and lots of Colombian warmth in Nagoya.`,
    `${to ? to + '、' : ''}Boogaloo でクリスマスを一緒に過ごしませんか ❤️🎄 名古屋でアレパやバンデハ・パイサ、コロンビアのぬくもりを。`,
    `${to ? to + ', ' : ''}quero comemorar o Natal com você no Boogaloo ❤️🎄 Arepas, bandeja paisa e muito carinho colombiano em Nagoya.`
  ),
  cardShare: L('Compartir mi invitación', 'Share my invitation', '招待をシェアする', 'Compartilhar meu convite'),
  cardCopied: L('Copiado: pégalo donde quieras 💌', 'Copied: paste it anywhere 💌', 'コピーしました。好きなところに貼り付けてください 💌', 'Copiado: cole onde quiser 💌'),
  cardFail: L('No se pudo compartir; copia el texto de arriba.', "Couldn't share; copy the text above.", '共有できませんでした。上の文章をコピーしてください。', 'Não foi possível compartilhar; copie o texto acima.'),
  finalTitle: L('Haz de esta Navidad una mesa llena', 'Make this Christmas a full table', 'このクリスマスを、にぎやかな食卓に', 'Faça deste Natal uma mesa cheia'),
  finalText: L('Reserva tu lugar y ven con quien más quieres.', 'Book your spot and come with the people you love.', 'お席を予約して、大切な人とお越しください。', 'Reserve seu lugar e venha com quem você mais ama.'),
  finalCta: L('Reservar mesa', 'Book a table', '席を予約する', 'Reservar mesa'),
};

// Cada combo: sku -> cantidad. Todos deben existir en MENU_INDEX (js/menu-data.js).
const COMBOS = [
  {
    id: 'amor',
    personas: 2,
    img: '../img/platos/bandeja-paisa.jpg',
    nombre: L('Combo Amor', 'Love Combo', 'ラブコンボ', 'Combo Amor'),
    desc: L(
      'Una bandeja paisa y un patacón con carne para compartir, dos jugos de maracuyá y una oblea especial de postre.',
      'A bandeja paisa and a patacón with beef to share, two passion fruit juices and a special oblea for dessert.',
      'バンデハ・パイサとパタコン・コン・カルネをシェア。パッションフルーツジュース2杯と、デザートに特製オブレア。',
      'Uma bandeja paisa e um patacón com carne para dividir, dois sucos de maracujá e uma oblea especial de sobremesa.'
    ),
    items: { 'bandeja-paisa': 1, 'patacon-carne': 1, 'jugo-maracuya-agua-12': 2, 'oblea-special': 1 },
  },
  {
    id: 'familia',
    personas: 4,
    img: '../img/platos/patacon-carne.jpg',
    nombre: L('Combo Familia', 'Family Combo', 'ファミリーコンボ', 'Combo Família'),
    desc: L(
      'Dos bandejas paisas, dos patacones con carne, cuatro empanadas, cuatro jugos de guanábana y dos milhojas de arequipe.',
      'Two bandejas paisas, two beef patacones, four empanadas, four soursop juices and two arequipe milhojas.',
      'バンデハ・パイサ2皿、パタコン・コン・カルネ2皿、エンパナーダ4個、グアナバナジュース4杯、アレキペのミルフォハス2個。',
      'Duas bandejas paisas, dois patacones com carne, quatro empanadas, quatro sucos de graviola e duas milhojas de arequipe.'
    ),
    items: { 'bandeja-paisa': 2, 'patacon-carne': 2, 'empanada-carne': 2, 'empanada-pollo-queso': 2, 'jugo-guanabana-12': 4, 'postre-milhojas': 2 },
  },
  {
    id: 'dulce',
    personas: 2,
    img: '../img/platos/postre-brownie.jpg',
    nombre: L('Tarde Dulce', 'Sweet Afternoon', 'スイートな午後', 'Tarde Doce'),
    desc: L(
      'Un brownie de arequipe, un alfajor de arequipe y dos capuccinos: la excusa perfecta para charlar.',
      'An arequipe brownie, an arequipe alfajor and two cappuccinos: the perfect excuse to chat.',
      'アレキペのブラウニーとアルファホール、カプチーノ2杯。おしゃべりにぴったりの組み合わせです。',
      'Um brownie de arequipe, um alfajor de arequipe e dois capuccinos: a desculpa perfeita para conversar.'
    ),
    items: { 'postre-brownie': 1, 'postre-alfajor': 1, 'capuccino-8': 2 },
  },
];

function comboTotal(c) {
  return Object.entries(c.items).reduce((sum, [sku, qty]) => sum + (MENU_INDEX[sku] ? MENU_INDEX[sku].precio * qty : 0), 0);
}

function comboLink(c) {
  const items = Object.entries(c.items).map(([sku, qty]) => `${sku}:${qty}`).join(',');
  // La nota va siempre en español: es lo que lee el personal en la reserva.
  const nota = `Combo de Navidad: ${c.nombre.es} (${c.personas} personas)`;
  return `../reserva.html?personas=${c.personas}&items=${encodeURIComponent(items)}&nota=${encodeURIComponent(nota)}`;
}

// ---------------- Texto traducible ----------------

const t = (field) => mi(field);
const setText = (id, text) => {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
};

function renderHeader() {
  const mount = document.getElementById('nv-header-mount');
  mount.innerHTML = `
    <div class="flag-stripe"></div>
    <header class="site-header nv-header">
      <div class="header-inner">
        <a class="brand" href="../index.html" style="text-decoration:none; color:inherit;">
          <picture>
            <source media="(max-width: 640px)" srcset="../img/logo/logo-mobile.png" />
            <img class="brand-logo" src="../img/logo/logo-web.png" alt="Boogaloo" />
          </picture>
          <div class="brand-text">
            <h1 class="sr-only">Boogaloo</h1>
            <p id="nv-page-subtitle"></p>
          </div>
        </a>
        <div class="header-actions">
          <span id="nv-lang-select-slot"></span>
          <a class="cart-btn" href="../index.html" id="nv-back-link" style="text-decoration:none;">←</a>
        </div>
      </div>
    </header>
  `;
  mount.insertAdjacentHTML('beforeend', '<div id="nv-nav-mount"></div>');
  mountSiteNav('nv-nav-mount', '../');
  renderLangSelect(document.getElementById('nv-lang-select-slot'));
}

function renderFooter() {
  document.getElementById('nv-footer-mount').innerHTML = `
    <footer class="site-footer">
      <div class="site-footer-inner">
        <span id="nv-footer-text"></span>
        <nav class="footer-links">
          <a href="../index.html" id="nv-footer-menu-link"></a>
          <a href="../about.html" id="nv-footer-historia-link"></a>
          <a href="https://instagram.com/boogaloo.jp" target="_blank" rel="noopener">Instagram</a>
        </nav>
        <span class="footer-copyright" id="nv-footer-copyright"></span>
      </div>
    </footer>
  `;
}

// Nieve y corazones: decoración con CSS, sin dependencias.
function renderDecor() {
  let snow = '';
  for (let i = 0; i < 26; i++) {
    const left = Math.round(Math.random() * 100);
    const duration = (7 + Math.random() * 7).toFixed(1);
    const delay = (Math.random() * 8).toFixed(1);
    const size = (4 + Math.random() * 5).toFixed(1);
    snow += `<span style="left:${left}%; width:${size}px; height:${size}px; animation-duration:${duration}s; animation-delay:${delay}s;"></span>`;
  }
  document.getElementById('nv-snow').innerHTML = snow;
  let hearts = '';
  for (let i = 0; i < 7; i++) {
    const left = 6 + Math.round(Math.random() * 88);
    const duration = (9 + Math.random() * 6).toFixed(1);
    const delay = (Math.random() * 9).toFixed(1);
    const size = (14 + Math.random() * 14).toFixed(0);
    hearts += `<span style="left:${left}%; font-size:${size}px; animation-duration:${duration}s; animation-delay:${delay}s;">❤</span>`;
  }
  document.getElementById('nv-hearts').innerHTML = hearts;
}

function renderCountdown() {
  // Compara por día natural en hora de Japón (UTC+9) para que el aviso no cambie según la zona del visitante.
  const jst = (d) => new Date(d.getTime() + 9 * 3600 * 1000);
  const hoy = jst(new Date());
  const hoyDia = Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth(), hoy.getUTCDate());
  const navDia = Date.UTC(2026, 11, 25);
  const dias = Math.round((navDia - hoyDia) / 86400000);
  let msg;
  if (dias > 1) msg = NV.countdownDays(dias);
  else if (dias === 1) msg = NV.countdownToday;
  else msg = NV.countdownDone;
  const el = document.getElementById('nv-countdown');
  el.textContent = t(msg);
}

function renderCombos() {
  document.getElementById('nv-combo-grid').innerHTML = COMBOS.map((c) => {
    const lista = Object.entries(c.items)
      .filter(([sku]) => MENU_INDEX[sku])
      .map(([sku, qty]) => `<li><b>${qty}×</b> ${mi(MENU_INDEX[sku].nombre)}</li>`)
      .join('');
    return `
      <article class="nv-combo" data-combo="${c.id}">
        <div class="nv-combo-photo">
          <img src="${c.img}" alt="${mi(c.nombre)}" loading="lazy" width="600" height="450" />
          <span class="nv-combo-tag">${t(NV.tag[c.id])}</span>
        </div>
        <div class="nv-combo-body">
          <div class="nv-combo-head">
            <h4>${mi(c.nombre)}</h4>
            <span class="nv-combo-people">${t(NV.forPeople(c.personas))}</span>
          </div>
          <p class="nv-combo-desc">${mi(c.desc)}</p>
          <ul class="nv-combo-list">${lista}</ul>
          <div class="nv-combo-foot">
            <div class="nv-combo-price"><strong>${fmtY(comboTotal(c))}</strong><span>${t(NV.menuPrice)}</span></div>
            <a class="nv-btn-red" href="${comboLink(c)}" data-combo-cta="${c.id}">${t(NV.reserveCombo)}</a>
          </div>
        </div>
      </article>`;
  }).join('');
}

function cardText() {
  const to = document.getElementById('nv-card-to').value.trim();
  const msg = t(NV.cardMessage(to));
  return to ? msg : msg.charAt(0).toUpperCase() + msg.slice(1);
}

function renderCard() {
  document.getElementById('nv-card-preview').textContent = cardText();
}

async function shareCard() {
  const status = document.getElementById('nv-card-status');
  const text = cardText();
  const url = location.origin + location.pathname;
  status.textContent = '';
  try {
    if (navigator.share) {
      await navigator.share({ text, url });
      return;
    }
    await navigator.clipboard.writeText(text + ' ' + url);
    status.textContent = t(NV.cardCopied);
  } catch (e) {
    if (e && e.name === 'AbortError') return; // la persona cerró el menú de compartir
    status.textContent = t(NV.cardFail);
  }
}

function applyStaticI18n() {
  if (typeof applyLayoutI18n === 'function') applyLayoutI18n();
  document.documentElement.lang = I18n.lang || 'es';
  setText('nv-page-subtitle', t(NV.pageSubtitle));
  setText('nv-footer-text', I18n.t('footerText'));
  setText('nv-footer-menu-link', I18n.t('backToMenuBtn'));
  setText('nv-footer-historia-link', I18n.t('abNavHistoria'));
  setText('nv-footer-copyright', I18n.t('abCopyright', new Date().getFullYear()));

  setText('nv-eyebrow', t(NV.eyebrow));
  setText('nv-title', t(NV.title));
  setText('nv-subtitle', t(NV.subtitle));
  setText('nv-cta-combos', t(NV.ctaCombos));
  setText('nv-cta-reserve', t(NV.ctaReserve));
  setText('nv-badge', t(NV.badge));
  renderCountdown();

  document.getElementById('nv-notes').innerHTML = NV.notes
    .map((n) => `<div class="nv-note"><span class="nv-note-icon" aria-hidden="true">${n.icon}</span><strong>${t(n.title)}</strong><span>${t(n.text)}</span></div>`)
    .join('');

  setText('nv-combos-title', t(NV.combosTitle));
  setText('nv-combos-subtitle', t(NV.combosSubtitle));
  setText('nv-fineprint', t(NV.fineprint));
  renderCombos();

  setText('nv-card-title', t(NV.cardTitle));
  setText('nv-card-text', t(NV.cardText));
  setText('nv-card-to-label', t(NV.cardToLabel));
  document.getElementById('nv-card-to').placeholder = t(NV.cardToPlaceholder);
  setText('nv-card-share', t(NV.cardShare));
  renderCard();

  setText('nv-final-title', t(NV.finalTitle));
  setText('nv-final-text', t(NV.finalText));
  setText('nv-final-cta', t(NV.finalCta));
}

function onLangChange() {
  applyStaticI18n();
}

// ---------------- Init ----------------

renderHeader();
renderFooter();
renderDecor();
applyStaticI18n();

document.getElementById('nv-card-to').addEventListener('input', renderCard);
document.getElementById('nv-card-share').addEventListener('click', shareCard);
