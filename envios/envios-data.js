/* Catálogo de "Envíos congelados" — independiente del menú del restaurante
   (js/menu-data.js). Enfocado únicamente en arepas: Arepa Tela (sin
   relleno) y Arepa con Queso Doble Crema. Un mismo plato puede existir acá
   y en el menú con contenido/precio distinto, porque acá se vende por pack
   para viajar congelado, no por porción para comer en el local.

   Ajusta ENVIOS_CONFIG y los precios/packs de abajo según tu operación real
   de envíos (proveedor de caja térmica, transportadora, Stripe, etc). */

const L = (es, en, ja, pt) => ({ es, en, ja, pt });

const ENVIOS_CONFIG = {
  // Pedidos iguales o mayores a este monto (¥) no pagan envío.
  freeShippingThreshold: 8000,
  // Tarifa plana de envío congelado (caja térmica + transportadora) cuando
  // el pedido no alcanza el envío gratis.
  shippingFee: 1280,
  // TODO(pago): pega aquí tus Stripe Payment Links (panel de Stripe >
  // Products > "+ Create payment link", uno por producto, con cantidad
  // ajustable activada). Mientras el valor esté vacío, ese producto no
  // muestra el botón "Pagar con tarjeta ahora" y el pedido sigue el flujo
  // normal de siempre (caja + solicitud de envío por correo).
  stripePaymentLinks: {
    'arepa-tela': '',
    'arepa-queso-doble-crema': '',
  },
};

const ENVIOS_CATALOGO_COMPLETO = [
  {
    id: 'arepa-tela',
    // Sin foto de producto todavía (ver nota en envios.js): se muestra con
    // la ilustración real del oso pintando, sobre fondo color lienzo —
    // referencia directa a la historia de "Arepa Tela" de abajo.
    img: '../img/oso/oso-pintando.png',
    canvasCard: true,
    badge: null,
    porciones: 6,
    peso: '720g',
    prepMinutos: 10,
    precio: 2200,
    nombre: L('Arepa Tela', 'Arepa Tela', 'アレパ・テラ', 'Arepa Tela'),
    desc: L(
      '6 arepas de maíz trillado, sin relleno — el lienzo en blanco de la cocina colombiana. Solo maíz, agua y sal.',
      '6 plain trillado-corn arepas — the blank canvas of Colombian cooking. Just corn, water and salt.',
      'トリジャード製法のとうもろこし粉で作ったプレーンアレパ6個。コロンビア料理の「白いキャンバス」。とうもろこし・水・塩のみ。',
      '6 arepas de milho trillado, sem recheio — a tela em branco da culinária colombiana. Só milho, água e sal.'
    ),
    recalentado: L(
      'Sartén sin aceite a fuego medio, 4-5 min por lado, hasta que dore. También sirve el horno a 200°C por 10 min.',
      'Dry pan over medium heat, 4-5 min per side, until golden. Oven at 200°C for 10 min also works.',
      '油をひかずにフライパンで中火、片面4〜5分ずつ焼き色がつくまで。オーブン200℃10分でも可。',
      'Frigideira sem óleo em fogo médio, 4-5 min de cada lado, até dourar. Forno a 200°C por 10 min também funciona.'
    ),
    recalentadoMicro: L(
      'Quita el empaque y envuelve la arepa en papel de cocina húmedo. Microondas a 600 W: 1 min 30 s, dándole la vuelta a la mitad. Si la quieres dorada, pásala 1 min por la sartén.',
      'Remove the packaging and wrap the arepa in a damp paper towel. Microwave at 600 W for 1 min 30 s, flipping halfway. For a golden crust, finish 1 min in a pan.',
      '袋から出し、湿らせたキッチンペーパーで包みます。電子レンジ600Wで1分30秒、途中で裏返します。焼き色をつけたい場合は、仕上げにフライパンで1分。',
      'Retire a embalagem e envolva a arepa em papel toalha úmido. Micro-ondas a 600 W por 1 min 30 s, virando na metade. Para dourar, termine 1 min na frigideira.'
    ),
    idealPara: L(
      'Tu lienzo: huevo, mantequilla, aguacate, lo que se te ocurra',
      'Your canvas: egg, butter, avocado, whatever you like',
      'あなたのキャンバスに：卵、バター、アボカドなど自由に',
      'Sua tela: ovo, manteiga, abacate, o que você quiser'
    ),
  },
  {
    id: 'arepa-queso-doble-crema',
    // Foto real del plato (Arepa Cheese del menú del local) — la más
    // cercana que tenemos a "queso doble crema"; si consigues una foto del
    // producto ya empacado al vacío, reemplázala aquí.
    img: '../img/platos/arepa-cheese.jpg',
    canvasCard: false,
    badge: 'bestseller',
    porciones: 6,
    peso: '900g',
    prepMinutos: 10,
    precio: 2800,
    nombre: L(
      'Arepa con Queso Doble Crema',
      'Arepa with Doble Crema Cheese',
      'ダブルクレマチーズのアレパ',
      'Arepa com Queijo Doble Crema'
    ),
    desc: L(
      '6 arepas rellenas del queso colombiano que más se estira — doble crema, derretido hasta el último bocado.',
      '6 arepas filled with the stretchiest Colombian cheese — doble crema, melted into every bite.',
      'コロンビアを代表する伸びるチーズ「ドブレクレマ」をたっぷり包んだアレパ6個。',
      '6 arepas recheadas com o queijo colombiano que mais estica — doble crema, derretido até a última mordida.'
    ),
    recalentado: L(
      'Sartén con un poco de mantequilla a fuego medio, 6-8 min por lado, hasta que el queso se derrita por dentro.',
      'Pan with a little butter over medium heat, 6-8 min per side, until the cheese melts inside.',
      'バターを少量ひいたフライパンで中火、片面6〜8分、中のチーズが溶けるまで。',
      'Frigideira com um pouco de manteiga em fogo médio, 6-8 min de cada lado, até o queijo derreter por dentro.'
    ),
    recalentadoMicro: L(
      'Quita el empaque y envuelve la arepa en papel de cocina húmedo. Microondas a 600 W: 2 min, dándole la vuelta a la mitad, y déjala reposar 1 min para que el queso se derrita parejo.',
      'Remove the packaging and wrap the arepa in a damp paper towel. Microwave at 600 W for 2 min, flipping halfway, then rest 1 min so the cheese melts evenly.',
      '袋から出し、湿らせたキッチンペーパーで包みます。電子レンジ600Wで2分、途中で裏返し、1分置いてチーズを均一にとろけさせます。',
      'Retire a embalagem e envolva a arepa em papel toalha úmido. Micro-ondas a 600 W por 2 min, virando na metade, e deixe descansar 1 min para o queijo derreter por igual.'
    ),
    idealPara: L(
      'El antojo de queso que se estira hasta el techo',
      'The cheese-pull craving',
      '伸びるチーズが食べたい時に',
      'Aquela vontade de queijo que estica até o teto'
    ),
  },
  {
    id: 'patacon-pernil',
    // OCULTO hasta confirmar precio, peso, porciones y foto reales: cambia a
    // true (o borra la línea) para mostrarlo en /envios y en /arepas.
    activo: false,
    // Inspirado en el patacón de cerdo con aguacate y plátano maduro.
    // Sin foto propia todavía: se muestra con la ilustración del oso
    // cocinando. TODO: reemplazar por una foto real del producto.
    img: '../img/oso/oso-cocinando.png',
    canvasCard: true,
    badge: 'new',
    porciones: 2,
    peso: '650g',
    prepMinutos: 10,
    // PROVISIONAL: confirma precio, peso y porciones reales antes de vender.
    precio: 3200,
    nombre: L('Patacón de Pernil', 'Pulled Pork Patacón', 'ペルニル・パタコン', 'Patacón de Pernil'),
    desc: L(
      '2 patacones crujientes (plátano verde aplastado y frito) con pernil de cerdo desmechado, jugoso y sazonado, y tajadas de plátano maduro. Complétalo con aguacate fresco al servir.',
      '2 crispy patacones (smashed, fried green plantain) with juicy, seasoned pulled pork and sweet ripe-plantain slices. Finish it with fresh avocado when serving.',
      'カリッと揚げたパタコン（青いプラタノをつぶして揚げたもの）2枚に、ジューシーに味付けした豚のほぐし肉と、甘く熟したプラタノのスライス。食べる直前に新鮮なアボカドを添えて。',
      '2 patacones crocantes (banana-da-terra verde amassada e frita) com pernil de porco desfiado, suculento e temperado, e fatias de banana madura. Finalize com abacate fresco na hora de servir.'
    ),
    recalentado: L(
      'Descongela el pernil en la nevera la noche anterior. Caliéntalo en sartén tapada con 2 cucharadas de agua, fuego medio-bajo, 6-8 min, hasta que esté bien caliente. Tuesta los patacones sin aceite 2-3 min por lado (o en el horno a 200°C, 8 min) y arma.',
      'Thaw the pork in the fridge the night before. Heat it in a covered pan with 2 tbsp of water over medium-low heat for 6-8 min, until piping hot. Toast the patacones with no oil, 2-3 min per side (or in the oven at 200°C for 8 min), then assemble.',
      '前日の夜に冷蔵庫で豚肉を解凍します。水大さじ2を加えたフライパンにふたをして中弱火で6〜8分、中までしっかり温めます。パタコンは油をひかずに片面2〜3分（またはオーブン200℃で8分）焼いて盛りつけます。',
      'Descongele o pernil na geladeira na noite anterior. Aqueça em frigideira tampada com 2 colheres de água, fogo médio-baixo, 6-8 min, até ficar bem quente. Toste os patacones sem óleo, 2-3 min de cada lado (ou no forno a 200°C por 8 min) e monte.'
    ),
    recalentadoMicro: L(
      'Descongela el pernil en la nevera la noche anterior. Ponlo en un recipiente tapado y caliéntalo 2 min a 600 W, remueve y 1 min más, hasta que esté bien caliente. Los patacones, 40-60 s (quedan más blandos; para que queden crujientes usa horno o sartén).',
      'Thaw the pork in the fridge the night before. Put it in a covered dish and microwave at 600 W for 2 min, stir, then 1 more min, until piping hot. Patacones: 40-60 s (they come out softer; use the oven or a pan to keep them crispy).',
      '前日の夜に冷蔵庫で豚肉を解凍します。ふたをした容器に入れ、電子レンジ600Wで2分、かき混ぜてさらに1分、中までしっかり温めます。パタコンは40〜60秒（やわらかく仕上がります。カリッとさせたい場合はオーブンかフライパンで）。',
      'Descongele o pernil na geladeira na noite anterior. Coloque em um recipiente tampado e aqueça 2 min a 600 W, mexa e mais 1 min, até ficar bem quente. Patacones: 40-60 s (ficam mais macios; para crocantes use forno ou frigideira).'
    ),
    idealPara: L(
      'Para cuando quieres un plato fuerte, sin cocinar desde cero',
      'When you want a hearty main without cooking from scratch',
      'ゼロから作らずに、しっかりしたメインが食べたい時に',
      'Para quando você quer um prato principal sem cozinhar do zero'
    ),
  },
];

const ENVIOS_PRODUCTS = ENVIOS_CATALOGO_COMPLETO.filter((p) => p.activo !== false);

const ENVIOS_INDEX = ENVIOS_PRODUCTS.reduce((idx, p) => {
  idx[p.id] = p;
  return idx;
}, {});

// Igual que mi() en js/menu-data.js: toma el texto en el idioma activo.
function ei(field) {
  if (!field) return '';
  const lang = (typeof I18n !== 'undefined' && I18n.lang) || 'es';
  return field[lang] || '';
}

// Prefecturas en japonés: en un envío dentro de Japón la transportadora
// necesita la dirección en japonés sin importar el idioma de la interfaz,
// igual que en cualquier tienda japonesa que atiende clientes extranjeros.
const JP_PREFECTURES = [
  '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
  '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
  '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県',
  '静岡県', '愛知県', '三重県', '滋賀県', '京都府', '大阪府', '兵庫県',
  '奈良県', '和歌山県', '鳥取県', '島根県', '岡山県', '広島県', '山口県',
  '徳島県', '香川県', '愛媛県', '高知県', '福岡県', '佐賀県', '長崎県',
  '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県',
];
