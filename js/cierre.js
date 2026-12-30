/* Aviso de cierre: "Cerramos por viaje a Colombia (recogiendo café del campo)".
   Se monta solo, justo debajo del header (#site-header-mount), en las páginas
   públicas que incluyen este script. Tiene dos partes:
     1. Banner con el osito en el cafetal, el mensaje de cierre y el aviso de
        que desde el 2 de febrero se atiende únicamente con reserva.
     2. Franja de "historias": una foto por cada publicación del Instagram
        que hable del viaje, con visor a pantalla completa estilo historia.
        Las fotos salen de data/historias.json (se agregan con
        scripts/add-historia.sh; ver ese archivo).

   Para mover fechas, edita CIERRE aquí abajo; nada más. */

(function () {
  // Fechas en hora de Japón (YYYY-MM-DD). "avisoDesde" = desde cuándo se
  // anuncia el cierre; "cierraDesde"/"cierraHasta" = días cerrados (inclusive);
  // "soloReservaDesde" = desde cuándo se atiende únicamente con reserva.
  const CIERRE = {
    avisoDesde: '2026-12-22',
    cierraDesde: '2027-01-01',
    cierraHasta: '2027-02-01',
    soloReservaDesde: '2027-02-02',
    historiasMax: 10,
    segundosPorHistoria: 5,
  };

  const T = {
    es: {
      kicker: { antes: 'Aviso de cierre', durante: 'Cerrado por viaje', despues: 'Atención solo con reserva' },
      title: {
        antes: 'Desde el 1 de enero cerramos: nos vamos a Colombia a recoger café del campo',
        durante: 'Estamos en Colombia recogiendo café del campo',
        despues: 'Por ahora atendemos únicamente con reserva',
      },
      body: {
        antes: 'Vamos a las fincas a recoger y probar el café que después sirve Boogaloo. Reabrimos el 2 de febrero.',
        durante: 'Estamos en las fincas, grano a grano, con el café que después sirve Boogaloo. Seguimos aquí por Instagram.',
        despues: 'Volvimos de Colombia con café nuevo. Para que tengas mesa y todo listo, reserva antes de venir.',
      },
      chip: 'Desde el 2 de febrero: atención únicamente con reserva',
      reserve: 'Reservar mesa',
      ig: 'Instagram',
      stories: 'Historias del viaje',
      close: 'Cerrar',
      alt: 'Osito de Boogaloo recogiendo café en Colombia',
    },
    en: {
      kicker: { antes: 'Closing notice', durante: 'Closed for a trip', despues: 'By reservation only' },
      title: {
        antes: "From January 1st we're closed: we're going to Colombia to pick coffee at the farms",
        durante: "We're in Colombia picking coffee at the farms",
        despues: 'For now we are open by reservation only',
      },
      body: {
        antes: "We're visiting the farms to pick and taste the coffee Boogaloo serves. We reopen on February 2.",
        durante: "We're at the farms, bean by bean, with the coffee Boogaloo will serve. Follow along on Instagram.",
        despues: "We're back from Colombia with new coffee. To make sure your table is ready, please reserve before you come.",
      },
      chip: 'From February 2: open by reservation only',
      reserve: 'Reserve a table',
      ig: 'Instagram',
      stories: 'Trip stories',
      close: 'Close',
      alt: 'Boogaloo bear picking coffee in Colombia',
    },
    ja: {
      kicker: { antes: '休業のお知らせ', durante: '旅のためお休み中', despues: '完全予約制' },
      title: {
        antes: '1月1日からお休みします。コロンビアでコーヒーの収穫に行ってきます',
        durante: 'コロンビアのコーヒー農園で収穫中です',
        despues: '当面のあいだ、ご予約のお客様のみ承ります',
      },
      body: {
        antes: 'Boogalooでお出しするコーヒーを、農園で摘んで味見してきます。営業再開は2月2日です。',
        durante: 'Boogalooでお出しするコーヒーを、農園で一粒ずつ摘んでいます。様子はInstagramでお届けします。',
        despues: 'コロンビアから新しいコーヒーを持ち帰りました。お席をご用意するため、ご来店前にご予約ください。',
      },
      chip: '2月2日から：完全予約制',
      reserve: '席を予約する',
      ig: 'Instagram',
      stories: '旅のストーリー',
      close: '閉じる',
      alt: 'コロンビアでコーヒーを摘むBoogalooのくま',
    },
    pt: {
      kicker: { antes: 'Aviso de fechamento', durante: 'Fechado para uma viagem', despues: 'Somente com reserva' },
      title: {
        antes: 'A partir de 1º de janeiro fechamos: vamos à Colômbia colher café nas fazendas',
        durante: 'Estamos na Colômbia colhendo café nas fazendas',
        despues: 'Por enquanto atendemos somente com reserva',
      },
      body: {
        antes: 'Vamos às fazendas colher e provar o café que o Boogaloo serve. Reabrimos em 2 de fevereiro.',
        durante: 'Estamos nas fazendas, grão a grão, com o café que o Boogaloo vai servir. Acompanhe pelo Instagram.',
        despues: 'Voltamos da Colômbia com café novo. Para deixar sua mesa pronta, reserve antes de vir.',
      },
      chip: 'A partir de 2 de fevereiro: somente com reserva',
      reserve: 'Reservar mesa',
      ig: 'Instagram',
      stories: 'Histórias da viagem',
      close: 'Fechar',
      alt: 'Ursinho do Boogaloo colhendo café na Colômbia',
    },
  };

  const INSTAGRAM_URL = 'https://instagram.com/boogaloo.jp';

  function todayJst() {
    // Fecha de hoy en Japón, sin depender de la zona horaria del visitante.
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(new Date());
  }

  function phase(today) {
    if (today < CIERRE.avisoDesde) return null;
    if (today < CIERRE.cierraDesde) return 'antes';
    if (today <= CIERRE.cierraHasta) return 'durante';
    return 'despues';
  }

  function lang() {
    const l = typeof I18n !== 'undefined' && I18n.lang ? I18n.lang : 'es';
    return T[l] ? l : 'es';
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // Solo se aceptan rutas del sitio o https para las fotos/enlaces de historias.
  function safeUrl(u, allowRelative) {
    const s = String(u || '').trim();
    if (/^https:\/\//i.test(s)) return s;
    if (allowRelative && /^[\w./-]+$/.test(s) && !s.startsWith('//') && !s.includes('..')) return s;
    return '';
  }

  // Ilustración del osito recogiendo café (img/oso/oso-cafe-colombia.webp, PNG recortado sin fondo).
  const SCENE = '<img class="cierre-art" src="img/oso/oso-cafe-colombia.webp" alt="" width="900" height="987" />';

  let stories = [];
  let viewerIdx = 0;
  let viewerTimer = null;
  let lastFocus = null;

  function bannerHtml(ph, L) {
    const showChip = ph !== 'despues';
    return `
      <div class="cierre-main">
        <div class="cierre-scene" role="img" aria-label="${esc(L.alt)}">${SCENE}</div>
        <div class="cierre-body">
          <p class="cierre-kicker">${esc(L.kicker[ph])}</p>
          <h2 class="cierre-title">${esc(L.title[ph])}</h2>
          <p class="cierre-text">${esc(L.body[ph])}</p>
          ${showChip ? `<p class="cierre-chip">${esc(L.chip)}</p>` : ''}
          <div class="cierre-actions">
            <a class="primary-btn" href="reserva.html">${esc(L.reserve)}</a>
            <a class="ghost-btn" href="${INSTAGRAM_URL}" target="_blank" rel="noopener">${esc(L.ig)} @boogaloo.jp</a>
          </div>
        </div>
      </div>
      ${stories.length ? `
      <div class="cierre-stories" aria-label="${esc(L.stories)}">
        <p class="cierre-stories-title">${esc(L.stories)}</p>
        <div class="cierre-stories-row">
          ${stories.map((s, i) => `<button type="button" class="cierre-story" data-story="${i}" aria-label="${esc(captionFor(s.caption) || L.stories)}"><span class="cierre-story-ring"><img src="${esc(s.img)}" alt="" loading="lazy" /></span></button>`).join('')}
        </div>
      </div>` : ''}`;
  }

  // ---------------- Visor de historias ----------------
  function closeViewer() {
    clearTimeout(viewerTimer);
    const v = document.getElementById('cierre-viewer');
    if (v) v.remove();
    document.body.classList.remove('cierre-viewer-open');
    document.removeEventListener('keydown', onViewerKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onViewerKey(e) {
    if (e.key === 'Escape') closeViewer();
    else if (e.key === 'ArrowRight') showStory(viewerIdx + 1);
    else if (e.key === 'ArrowLeft') showStory(viewerIdx - 1);
  }

  function captionFor(c) {
    if (c && typeof c === 'object') return String(c[lang()] || c.es || '').slice(0, 220);
    return String(c || '').slice(0, 220);
  }

  function showStory(i) {
    const v = document.getElementById('cierre-viewer');
    if (!v) return;
    if (i < 0) i = 0;
    if (i >= stories.length) return closeViewer();
    viewerIdx = i;
    const L = T[lang()];
    const s = stories[i];
    v.querySelector('.cierre-viewer-bars').innerHTML = stories
      .map((_, k) => `<span class="cierre-bar${k < i ? ' done' : ''}"><i${k === i ? ` class="run" style="animation-duration:${CIERRE.segundosPorHistoria}s"` : ''}></i></span>`)
      .join('');
    v.querySelector('.cierre-viewer-img').src = s.img;
    v.querySelector('.cierre-viewer-caption').textContent = captionFor(s.caption);
    clearTimeout(viewerTimer);
    viewerTimer = setTimeout(() => showStory(viewerIdx + 1), CIERRE.segundosPorHistoria * 1000);
  }

  function openViewer(i) {
    closeViewer();
    const L = T[lang()];
    lastFocus = document.activeElement;
    const v = document.createElement('div');
    v.id = 'cierre-viewer';
    v.className = 'cierre-viewer';
    v.setAttribute('role', 'dialog');
    v.setAttribute('aria-modal', 'true');
    v.setAttribute('aria-label', L.stories);
    v.innerHTML = `
      <div class="cierre-viewer-card">
        <div class="cierre-viewer-bars"></div>
        <button type="button" class="cierre-viewer-close" aria-label="${esc(L.close)}">✕</button>
        <img class="cierre-viewer-img" alt="" />
        <button type="button" class="cierre-viewer-prev" aria-label="‹"></button>
        <button type="button" class="cierre-viewer-next" aria-label="›"></button>
        <div class="cierre-viewer-foot">
          <p class="cierre-viewer-caption"></p>
        </div>
      </div>`;
    v.addEventListener('click', (e) => {
      if (e.target === v || e.target.closest('.cierre-viewer-close')) closeViewer();
      else if (e.target.closest('.cierre-viewer-prev')) showStory(viewerIdx - 1);
      else if (e.target.closest('.cierre-viewer-next')) showStory(viewerIdx + 1);
    });
    document.body.appendChild(v);
    document.body.classList.add('cierre-viewer-open');
    document.addEventListener('keydown', onViewerKey);
    showStory(i);
    v.querySelector('.cierre-viewer-close').focus();
  }

  // ---------------- Montaje ----------------
  function render() {
    const ph = phase(todayJst());
    let el = document.getElementById('cierre-banner');
    if (!ph) {
      document.body.classList.remove('cierre-activo');
      if (el) el.remove();
      return;
    }
    if (!el) {
      const mount = document.getElementById('site-header-mount');
      if (!mount) return;
      el = document.createElement('section');
      el.id = 'cierre-banner';
      el.className = 'cierre-banner';
      mount.parentNode.insertBefore(el, mount.nextSibling);
      el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-story]');
        if (b) openViewer(Number(b.dataset.story));
      });
    }
    // Mientras estamos cerrados, "Pedir a la mesa" no tiene sentido.
    document.body.classList.toggle('cierre-activo', ph === 'durante');
    el.setAttribute('aria-label', T[lang()].kicker[ph]);
    el.innerHTML = bannerHtml(ph, T[lang()]);
  }

  function loadStories() {
    return fetch('data/historias.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => {
        stories = (Array.isArray(list) ? list : [])
          .map((s) => ({
            img: safeUrl(s.img, true),
            caption: s.caption && typeof s.caption === 'object' ? s.caption : String(s.caption || ''),
            fecha: String(s.fecha || ''),
          }))
          .filter((s) => s.img)
          .sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0)) // más nueva primero
          .slice(0, CIERRE.historiasMax);
      })
      .catch(() => {
        stories = [];
      });
  }

  function init() {
    render();
    loadStories().then(render);
    // Cambio de idioma: el selector del sitio dispara 'change' después de I18n.set.
    document.addEventListener('change', (e) => {
      if (e.target && e.target.classList && e.target.classList.contains('lang-select')) render();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
