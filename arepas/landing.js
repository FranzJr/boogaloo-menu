/* Landing "Arepas a todo Japón" (/arepas/).
   El carrito, el catálogo, el drawer y el checkout son los mismos de /envios
   (../envios/envios.js); acá solo se pinta lo exclusivo de la landing en el
   idioma activo y se engancha a onLangChange. Los textos viven en este
   archivo con L(es, en, ja, pt) para no inflar js/i18n.js. */

const LN = {
  heroEyebrow: L('Envíos congelados a todo Japón', 'Frozen shipping all over Japan', '全国へ冷凍でお届け', 'Envios congelados para todo o Japão'),
  heroCta2: L('Cómo se calientan', 'How to heat them', '温め方を見る', 'Como aquecer'),
  priceFrom: L(
    (n) => `Desde ${n} · 6 arepas`,
    (n) => `From ${n} · 6 arepas`,
    (n) => `${n}〜 · アレパ6個`,
    (n) => `A partir de ${n} · 6 arepas`
  ),
  stats: [
    {
      big: L('2–3 días', '2–3 days', '2〜3日', '2–3 dias'),
      small: L('con Yamato Kuroneko', 'with Yamato Kuroneko', 'ヤマト運輸（クロネコ）', 'com Yamato Kuroneko'),
    },
    {
      big: L('Todo Japón', 'All of Japan', '日本全国', 'Todo o Japão'),
      small: L('incluye Hokkaido y Okinawa', 'including Hokkaido and Okinawa', '北海道・沖縄も対応', 'inclui Hokkaido e Okinawa'),
    },
    {
      big: L('10 minutos', '10 minutes', '10分', '10 minutos'),
      small: L('con o sin microondas', 'with or without a microwave', '電子レンジあり・なし両対応', 'com ou sem micro-ondas'),
    },
    {
      big: L('Envío gratis', 'Free shipping', '送料無料', 'Frete grátis'),
      small: (fee, free) => L(`desde ${free} · si no, ${fee}`, `from ${free} · otherwise ${fee}`, `${free}以上 · 未満は${fee}`, `a partir de ${free} · senão ${fee}`),
    },
  ],
  heatTitle: L(
    'Listas en 10 minutos, con o sin microondas',
    'Ready in 10 minutes, with or without a microwave',
    '10分で完成。電子レンジがなくても大丈夫',
    'Prontas em 10 minutos, com ou sem micro-ondas'
  ),
  heatSubtitle: L(
    'Elige la forma que te quede más cómoda: el sabor es el mismo.',
    'Pick whichever is easier for you: the flavor is the same.',
    'ご都合のよい方法でどうぞ。味は変わりません。',
    'Escolha a forma mais cômoda: o sabor é o mesmo.'
  ),
  heatNote: L(
    'Con la sartén o el horno la superficie queda más crujiente; con el microondas es lo más rápido. Los tiempos son una guía: ajusta según tu horno o microondas.',
    'A pan or oven gives a crispier surface; the microwave is fastest. Times are a guide: adjust to your oven or microwave.',
    'フライパンやオーブンなら表面がカリッと、電子レンジなら最も手早く仕上がります。時間は目安です。お使いのオーブンや電子レンジに合わせて調整してください。',
    'Na frigideira ou no forno a superfície fica mais crocante; o micro-ondas é o mais rápido. Os tempos são um guia: ajuste ao seu forno ou micro-ondas.'
  ),
  heatPork: L(
    ' El pernil debe quedar bien caliente por dentro antes de servir.',
    ' The pork must be piping hot inside before serving.',
    '豚肉は中までしっかり温めてからお召し上がりください。',
    ' O pernil deve ficar bem quente por dentro antes de servir.'
  ),
  finalTitle: L(
    'Tu próxima arepa está a un pedido de distancia',
    'Your next arepa is one order away',
    '次のアレパは、ご注文ひとつで届きます',
    'Sua próxima arepa está a um pedido de distância'
  ),
  finalText: L(
    'Hechas a mano en Nagoya, selladas al vacío y entregadas en tu puerta en 2–3 días.',
    'Handmade in Nagoya, vacuum-sealed and delivered to your door in 2–3 days.',
    '名古屋で手作りし、真空パックにしてご自宅まで2〜3日でお届けします。',
    'Feitas à mão em Nagoya, embaladas a vácuo e entregues na sua porta em 2–3 dias.'
  ),
  finalCta: L('Armar mi caja', 'Build my box', 'ボックスを作る', 'Montar minha caixa'),
};

function renderLanding() {
  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  const cheapest = Math.min(...ENVIOS_PRODUCTS.map((p) => p.precio));
  const fee = fmtY(ENVIOS_CONFIG.shippingFee);
  const free = fmtY(ENVIOS_CONFIG.freeShippingThreshold);

  set('ln-hero-eyebrow', ei(LN.heroEyebrow));
  set('ln-hero-cta2', ei(LN.heroCta2));
  set('ln-price-tag', ei({
    es: LN.priceFrom.es(fmtY(cheapest)),
    en: LN.priceFrom.en(fmtY(cheapest)),
    ja: LN.priceFrom.ja(fmtY(cheapest)),
    pt: LN.priceFrom.pt(fmtY(cheapest)),
  }));
  const hero = document.getElementById('ln-hero-img');
  if (hero) hero.alt = ei(ENVIOS_INDEX['arepa-queso-doble-crema'].nombre);

  const stats = LN.stats.map((s) => {
    const big = typeof s.big === 'function' ? s.big(fee, free) : s.big;
    const small = typeof s.small === 'function' ? s.small(fee, free) : s.small;
    return `<div class="ln-stat"><strong>${ei(big)}</strong><span>${ei(small)}</span></div>`;
  });
  document.getElementById('ln-stats').innerHTML = stats.join('');

  set('ln-heat-title', ei(LN.heatTitle));
  set('ln-heat-subtitle', ei(LN.heatSubtitle));
  set('ln-heat-note', ei(LN.heatNote) + (ENVIOS_INDEX['patacon-pernil'] ? ei(LN.heatPork) : ''));
  document.getElementById('ln-heat-grid').innerHTML = ENVIOS_PRODUCTS.map((p) => `
    <article class="ln-heat-card">
      <h4>${ei(p.nombre)}</h4>
      ${p.recalentadoMicro ? `
        <div class="ln-heat-mode ln-heat-micro"><b>${I18n.t('fzReheatMicro')}</b>${ei(p.recalentadoMicro)}</div>` : ''}
      <div class="ln-heat-mode ln-heat-pan"><b>${I18n.t('fzReheatNoMicro')}</b>${ei(p.recalentado)}</div>
    </article>
  `).join('');

  set('ln-final-title', ei(LN.finalTitle));
  set('ln-final-text', ei(LN.finalText));
  set('ln-final-cta', ei(LN.finalCta));
}

// Engancha la landing al cambio de idioma de la página (envios.js).
const lnBaseOnLangChange = onLangChange;
onLangChange = function () {
  lnBaseOnLangChange();
  renderLanding();
};

renderLanding();
