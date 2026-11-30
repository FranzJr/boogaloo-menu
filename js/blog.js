/* Página "Blog": reportajes narrativos que conectan Colombia y Japón,
   cerrando siempre con una invitación a visitar Boogaloo. A diferencia de
   otros textos del sitio, las historias sí se traducen a los 4 idiomas
   (STORY1/STORY2), porque el objetivo es que cada entrada atraiga clientes
   -- y la mayoría de quienes visitan Boogaloo leen japonés o inglés, no
   español. Progressive enhancement: si JS no corre, el contenido queda
   visible desde el inicio (ver css: body.js-ready). */

document.body.classList.add('js-ready');

function setupReveal() {
  const revealTargets = document.querySelectorAll('[data-reveal]:not([data-reveal-bound])');
  revealTargets.forEach((el) => el.setAttribute('data-reveal-bound', '1'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('ab-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('ab-visible'));
  }
}

// ---------------- Historias (reportaje) ----------------

const STORY1_PARRAFOS = {
  es: [
    'En las veredas del norte del Tolima -- Líbano, Casabianca, Herveo, donde la cordillera empieza a enfriarse camino al Nevado del Ruiz -- hay una frase que se repite de generación en generación: "esa Toyota no se vende, se hereda". No es una exageración de vendedor. Es, casi literalmente, lo que pasó durante décadas: una misma camioneta, comprada por un abuelo en los años setenta u ochenta, todavía subiendo la misma trocha cuarenta años después, ahora manejada por el nieto.',
    'El campo cafetero colombiano ya tenía su propio ícono motorizado desde antes: el jeep Willys, que llegó después de la Segunda Guerra Mundial y todavía hoy desfila, cargado hasta el absurdo, en las fiestas de los pueblos del Eje Cafetero. Pero en las zonas más altas y más duras -- las trochas de Tolima, Huila, Cauca, donde ni el Willys aguantaba el barro de todo el año -- fue otra marca la que terminó ganándose la confianza de la gente: Toyota. Primero los Land Cruiser rectos, de motor diésel, sin ninguna comodidad; después las camionetas de estacas. Ninguna llegó anunciada por una campaña publicitaria. Llegaron una por una, compradas de segunda o de tercera mano, y se quedaron por una sola razón: no se dañaban, o si se dañaban, cualquier mecánico de pueblo -- sin taller, sin diagnóstico computarizado, muchas veces sin más herramienta que un juego de llaves y paciencia -- las volvía a poner a andar.',
    'Para mucha gente del campo tolimense de esa época, Japón no era un país que apareciera mucho en la conversación. No había televisión en todas las veredas, ni maestros que enseñaran demasiado sobre el otro lado del mundo. Lo japonés que sí se conocía, lo que de verdad se tocaba y se manejaba todos los días, era esa camioneta que aguantaba lo que fuera. Antes de saber dónde quedaba Japón en el mapa, ya se sabía que lo que salía de allá duraba. Esa reputación no la construyó ninguna oficina de mercadeo: la construyeron kilómetros de trocha, ríos que había que cruzar sin puente, y una camioneta que seguía prendiendo cada madrugada.',
    'Esa misma camioneta hacía de todo. Bajaba el café pergamino de la finca hasta el pueblo, en la época de cosecha, con costales apilados hasta donde alcanzara la baranda. Subía mercado, subía gente que no tenía cómo pagar un taxi rural, subía material de construcción. Cuando alguien se enfermaba de gravedad y el puesto de salud del pueblo no bastaba, era la Toyota la que hacía de ambulancia en carretera destapada, así fuera de noche, así estuviera lloviendo. En época de elecciones, era la Toyota la que subía las urnas hasta la escuela veredal. No existía un servicio para cada una de esas necesidades por separado: existía una sola camioneta, y la comunidad entera dependía de que esa camioneta arrancara.',
    'Esa lógica -- algo hecho para durar, que llega hasta donde nadie más llega, y que termina cargando mucho más que su función original -- es la misma que hoy trae el café colombiano hasta una mesa en Nagoya. El grano que se sirve en Boogaloo bajó, en algún momento de su historia, por una trocha parecida a esas, en una camioneta parecida a esas. Si quiere probar ese café -- y entender, en una sola taza, la distancia real que hay entre una vereda del Tolima y una calle de Nagoya -- lo esperamos en Boogaloo.',
  ],
  en: [
    'In the mountain hamlets of northern Tolima -- Líbano, Casabianca, Herveo, where the Andes start to cool off on the way up to the Nevado del Ruiz volcano -- one phrase gets repeated from one generation to the next: "that Toyota isn\'t sold, it\'s inherited." It\'s not a sales pitch. For decades, it was almost literally true: the same pickup, bought by a grandfather sometime in the 1970s or \'80s, still climbing the same dirt road forty years later, now driven by his grandson.',
    "Colombia's coffee country already had its own motorized icon before that: the Willys jeep, which arrived after World War II and still parades today, absurdly overloaded, through the festivals of the Coffee Axis towns. But in the higher, harder terrain -- the dirt roads of Tolima, Huila, Cauca, where not even a Willys could handle the year-round mud -- a different brand ended up earning people's trust: Toyota. First the straight-six diesel Land Cruisers, with zero comfort features; later the flatbed pickups. None of them arrived with an ad campaign. They came one at a time, bought second- or third-hand, and stayed for one simple reason: they didn't break down -- and when they did, any small-town mechanic, with no workshop, no computer diagnostics, often nothing but a wrench set and patience, could get them running again.",
    "For a lot of people in rural Tolima back then, Japan wasn't a country that came up much in conversation. Not every hamlet had television, and not every teacher spent much time on the other side of the world. The one piece of \"Japanese\" that people actually knew, that they touched and drove every single day, was that truck that held up no matter what. Long before anyone knew where Japan was on a map, everyone already knew that whatever came from there lasted. No marketing department built that reputation. Miles of dirt road built it, rivers that had to be forded with no bridge in sight, and a truck that kept starting every single morning.",
    "That same truck did everything. It carried the parchment coffee down from the farm to town at harvest time, sacks stacked as high as the rail would allow. It carried groceries up, carried people who had no way to pay for rural transport, carried construction material. When someone fell seriously ill and the town's health post wasn't enough, it was the Toyota that served as the ambulance on an unpaved road, rain or shine, day or night. On election day, it was the Toyota that carried the ballot boxes up to the rural schoolhouse. There was no separate service for each of those needs -- there was one truck, and the whole community depended on it starting.",
    "That same logic -- something built to last, that reaches places nothing else does, and ends up carrying far more than its original job -- is what brings Colombian coffee to a table in Nagoya today. The beans served at Boogaloo once came down, at some point in their journey, on a dirt road much like those, in a truck much like those. If you want to taste that coffee -- and understand, in a single cup, the real distance between a hamlet in Tolima and a street in Nagoya -- we're waiting for you at Boogaloo.",
  ],
  ja: [
    'トリマ県北部の集落 ―― リバノ、カサビアンカ、エルベオ。ネバド・デル・ルイス火山へと向かうにつれてアンデスの空気が冷たくなっていくこの一帯には、世代を超えて繰り返される言葉がある。「あのトヨタは売るものじゃない、譲るものだ」。これは営業文句ではない。実際、何十年もの間、ほぼ文字通りそうだった。1970年代か80年代に祖父が買った同じピックアップトラックが、40年後も同じ未舗装路を登り続け、今は孫が運転している。',
    'コロンビアのコーヒー産地には、それ以前から独自の象徴的な乗り物があった ―― 第二次世界大戦後にやってきたウィリス・ジープだ。今でもコーヒー地帯（エヘ・カフェテロ）の祭りでは、荷物を山ほど積んで派手に練り歩く姿が見られる。しかし、より標高が高く過酷な地形 ―― ウィリスでさえ一年中のぬかるみに耐えられなかったトリマ、ウイラ、カウカの未舗装路 ―― では、別のブランドが人々の信頼を勝ち取っていった。トヨタだ。最初は快適装備など一切ない直列6気筒ディーゼルのランドクルーザー、後には荷台付きのピックアップ。どれも広告キャンペーンとともにやって来たわけではない。中古で、あるいは三代目の持ち主として一台ずつやって来て、そして居座った。理由はただ一つ ―― 壊れなかったから。壊れても、整備工場も、コンピューター診断も持たない村の整備士が、レンチ一式と根気だけでまた走らせてしまうからだ。',
    '当時のトリマ県の農村に住む多くの人にとって、日本は会話にあまり出てこない国だった。テレビがある集落ばかりではなかったし、地球の反対側について詳しく教える教師もそう多くはなかった。人々が本当に知っていた「日本のもの」、毎日実際に触れて運転していたものといえば、何があっても壊れないあのトラックだった。日本が地図のどこにあるかを知るよりずっと前に、あそこから来るものは長持ちする、ということはすでに知られていた。その評判を作ったのは、どこかのマーケティング部門ではない。何キロも続く未舗装路と、橋のない川を渡らなければならない現実と、毎朝欠かさずエンジンがかかるトラック、それが作ったのだ。',
    'そのトラックは何でもこなした。収穫期には、荷台の柵いっぱいまで積み上げた麻袋とともに、農園から町までパーチメントコーヒーを運び下ろした。食料品を運び上げ、地方の交通手段を払う余裕のない人々を乗せ、建材を運んだ。誰かが重い病気になり、村の診療所だけでは足りないとき、未舗装路を走る救急車の代わりを務めたのもトヨタだった。雨の日も、夜中でも関係なかった。選挙の日には、投票箱を集落の学校まで運び上げたのもトヨタだった。それぞれの用途に別々のサービスがあったわけではない。あったのは一台のトラックであり、地域社会全体が、そのトラックのエンジンがかかることに頼っていた。',
    'それが今日、コロンビア産のコーヒーが名古屋のテーブルに届くまでの道のりと同じ論理だ ―― 何かが長持ちするように作られていて、他の何も届かない場所まで届き、最終的には本来の役割よりずっと多くのものを運ぶことになる。Boogalooで出しているコーヒー豆も、その旅のどこかで、ああした未舗装路を、ああしたトラックに乗って下りてきた。その一杯を味わいながら、トリマの集落と名古屋の通りの間にある本当の距離を感じてみたい方は、ぜひBoogalooへ。',
  ],
  pt: [
    'Nas veredas do norte do Tolima -- Líbano, Casabianca, Herveo, onde a cordilheira começa a esfriar a caminho do vulcão Nevado del Ruiz -- há uma frase que se repete de geração em geração: "essa Toyota não se vende, se herda". Não é exagero de vendedor. Durante décadas, foi quase literalmente isso que aconteceu: a mesma caminhonete, comprada por um avô nos anos setenta ou oitenta, ainda subindo a mesma estrada de terra quarenta anos depois, agora dirigida pelo neto.',
    'O campo cafeeiro colombiano já tinha seu próprio ícone motorizado antes disso: o jipe Willys, que chegou depois da Segunda Guerra Mundial e ainda hoje desfila, carregado de forma exagerada, nas festas das cidades do Eixo Cafeeiro. Mas nas regiões mais altas e mais difíceis -- as estradas de terra do Tolima, Huila, Cauca, onde nem o Willys aguentava a lama do ano inteiro -- foi outra marca que acabou conquistando a confiança das pessoas: a Toyota. Primeiro os Land Cruiser retos, de motor a diesel, sem nenhum conforto; depois as caminhonetes de caçamba com estrado. Nenhuma delas chegou anunciada por uma campanha publicitária. Chegaram uma a uma, compradas de segunda ou terceira mão, e ficaram por um único motivo: não quebravam -- e quando quebravam, qualquer mecânico de cidade pequena, sem oficina, sem diagnóstico computadorizado, muitas vezes sem mais ferramenta que um jogo de chaves e paciência, conseguia colocá-las para funcionar de novo.',
    'Para muita gente do campo tolimense daquela época, o Japão não era um país que aparecesse muito na conversa. Nem toda vereda tinha televisão, nem todo professor ensinava muito sobre o outro lado do mundo. O que se conhecia de "japonês", o que de fato se tocava e se dirigia todos os dias, era aquela caminhonete que aguentava qualquer coisa. Muito antes de saber onde ficava o Japão no mapa, já se sabia que o que vinha de lá durava. Essa reputação não foi construída por nenhum departamento de marketing: foi construída por quilômetros de estrada de terra, rios que precisavam ser atravessados sem ponte, e uma caminhonete que continuava ligando todas as manhãs.',
    'Essa mesma caminhonete fazia de tudo. Descia o café em pergaminho da fazenda até a cidade, na época da colheita, com sacos empilhados até onde a grade aguentasse. Subia mantimentos, subia gente que não tinha como pagar um transporte rural, subia material de construção. Quando alguém ficava gravemente doente e o posto de saúde da cidade não bastava, era a Toyota que fazia o papel de ambulância na estrada de terra, fosse de noite, fosse chovendo. Em dia de eleição, era a Toyota que levava as urnas até a escola rural. Não existia um serviço separado para cada uma dessas necessidades: existia uma única caminhonete, e a comunidade inteira dependia dela pegar no tranco.',
    'Essa mesma lógica -- algo feito para durar, que chega onde mais nada chega, e que acaba carregando muito mais do que sua função original -- é a mesma que hoje traz o café colombiano até uma mesa em Nagoya. O grão servido no Boogaloo desceu, em algum momento de sua história, por uma estrada parecida com essas, numa caminhonete parecida com essas. Se quiser experimentar esse café -- e entender, numa única xícara, a distância real entre uma vereda do Tolima e uma rua de Nagoya -- esperamos por você no Boogaloo.',
  ],
};

const STORY2_PARRAFOS = {
  es: [
    'Mucho antes de que existiera Colombia como país, los muiscas de los actuales Cundinamarca y Boyacá ya jugaban un juego llamado turmequé: lanzar un disco -- al principio de oro -- hacia un objetivo, en una competencia que combinaba puntería, fuerza y ceremonia. Los españoles lo vieron, lo prohibieron varias veces por las apuestas que generaba, y aun así sobrevivió, cambiando el oro por metal y agregando pólvora al blanco. Hoy se llama tejo, es deporte nacional de Colombia por ley desde el año 2000, y se sigue jugando exactamente donde se jugaba entonces: en canchas de tierra al aire libre, entre cerveza tibia y una mecha que explota cada vez que alguien acierta.',
    'El parqués que reúne familias enteras los fines de semana en el interior andino tiene una historia igual de larga, aunque llegó por otro lado: desciende del pachisi de la India, cruzó a España convertido en parchís, y de ahí a Colombia, donde se volvió juego de sala, de sobremesa, de generaciones sentadas alrededor de un mismo tablero. En la costa Caribe, mientras tanto, el dominó -- de raíces mucho más antiguas y discutidas, entre China, Italia y el mundo árabe -- encontró un lugar particular en las esquinas y los andenes, donde se juega golpeando las fichas contra la mesa con una fuerza que no busca ganar más rápido, sino hacerse escuchar.',
    'Ninguno de estos juegos sobrevivió siglos por casualidad. En un país donde durante décadas la carretera no llegaba a todas partes, donde las noticias tardaban en subir hasta la vereda y bajar hasta el pueblo, el juego de mesa cumplía una función que iba más allá del entretenimiento: era el espacio donde se resolvían deudas, se armaban negocios, se concretaban matrimonios, se discutía política sin que la discusión se volviera pelea -- porque las reglas del juego, a diferencia de las reglas de la vida, todo el mundo las respetaba por igual. La mesa de dominó de la tienda del pueblo cumplía, muchas veces, la misma función que hoy cumple una alcaldía o una junta comunal: ahí se sabía todo, y ahí se resolvía todo.',
    'Japón tiene su propia historia larga con los juegos de mesa como espacio social -- el go y el shogi ya se jugaban en templos y casas de té hace más de mil años, con la misma lógica de fondo: un tablero como excusa legítima para quedarse sentado frente a otra persona el tiempo suficiente para de verdad conocerla. Dos países, en extremos opuestos del mundo, llegaron por caminos completamente distintos a la misma conclusión: que un juego bien jugado no se mide en quién gana, sino en cuánto rato logra que la gente se quede.',
    'Por eso en Boogaloo hay una caja de dominó cerca de las mesas, junto al menú y las servilletas, con la misma naturalidad con la que estaría en la tienda de cualquier pueblo colombiano. La próxima vez que venga, no pida la cuenta apenas termine el plato. Pida el dominó, o pregunte si hay parqués guardado en algún cajón. Lo que pase después con esa mesa -- risas, plata cruzada en broma, una revancha que se promete para la próxima semana -- es exactamente la razón por la que estos juegos llevan siglos vivos.',
  ],
  en: [
    "Long before Colombia existed as a country, the Muisca people of what is now Cundinamarca and Boyacá already played a game called turmequé: throwing a disc -- gold, originally -- at a target, in a contest that combined aim, strength, and ceremony. The Spanish saw it, banned it more than once over the gambling it generated, and it survived anyway, swapping gold for metal and adding gunpowder to the target. Today it's called tejo, it's been Colombia's official national sport by law since 2000, and it's still played exactly where it always was: on open-air dirt courts, over warm beer, with a paper charge that goes off every time someone hits the mark.",
    "The parqués board that gathers whole families together on weekends in the Andean interior has just as long a history, though it arrived from the opposite direction: it descends from India's pachisi, crossed into Spain as parchís, and from there into Colombia, where it became a living-room game, a sit-around-the-table-after-dinner game, generations gathered around the same board. On the Caribbean coast, meanwhile, dominoes -- with much older and more disputed roots, somewhere between China, Italy, and the Arab world -- found a particular home on street corners and sidewalks, played by slamming the tiles down with a force that isn't about winning faster, but about being heard.",
    "None of these games survived for centuries by accident. In a country where, for decades, the road didn't reach everywhere, where news took its time climbing up to the hamlet and back down to the village, the board game served a purpose that went well beyond entertainment: it was where debts got settled, deals got made, marriages got arranged, politics got argued without the argument turning into a fight -- because the rules of the game, unlike the rules of life, applied equally to everyone. The dominoes table at the corner store often did the same job a town hall or a community board does today: everything was known there, and everything got worked out there.",
    "Japan has its own long history of board games as social space -- go and shogi were already being played in temples and teahouses over a thousand years ago, built on the same underlying logic: a board as a legitimate excuse to sit across from another person long enough to actually get to know them. Two countries, on opposite ends of the world, arrived by completely different roads at the same conclusion: that a game well played isn't measured by who wins, but by how long it manages to keep people at the table.",
    "That's why there's a box of dominoes at Boogaloo, kept near the tables, right alongside the menus and the napkins, as naturally as it would sit in any corner store in Colombia. Next time you visit, don't ask for the check the moment you finish your plate. Ask for the dominoes, or ask if there's a parqués board tucked in a drawer somewhere. Whatever happens next at that table -- laughter, small bets made as a joke, a rematch promised for next week -- is exactly why these games have stayed alive for centuries.",
  ],
  ja: [
    'コロンビアという国が存在するよりずっと前、現在のクンディナマルカ県とボヤカ県にあたる地域に暮らしていたムイスカ族は、すでに「トゥルメケ」と呼ばれる遊びに興じていた。的をめがけて円盤 ―― もともとは金製だった ―― を投げるこの競技には、正確さと力、そして儀式的な意味合いが込められていた。スペイン人はこれを目にし、賭博を助長するとして何度も禁止したが、それでも生き残った。金は金属に変わり、的には火薬が加えられた。今日ではテホと呼ばれ、2000年の法律によってコロンビアの公式国技に定められている。今も昔と全く同じ場所 ―― 屋外の土のコートで、ぬるいビールを片手に、命中するたびに火薬が弾ける音とともに ―― プレーされ続けている。',
    'アンデス山間部で週末になると家族全員を集めるボードゲーム「パルケス」にも、同じくらい長い歴史がある。ただしその道のりは正反対だ ―― インドの「パチシ」に始まり、スペインに渡って「パルチス」となり、そこからコロンビアへと伝わって、居間の遊び、食後のひととき、何世代もの家族が同じ盤を囲む遊びになった。一方カリブ海沿岸では、中国、イタリア、アラブ世界のあいだで起源が諸説あるドミノが、街角や歩道に独自の居場所を見つけた。駒をテーブルに叩きつける、その強さは早く勝つためではなく、自分の存在を聞かせるためのものだ。',
    'これらの遊びが何世紀も生き延びたのは偶然ではない。何十年もの間、道路がすべての場所まで届かず、ニュースが集落まで上り、村まで下りてくるのに時間がかかっていたこの国では、ボードゲームは娯楽をはるかに超えた役割を果たしていた。そこで借金が清算され、商談がまとまり、結婚が決まり、政治が議論されても喧嘩にはならなかった ―― なぜなら、人生のルールとは違い、ゲームのルールだけは誰もが等しく守ったからだ。村の商店にあるドミノ台は、今でいう役場や地域評議会と同じ役割を、しばしば果たしていた。そこですべてが知られ、そこですべてが解決された。',
    '日本にも、社会的な空間としてのボードゲームの長い歴史がある。囲碁と将棋は、千年以上前からすでに寺院や茶屋で打たれていた。根底にある論理は同じだ ―― 盤を挟むことは、誰かと向き合って、本当にその人を知るのに十分な時間そこに座っているための、正当な口実になる。地球の正反対に位置する二つの国が、まったく異なる道を通りながら、同じ結論にたどり着いた。よく打たれたゲームとは、誰が勝ったかで測るものではなく、どれだけ長く人をその場に留まらせたかで測るものだ、という結論に。',
    'だからこそBoogalooには、メニューやナプキンのすぐそばに、ドミノの箱が置いてある。コロンビアのどんな街角の商店にもあるのと同じくらい自然に。次にBoogalooに来たときは、料理を食べ終えてすぐにお会計を頼まないでほしい。ドミノを頼むか、どこかの引き出しにパルケスがしまわれていないか聞いてみてほしい。そのあとそのテーブルで起きること ―― 笑い声、冗談交じりの小さな賭け、来週への再戦の約束 ―― それこそが、これらの遊びが何世紀も生き続けてきた理由そのものだ。',
  ],
  pt: [
    'Muito antes de a Colômbia existir como país, os muíscas do que hoje é Cundinamarca e Boyacá já jogavam um jogo chamado turmequé: arremessar um disco -- de ouro, originalmente -- contra um alvo, numa disputa que combinava pontaria, força e cerimônia. Os espanhóis viram aquilo, proibiram várias vezes por causa das apostas que gerava, e mesmo assim o jogo sobreviveu, trocando o ouro por metal e acrescentando pólvora ao alvo. Hoje se chama tejo, é esporte nacional oficial da Colômbia por lei desde 2000, e continua sendo jogado exatamente onde sempre foi: em quadras de terra ao ar livre, com cerveja morna, e uma pólvora que estoura toda vez que alguém acerta.',
    'O parqués que reúne famílias inteiras nos fins de semana no interior andino tem uma história igualmente longa, embora tenha chegado por outro caminho: descende do pachisi indiano, atravessou para a Espanha como parchís, e de lá para a Colômbia, onde virou jogo de sala, de sobremesa, de gerações sentadas ao redor do mesmo tabuleiro. No litoral caribenho, enquanto isso, o dominó -- de raízes bem mais antigas e discutidas, entre a China, a Itália e o mundo árabe -- encontrou um lugar particular nas esquinas e calçadas, jogado batendo as peças na mesa com uma força que não busca ganhar mais rápido, mas sim se fazer ouvir.',
    'Nenhum desses jogos sobreviveu séculos por acaso. Num país onde, durante décadas, a estrada não chegava a todo lugar, onde as notícias demoravam para subir até a vereda e descer até a cidade, o jogo de tabuleiro cumpria uma função que ia muito além do entretenimento: era onde dívidas se resolviam, negócios se fechavam, casamentos se combinavam, política se discutia sem que a discussão virasse briga -- porque as regras do jogo, ao contrário das regras da vida, todo mundo respeitava igualmente. A mesa de dominó da vendinha do bairro cumpria, muitas vezes, a mesma função que hoje cumpre uma prefeitura ou uma junta comunitária: ali se sabia de tudo, e ali se resolvia tudo.',
    'O Japão tem sua própria história longa de jogos de tabuleiro como espaço social -- go e shogi já eram jogados em templos e casas de chá há mais de mil anos, sobre a mesma lógica de fundo: um tabuleiro como desculpa legítima para ficar sentado diante de outra pessoa tempo suficiente para realmente conhecê-la. Dois países, em extremos opostos do mundo, chegaram por caminhos completamente diferentes à mesma conclusão: que um jogo bem jogado não se mede por quem ganha, mas por quanto tempo consegue manter as pessoas à mesa.',
    'Por isso há uma caixa de dominó no Boogaloo, guardada perto das mesas, junto com os cardápios e os guardanapos, com a mesma naturalidade que teria em qualquer vendinha de bairro na Colômbia. Na próxima vez que vier, não peça a conta assim que terminar o prato. Peça o dominó, ou pergunte se há um parqués guardado em alguma gaveta. O que acontecer depois naquela mesa -- risadas, apostas de brincadeira, uma revanche prometida para a semana seguinte -- é exatamente o motivo pelo qual esses jogos continuam vivos há séculos.',
  ],
};

const STORY3_PARRAFOS = {
  es: [
    'En los pueblos paneleros de Santander y Boyacá, la molienda todavía empieza antes de que salga el sol. El trapiche machaca la caña, el jugo verde se cuela, y durante horas alguien tiene que quedarse removiendo la miel en las pailas de cobre para que no se pegue ni se queme, mientras el vapor dulce se mete por toda la casa y por toda la ropa de quien está removiendo. Al final del día, esa miel se vierte en moldes de madera y se deja enfriar hasta volverse un bloque sólido, oscuro, con la forma exacta del molde que la recibió: panela.',
    'Colombia es uno de los mayores consumidores de panela per cápita del mundo, y en no pocas veredas sigue siendo, después del café, el segundo motivo por el que existe un pueblo. La panela no es azúcar a medio hacer: es una decisión deliberada de no refinarla, de dejarle todos los minerales y la melaza que el proceso industrial normalmente separa. Se disuelve en agua caliente para el resfriado, se usa para curar carnes, se le da a los trabajadores del campo como fuente rápida de energía, y hasta hoy sigue produciéndose casi exactamente como se producía hace dos siglos: fuego directo, pailas de cobre, y alguien que no se despega de la miel mientras hierve.',
    'A más de 13.000 kilómetros de distancia, en las islas de Okinawa, existe un azúcar que sigue el mismo principio exacto: el kokuto. Hecho de la misma manera -- caña molida, jugo hervido en pailas grandes, sin refinar, vertido en moldes y dejado enfriar hasta endurecer en bloques oscuros -- el kokuto sobrevive como una especie de excepción dentro de un país que, como el resto del mundo industrializado, migró casi por completo al azúcar blanco refinado. En Okinawa se usa en el awamori (licor local) y en dulces tradicionales, y se vende todavía en los mismos bloques irregulares con los que salió de la paila, exactamente como la panela.',
    'Ni Colombia ni Okinawa se pusieron de acuerdo para seguir haciendo las cosas de la manera más lenta. Lo que tienen en común es algo más simple: en ambos lugares, alguien decidió que un azúcar con sabor a la tierra de donde salió valía más que uno más blanco, más fino, más fácil de producir en masa. Esa terquedad -- llamémosla así -- es la misma que mantiene viva una receta de generación en generación cuando ya existe una versión más rápida y más barata.',
    'En Boogaloo esa panela no es solo un ingrediente de fondo: es la base de la Lemonela, agua de panela con limón, la misma bebida que se toma en cualquier tienda de pueblo colombiano un día de calor. La próxima vez que la pida, sabrá que ese color oscuro y ese sabor que no es azúcar normal vienen de una decisión que se sigue tomando, todos los días, en un trapiche en algún pueblo de Colombia -- y que, del otro lado del mundo, alguien en Okinawa está tomando exactamente la misma decisión.',
  ],
  en: [
    "In the panela-producing towns of Santander and Boyacá, Colombia, the cane pressing starts before sunrise. The trapiche crushes the cane, the green juice gets filtered, and for hours someone has to keep stirring the syrup in copper pans so it doesn't stick or burn, while sweet steam fills the whole house and everyone's clothes. By the end of the day, that syrup gets poured into wooden molds and left to cool into a solid, dark block shaped exactly like the mold that held it: panela.",
    "Colombia is one of the world's highest per-capita consumers of panela, and in more than a few hamlets it's still, after coffee, the second reason a town exists at all. Panela isn't sugar that never finished being made -- it's a deliberate decision not to refine it, to leave in all the minerals and molasses that industrial processing normally strips out. It's dissolved in hot water for a cold, used to cure meat, handed to farm workers as a quick source of energy, and to this day it's still produced almost exactly as it was two centuries ago: open flame, copper pans, and someone who never steps away from the boiling syrup.",
    "Over 13,000 kilometers away, on the islands of Okinawa, there's a sugar that follows the exact same principle: kokuto. Made the same way -- crushed cane, juice boiled down in large pans, left unrefined, poured into molds and left to harden into dark blocks -- kokuto survives as a kind of exception inside a country that, like most of the industrialized world, moved almost entirely to refined white sugar. In Okinawa it goes into awamori (the local liquor) and traditional sweets, and it's still sold in the same irregular blocks it came out of the pan in, exactly like panela.",
    "Colombia and Okinawa never compared notes on staying slow. What they share is simpler than that: in both places, someone decided that a sugar which still tastes like the land it came from was worth more than one that's whiter, finer, easier to mass-produce. That stubbornness -- call it that -- is the same thing that keeps a recipe alive generation after generation, even once a faster, cheaper version already exists.",
    "At Boogaloo, that panela isn't just a background ingredient -- it's the base of Lemonela, panela water with lime, the same drink people order at any small-town tienda in Colombia on a hot day. Next time you order it, you'll know that dark color and that not-quite-sugar flavor come from a decision that's still being made, every day, at some trapiche in a Colombian town -- and that, on the other side of the world, someone in Okinawa is making that exact same decision.",
  ],
  ja: [
    'コロンビアのサンタンデール県やボヤカ県にあるパネラ（未精製の固形サトウキビ糖）の産地では、日が昇る前からサトウキビ搾りが始まる。トラピチェ（製糖機）がサトウキビを砕き、緑がかった搾り汁が濾され、何時間も誰かが銅製の大鍋の前を離れずに、焦げ付かないよう蜜をかき混ぜ続ける。甘い湯気が家中に、そして作業する人の服にまで染み込む。一日の終わりには、その蜜を木型に流し込み、型の形そのままに固まるまで冷ます。それがパネラだ。',
    'コロンビアは一人当たりのパネラ消費量が世界でも指折りの国で、多くの集落ではコーヒーに次いで、その村が存在する二番目の理由になっている。パネラは「作りかけの砂糖」ではない。工業的な精製過程で普通取り除かれるミネラルや糖蜜を、あえて残すという意図的な選択なのだ。風邪をひいたときにお湯に溶かして飲み、肉の保存に使い、農作業をする人にすばやいエネルギー源として渡す。そして今も二百年前とほとんど変わらない方法 ―― 直火、銅の大鍋、そして煮立つ蜜のそばを離れない誰か ―― で作られ続けている。',
    '1万3千キロ以上離れた沖縄の島々にも、まったく同じ原理に基づく砂糖がある。黒糖だ。作り方も同じ ―― サトウキビを搾り、大きな鍋で汁を煮詰め、精製せずに型に流し込み、固まるまで冷まして黒っぽい塊にする。世界の工業化した国々の多くと同様、ほぼ完全に精製された白砂糖に移行した日本の中で、黒糖はある種の例外として生き残っている。沖縄では泡盛（地元の酒）や伝統的な菓子に使われ、今も鍋から出てきたときと同じ不揃いな塊のまま、パネラとまったく同じように売られている。',
    'コロンビアと沖縄が示し合わせてゆっくりしたやり方を続けてきたわけではない。両者に共通しているのはもっと単純なことだ ―― どちらの土地でも、誰かが「生まれた土地の味がする砂糖」の方が、より白く、より精製されていて、大量生産しやすい砂糖よりも価値があると判断した、ということ。その頑固さこそが、もっと速くて安いやり方がすでに存在していても、レシピを世代を超えて生かし続けているものなのだ。',
    'Boogalooでは、そのパネラは単なる裏方の材料ではない。「レモネラ」、パネラとライムの水、コロンビアのどんな田舎町の商店でも暑い日に頼まれる、あの飲み物のベースになっている。次に頼むときは、あの濃い色と、ただの砂糖とは違う味が、コロンビアのどこかの町のトラピチェで今日も下されている決断からきていることを、そして地球の反対側の沖縄でも、誰かが今まさに同じ決断を下していることを、知っておいてほしい。',
  ],
  pt: [
    'Nas cidades produtoras de panela de Santander e Boyacá, na Colômbia, a moagem da cana começa antes do amanhecer. O trapiche esmaga a cana, o caldo verde é coado, e por horas alguém precisa ficar mexendo o mel nas tachas de cobre para não grudar nem queimar, enquanto o vapor doce toma conta da casa inteira e da roupa de quem está mexendo. No fim do dia, esse mel é despejado em formas de madeira e deixado esfriar até virar um bloco sólido e escuro, com o formato exato da forma que o recebeu: a panela.',
    'A Colômbia é uma das maiores consumidoras de panela per capita do mundo, e em muitas veredas ela ainda é, depois do café, o segundo motivo pelo qual uma cidade existe. Panela não é açúcar que ficou pela metade -- é uma decisão deliberada de não refiná-la, de deixar nela todos os minerais e o melaço que o processo industrial normalmente separa. É dissolvida em água quente para resfriados, usada para curar carnes, dada a trabalhadores rurais como fonte rápida de energia, e até hoje continua sendo produzida quase exatamente como há dois séculos: fogo direto, tachas de cobre, e alguém que não sai de perto do mel fervendo.',
    'A mais de 13.000 quilômetros de distância, nas ilhas de Okinawa, existe um açúcar que segue exatamente o mesmo princípio: o kokuto. Feito da mesma forma -- cana moída, caldo fervido em tachas grandes, sem refinar, despejado em formas e deixado endurecer em blocos escuros -- o kokuto sobrevive como uma espécie de exceção dentro de um país que, como quase todo o mundo industrializado, migrou quase totalmente para o açúcar branco refinado. Em Okinawa ele vai no awamori (a bebida local) e em doces tradicionais, e ainda é vendido nos mesmos blocos irregulares com que saiu da tacha, exatamente como a panela.',
    'Colômbia e Okinawa nunca combinaram continuar fazendo as coisas do jeito mais lento. O que os dois lugares têm em comum é mais simples que isso: em ambos, alguém decidiu que um açúcar com gosto da terra de onde veio valia mais do que um mais branco, mais fino, mais fácil de produzir em massa. Essa teimosia -- vamos chamar assim -- é a mesma coisa que mantém uma receita viva de geração em geração, mesmo quando já existe uma versão mais rápida e mais barata.',
    'No Boogaloo, essa panela não é só um ingrediente de fundo -- é a base da Lemonela, água de panela com limão, a mesma bebida que se pede em qualquer vendinha de cidade pequena na Colômbia num dia quente. Na próxima vez que pedir, saberá que aquela cor escura e aquele sabor que não é bem açúcar vêm de uma decisão que continua sendo tomada, todos os dias, em algum trapiche de uma cidade colombiana -- e que, do outro lado do mundo, alguém em Okinawa está tomando exatamente essa mesma decisão.',
  ],
};

const STORY4_PARRAFOS = {
  es: [
    'En los mismos municipios del norte del Tolima donde antes solo se hablaba de café -- Herveo, Casabianca, el propio Líbano -- en las últimas dos décadas empezó a aparecer otro cultivo en las laderas: el aguacate Hass. Fincas que durante generaciones solo conocieron cafetales o potreros de ganado hoy tienen hileras de árboles cargados de esa fruta oscura y rugosa que hace apenas veinte años casi nadie sembraba allí en serio.',
    'Colombia se convirtió, casi sin proponérselo al principio, en uno de los grandes exportadores de aguacate Hass del mundo. El clima de la cordillera -- la misma altura y la misma tierra que sirvieron para el café -- resultó ser, con algunos ajustes, igual de generoso con el aguacate. Familias enteras que vivían de la cosecha cafetera empezaron a diversificar, o directamente a cambiar de cultivo, siguiendo una fruta que de pronto el mundo entero quería comprar.',
    'En Japón el aguacate tiene una historia distinta pero igual de reciente: no es un ingrediente tradicional de la cocina japonesa, y durante buena parte del siglo veinte casi no se consumía. Fue ganando terreno poco a poco, primero como curiosidad importada, hasta que alguien le puso un nombre que se quedó: 森のバター, mori no batā, "la mantequilla del bosque". El apodo describe exactamente lo que la fruta le pareció a un país que no la conocía -- algo untuoso, rico, que crece en un árbol en vez de salir de una vaca -- y hoy el aguacate es un ingrediente habitual en supermercados y restaurantes japoneses, sin que nadie recuerde ya que hace pocas décadas era una rareza.',
    'Tolima y Japón adoptaron el aguacate casi al mismo tiempo, por razones opuestas: allá porque de repente había un cultivo nuevo que la tierra recibía bien, acá porque una fruta extranjera encontró, contra todo pronóstico, un lugar permanente en la mesa. Ninguno de los dos lugares creció con el aguacate como herencia -- los dos lo aprendieron a querer ya de grandes, y en ambos casos terminó quedándose.',
    'En Boogaloo esa fruta llega en forma de guacamole casero, hecho el mismo día, para acompañar las arepas y las empanadas como se acostumbra en cualquier mesa colombiana. Si quiere probar esa misma mantequilla del bosque que ahora crece en las laderas del Tolima, lo esperamos en Boogaloo.',
  ],
  en: [
    "In the same northern Tolima towns that used to talk about nothing but coffee -- Herveo, Casabianca, Líbano itself -- a different crop started showing up on the hillsides over the last two decades: Hass avocado. Farms that for generations knew only coffee groves or cattle pasture now have rows of trees loaded with that dark, rough-skinned fruit that almost nobody planted seriously there twenty years ago.",
    "Colombia became, almost without setting out to, one of the world's major Hass avocado exporters. The mountain climate -- the same altitude and soil that had always served coffee -- turned out, with some adjustment, to be just as generous to avocado. Whole families who had lived off the coffee harvest started diversifying, or switching crops outright, following a fruit the whole world suddenly wanted to buy.",
    'In Japan, the avocado has a different but equally recent story: it isn\'t a traditional ingredient in Japanese cooking, and for most of the twentieth century it was barely eaten at all. It gained ground slowly, first as an imported curiosity, until someone gave it a name that stuck: 森のバター, mori no batā, "butter of the forest." The nickname captures exactly what the fruit looked like to a country that didn\'t grow up with it -- something rich and buttery that comes off a tree instead of out of a cow -- and today avocado is a routine ingredient in Japanese supermarkets and restaurants, with barely anyone remembering it was a rarity just a few decades ago.',
    "Tolima and Japan adopted the avocado at almost the same time, for opposite reasons: there, because a new crop suddenly took to the land; here, because a foreign fruit found, against the odds, a permanent place at the table. Neither place grew up with avocado as an inheritance -- both learned to love it as adults, and in both cases it stayed.",
    "At Boogaloo, that fruit arrives as homemade guacamole, made fresh the same day, to go with arepas and empanadas the way it would at any Colombian table. If you want to taste that same butter of the forest now growing on the hillsides of Tolima, we're waiting for you at Boogaloo.",
  ],
  ja: [
    'かつてはコーヒーの話しか出てこなかったトリマ県北部の町々 ―― エルベオ、カサビアンカ、リバノそのもの ―― では、ここ二十年ほどで山の斜面に別の作物が現れ始めた。ハス種のアボカドだ。何世代にもわたってコーヒー畑か牧草地しか知らなかった農園に、二十年前にはほとんど誰も本気で植えていなかった、あの黒くごつごつした果実がなる木が、今では何列も並んでいる。',
    'コロンビアは、最初はそうなるつもりもなかったのに、世界有数のハス種アボカド輸出国になった。コーヒーをずっと支えてきたのと同じ標高、同じ土壌のアンデスの気候が、多少の工夫を加えるだけでアボカドにも同じくらい適していることが分かったのだ。コーヒー収穫で生計を立てていた家族が、世界中が急に欲しがるようになったこの果物を追いかけて、栽培を多角化したり、思い切って作物を切り替えたりし始めた。',
    '日本におけるアボカドの歴史はまったく違うが、同じくらい新しい。日本料理の伝統的な食材ではなく、二十世紀の大半、ほとんど食べられていなかった。最初は輸入の珍しい食べ物として少しずつ広まり、やがて定着する呼び名がついた ―― 森のバター。この呼び名は、育った経験のない国にとってこの果物がどう見えたかを的確に表している ―― 牛からではなく木から採れる、濃厚でクリーミーなもの。今では日本のスーパーやレストランでアボカドはごく普通の食材となり、数十年前まで珍しかったことを覚えている人はほとんどいない。',
    'トリマと日本は、ほぼ同時期に、正反対の理由でアボカドを受け入れた。トリマでは、新しい作物が突然その土地に合ったから。日本では、外国の果物が思いがけず食卓に定着したから。どちらの土地も、アボカドを受け継いだわけではない ―― どちらも大人になってから好きになり、そしてどちらの場合も、それが根付いた。',
    'Boogalooでは、その果物は自家製ワカモレとして、その日のうちに作られ、コロンビアのどんな食卓でもそうするようにアレパやエンパナーダに添えられる。今トリマの山の斜面で育っているのと同じ「森のバター」を味わってみたい方は、ぜひBoogalooへ。',
  ],
  pt: [
    'Nas mesmas cidades do norte do Tolima onde antes só se falava de café -- Herveo, Casabianca, o próprio Líbano -- nas últimas duas décadas começou a aparecer outra cultura nas encostas: o abacate Hass. Fazendas que por gerações só conheceram cafezais ou pastos de gado hoje têm fileiras de árvores carregadas dessa fruta escura e de casca áspera que, há apenas vinte anos, quase ninguém plantava a sério ali.',
    'A Colômbia se tornou, quase sem se propor a isso no início, uma das grandes exportadoras de abacate Hass do mundo. O clima da cordilheira -- a mesma altitude e a mesma terra que sempre serviram ao café -- mostrou-se, com alguns ajustes, igualmente generoso com o abacate. Famílias inteiras que viviam da colheita do café começaram a diversificar, ou simplesmente a trocar de cultura, seguindo uma fruta que, de repente, o mundo inteiro queria comprar.',
    'No Japão, o abacate tem uma história diferente, mas igualmente recente: não é um ingrediente tradicional da culinária japonesa, e durante boa parte do século vinte quase não era consumido. Foi ganhando espaço aos poucos, primeiro como uma curiosidade importada, até que alguém lhe deu um nome que pegou: 森のバター, mori no batā, "a manteiga da floresta". O apelido descreve exatamente o que a fruta pareceu ser para um país que não a conhecia -- algo untuoso e rico, que cresce numa árvore em vez de vir de uma vaca -- e hoje o abacate é um ingrediente comum em supermercados e restaurantes japoneses, sem que quase ninguém lembre que, poucas décadas atrás, era uma raridade.',
    'Tolima e Japão adotaram o abacate quase ao mesmo tempo, por razões opostas: lá, porque uma nova cultura de repente se adaptou bem à terra; aqui, porque uma fruta estrangeira encontrou, contra todas as expectativas, um lugar permanente à mesa. Nenhum dos dois lugares cresceu com o abacate como herança -- os dois aprenderam a gostar dele já adultos, e em ambos os casos ele ficou.',
    'No Boogaloo, essa fruta chega em forma de guacamole caseiro, feito no mesmo dia, para acompanhar as arepas e os pastéis como se costuma fazer em qualquer mesa colombiana. Se quiser provar essa mesma manteiga da floresta que agora cresce nas encostas do Tolima, esperamos por você no Boogaloo.',
  ],
};

const STORY5_PARRAFOS = {
  es: [
    'En Falan, en las estribaciones del norte del Tolima, hay una reserva natural que se anuncia con un letrero rústico a la entrada del pueblo: senderismo, torrentismo, zona de camping. Ciudad Perdida de Falan no tiene nada que ver con la famosa Ciudad Perdida de la Sierra Nevada de Santa Marta -- es un nombre local, más humilde, para un bosque de niebla al que la gente sube porque sabe, sin necesidad de que se lo explique nadie, que hace bien.',
    'En los últimos años, reservas como esta se han multiplicado en las zonas rurales de Colombia: bosques privados o comunitarios que alguien decidió no talar ni sembrar, sino abrir para que la gente camine entre los árboles. No hace falta un objetivo deportivo ni una meta que cumplir -- basta con entrar, seguir el sendero, y dejar que el ruido de la ciudad se quede atrás.',
    'Japón le puso nombre a esa misma costumbre hace más de cuarenta años: shinrin-yoku, 森林浴, literalmente "baño de bosque". El término lo acuñó el gobierno japonés en 1982, como parte de una campaña para animar a la gente a caminar entre árboles sin ningún propósito más que estar ahí. Con el tiempo, universidades japonesas empezaron a medir lo que ya se sospechaba: caminar despacio en un bosque baja la presión arterial y el cortisol, de forma medible, sin que haga falta ni un remedio ni una receta.',
    'Colombia nunca necesitó ponerle un nombre en japonés a la costumbre de subir al monte a despejarse -- siempre se hizo, en cualquier finca, en cualquier vereda con un camino hacia arriba. Pero los dos países, cada uno a su manera, llegaron a la misma conclusión: que caminar entre árboles, sin apuro y sin agenda, es una de las pocas medicinas que no se compran en ninguna farmacia.',
    'El café que se sirve en Boogaloo, de hecho, crece exactamente en ese tipo de bosque: bajo sombra, entre otros árboles, en las mismas laderas donde la gente sube a caminar. Si alguna vez sube a un sendero como el de Falan, o simplemente necesita un rato sin apuro, en Boogaloo lo esperamos con un café que también salió de ahí.',
  ],
  en: [
    'In Falan, on the northern foothills of Tolima, there\'s a nature reserve advertised with a rustic sign at the edge of town: hiking, canyoning, camping grounds. Ciudad Perdida de Falan has nothing to do with the famous Ciudad Perdida in the Sierra Nevada de Santa Marta -- it\'s a local, humbler name for a cloud forest that people climb up to because they already know, without anyone needing to explain it, that it does them good.',
    "In recent years, reserves like this one have multiplied across rural Colombia: private or community-owned forests that someone decided not to cut down or plant over, but to open up so people can walk among the trees. There's no athletic goal required, no box to check -- you just walk in, follow the trail, and let the noise of the city fall behind.",
    'Japan gave that same habit a name more than forty years ago: shinrin-yoku, 森林浴, literally "forest bathing." The term was coined by the Japanese government in 1982, part of a campaign to encourage people to walk among trees with no purpose other than being there. Over time, Japanese universities began measuring what people already suspected: walking slowly through a forest measurably lowers blood pressure and cortisol, with no prescription required.',
    "Colombia never needed a Japanese name for the habit of heading up into the hills to clear your head -- it was always just something people did, on any farm, on any hamlet road that led uphill. But both countries, each in their own way, arrived at the same conclusion: that walking among trees, unhurried and without an agenda, is one of the few medicines that can't be bought at a pharmacy.",
    "The coffee served at Boogaloo, in fact, grows in exactly that kind of forest: shade-grown, among other trees, on the same hillsides where people climb up to walk. If you ever hike a trail like the one in Falan, or simply need some unhurried time, at Boogaloo we're waiting with a coffee that came from there too.",
  ],
  ja: [
    'トリマ県北部の麓、ファランという町には、町はずれに素朴な看板を掲げた自然保護区がある ―― ハイキング、キャニオニング、キャンプ場。「シウダー・ペルディーダ・デ・ファラン」は、シエラ・ネバダ・デ・サンタマルタにある有名な「シウダー・ペルディーダ」とは何の関係もない。誰かに説明されなくても、そこに登れば体にいいと分かっている雲霧林につけられた、もっと素朴な地元の名前だ。',
    '近年、コロンビアの農村部ではこうした保護区が次々と生まれている ―― 誰かが伐採も植林もせず、そのままにしておくことを選び、人々が木々の間を歩けるように開放した私有地や共同体所有の森だ。達成すべきスポーツの目標も、こなすべきノルマもいらない。ただ入って、道をたどり、都市の喧騒を後ろに置いていくだけでいい。',
    '日本は四十年以上前、まさに同じ習慣に名前をつけた ―― 森林浴だ。この言葉は1982年に日本政府が作った造語で、人々に、ただそこにいる以外に目的を持たずに木々の間を歩くことを勧めるキャンペーンの一部だった。やがて日本の大学は、すでに多くの人が感じていたことを測定し始めた ―― 森の中をゆっくり歩くと、処方箋も薬も要らずに、血圧とコルチゾールが測定可能なレベルで下がる、ということを。',
    'コロンビアは、頭を整理するために山に登るという習慣に、日本語の名前をつける必要など一度もなかった ―― どんな農園でも、上へ続く道のあるどんな集落でも、昔からずっとやってきたことだからだ。しかし両国は、それぞれ違う道を通りながら、同じ結論にたどり着いた ―― 急がず、予定も立てずに木々の間を歩くことは、どんな薬局でも買えない数少ない薬の一つだ、という結論に。',
    '実はBoogalooで出しているコーヒーも、まさにそうした森 ―― 他の木々の陰で育つシェードグロウン・コーヒー ―― で、人々が歩きに登るのと同じ山の斜面で栽培されている。ファランのような山道を歩いた後も、ただ急がない時間が必要なときも、Boogalooでは、そこから生まれたコーヒーと一緒にお待ちしている。',
  ],
  pt: [
    'Em Falan, no sopé norte do Tolima, há uma reserva natural anunciada por uma placa rústica na entrada da cidade: trilhas, canyoning, área de camping. Ciudad Perdida de Falan não tem nada a ver com a famosa Ciudad Perdida da Sierra Nevada de Santa Marta -- é um nome local, mais humilde, para uma floresta de neblina para onde as pessoas sobem porque já sabem, sem que ninguém precise explicar, que faz bem.',
    'Nos últimos anos, reservas como essa se multiplicaram pelo interior da Colômbia: florestas privadas ou comunitárias que alguém decidiu não derrubar nem plantar, mas abrir para que as pessoas caminhem entre as árvores. Não é preciso nenhuma meta esportiva nem objetivo a cumprir -- basta entrar, seguir a trilha e deixar o barulho da cidade para trás.',
    'O Japão deu nome a esse mesmo hábito há mais de quarenta anos: shinrin-yoku, 森林浴, literalmente "banho de floresta". O termo foi criado pelo governo japonês em 1982, parte de uma campanha para incentivar as pessoas a caminhar entre árvores sem outro propósito além de estar ali. Com o tempo, universidades japonesas começaram a medir o que já se suspeitava: caminhar devagar numa floresta baixa a pressão arterial e o cortisol de forma mensurável, sem receita nem remédio.',
    'A Colômbia nunca precisou de um nome em japonês para o hábito de subir ao mato para clarear a cabeça -- sempre foi algo que se fazia, em qualquer fazenda, em qualquer vereda com um caminho subindo. Mas os dois países, cada um à sua maneira, chegaram à mesma conclusão: que caminhar entre árvores, sem pressa e sem agenda, é um dos poucos remédios que não se compram em nenhuma farmácia.',
    'O café servido no Boogaloo, aliás, cresce exatamente nesse tipo de floresta: cultivado à sombra, entre outras árvores, nas mesmas encostas onde as pessoas sobem para caminhar. Se um dia você fizer uma trilha como a de Falan, ou simplesmente precisar de um tempo sem pressa, no Boogaloo esperamos por você com um café que também veio de lá.',
  ],
};

const STORY6_PARRAFOS = {
  es: [
    'En casi cualquier plaza principal de un pueblo o ciudad colombiana hay una catedral o una iglesia con dos torres, y en esas torres hay campanas que llevan sonando desde antes de que la mayoría de la gente del pueblo naciera. No hace falta reloj ni altavoz: durante décadas, las misas, los entierros, las fiestas patronales y hasta las alarmas de incendio se anunciaron con un patrón de campanadas que todo el mundo en el pueblo sabía interpretar sin que se lo explicaran.',
    'Cada ocasión tenía su propio toque: no sonaba igual la campana que llamaba a misa de ocho que la que anunciaba una muerte, y todavía en Nochebuena, a la medianoche, las campanas repican distinto para marcar la Misa de Gallo. El campanario no solo daba la hora -- daba el motivo.',
    'Japón tiene su propia versión de esto, aunque limitada a una sola noche del año: joya no kane, el repique de las campanas de los templos budistas la noche del 31 de diciembre. Se tocan exactamente 108 veces -- un número que, según la tradición budista, representa los 108 deseos o apegos terrenales que atormentan a una persona -- y cada campanada busca disolver uno de ellos antes de que empiece el año nuevo. La costumbre no viene de una sola ciudad ni de un solo templo: se repite, cada 31 de diciembre, en templos de todo el país, y mucha gente se queda despierta hasta la medianoche solo para escucharla.',
    'Colombia nunca contó sus campanadas ni les puso un número exacto -- pero en ambos países una campana grande, de metal, colgada en lo alto de un edificio religioso, sigue cumpliendo la misma función que cumplía antes de que existiera cualquier reloj o altavoz: marcarle a todo un pueblo, al mismo tiempo, que algo importante está pasando.',
    'En Boogaloo el sonido también importa -- el nombre del restaurante es, de hecho, un género musical, y la música seleccionada suena todo el tiempo como parte de la experiencia. No hay campanas, pero sí hay una idea parecida: un sonido que anuncia que es momento de sentarse, comer despacio y compartir la mesa. Si quiere escucharlo, lo esperamos en Boogaloo.',
  ],
  en: [
    "In almost any main square of a Colombian town or city there's a cathedral or church with two towers, and in those towers there are bells that have been ringing since before most of the town's residents were born. No clock or loudspeaker was needed: for decades, masses, funerals, patron saint festivals, and even fire alarms were announced through a pattern of bell tolls that everyone in town knew how to read without anyone explaining it.",
    "Each occasion had its own ring: the bell that called people to eight o'clock mass didn't sound the same as the one announcing a death, and to this day, at midnight on Christmas Eve, the bells ring differently to mark Misa de Gallo, the midnight mass. The bell tower didn't just tell the time -- it told the reason.",
    "Japan has its own version of this, though limited to a single night of the year: joya no kane, the ringing of Buddhist temple bells on the night of December 31st. They're rung exactly 108 times -- a number that, in Buddhist tradition, represents the 108 earthly desires or attachments that torment a person -- and each toll is meant to dissolve one of them before the new year begins. The custom isn't tied to one city or one temple: it repeats, every December 31st, at temples all across the country, and many people stay up until midnight just to hear it.",
    "Colombia never counted its bell tolls or gave them an exact number -- but in both countries, a large metal bell hung high on a religious building still does the same job it did before any clock or loudspeaker existed: letting an entire town know, all at once, that something important is happening.",
    "Sound matters at Boogaloo too -- the restaurant's name is, in fact, a music genre, and curated music plays throughout as part of the experience. There are no bells, but there's a similar idea: a sound that announces it's time to sit down, eat slowly, and share the table. If you want to hear it, we're waiting for you at Boogaloo.",
  ],
  ja: [
    'コロンビアの町や都市の中心広場には、たいてい二つの塔を持つ大聖堂か教会があり、その塔には、町の住民の多くが生まれるずっと前から鳴り続けてきた鐘がある。時計もスピーカーも要らなかった ―― 何十年もの間、ミサも、葬式も、守護聖人の祭りも、さらには火事の警報までも、誰に説明されなくても町の誰もが読み取れる鐘の鳴らし方のパターンで知らされてきた。',
    'それぞれの機会には、それぞれの鳴らし方があった。八時のミサを知らせる鐘と、誰かの死を知らせる鐘は同じ音ではなく、今でもクリスマスイブの真夜中には、深夜ミサ「ミサ・デ・ガジョ」を告げるために鐘は違う鳴り方をする。鐘楼は時刻を告げるだけでなく、理由も告げていたのだ。',
    '日本にも、一年のうち一晩だけに限られた、同じような習慣がある ―― 除夜の鐘、12月31日の夜に仏教寺院の鐘を鳴らす行事だ。ちょうど108回鳴らされる ―― この数字は仏教の伝統で、人を苦しめる108の煩悩を表すとされ、鐘を一つ鳴らすごとに、新年が始まる前にその一つを消し去ろうとする。この習慣は特定の一つの都市や寺院に限られたものではなく、毎年12月31日、日本全国の寺院で繰り返され、多くの人がそれを聞くためだけに真夜中まで起きている。',
    'コロンビアは鐘の音を数えたことも、正確な回数を決めたこともない ―― しかし両国とも、宗教建築の高いところに吊るされた大きな金属の鐘は、時計もスピーカーもなかった時代に果たしていたのと同じ役割を今も果たしている ―― 町全体に、同時に、何か大事なことが起きていると知らせる役割だ。',
    'Boogalooでも音は大切にされている ―― この店の名前は実は音楽のジャンルの名前で、選び抜かれた音楽が常に流れ、体験の一部になっている。鐘はないが、似た考えはある ―― 座って、ゆっくり食べて、テーブルを囲む時間だと知らせる音だ。それを聞きに、ぜひBoogalooへ。',
  ],
  pt: [
    'Em quase qualquer praça principal de uma cidade colombiana há uma catedral ou igreja com duas torres, e nessas torres há sinos que tocam desde antes de a maioria dos moradores da cidade nascer. Não era preciso relógio nem alto-falante: durante décadas, missas, funerais, festas do padroeiro e até alarmes de incêndio eram anunciados por um padrão de badaladas que todo mundo na cidade sabia interpretar sem que ninguém precisasse explicar.',
    'Cada ocasião tinha seu próprio toque: o sino que chamava para a missa das oito não soava igual ao que anunciava uma morte, e até hoje, na meia-noite da véspera de Natal, os sinos tocam diferente para marcar a Missa do Galo. O campanário não dizia só a hora -- dizia o motivo.',
    'O Japão tem sua própria versão disso, embora limitada a uma única noite do ano: joya no kane, o toque dos sinos dos templos budistas na noite de 31 de dezembro. Tocam exatamente 108 vezes -- um número que, na tradição budista, representa os 108 desejos ou apegos terrenos que atormentam uma pessoa -- e cada badalada busca dissolver um deles antes que o ano novo comece. O costume não pertence a uma única cidade ou templo: se repete, todo 31 de dezembro, em templos por todo o país, e muita gente fica acordada até a meia-noite só para ouvi-lo.',
    'A Colômbia nunca contou suas badaladas nem lhes deu um número exato -- mas nos dois países um sino grande, de metal, pendurado no alto de um prédio religioso, ainda cumpre a mesma função que cumpria antes de existir qualquer relógio ou alto-falante: avisar a uma cidade inteira, ao mesmo tempo, que algo importante está acontecendo.',
    'O som também importa no Boogaloo -- o nome do restaurante é, na verdade, um gênero musical, e a música selecionada toca o tempo todo como parte da experiência. Não há sinos, mas há uma ideia parecida: um som que anuncia que é hora de sentar, comer devagar e compartilhar a mesa. Se quiser ouvi-lo, esperamos por você no Boogaloo.',
  ],
};

// Cada nueva entrada del blog solo necesita: un bloque STORYn_PARRAFOS arriba,
// la clave blogStoryNTitle en i18n.js, y un objeto nuevo aquí (color rota entre
// red/blue/gold; credit es null para fotos propias, o {name,url,source} para
// una foto de banco externa). No hace falta tocar blog.html: el <article> de
// cada entrada se genera solo, y siempre se muestra la más nueva primero.
const STORY7_PARRAFOS = {
  es: [
    'La arepa es, en su forma más simple, maíz molido, agua y sal, cocinado sobre una plancha caliente. Nada más. Esa sencillez tiene siglos: el maíz ya se molía y se cocinaba en tortas planas entre los pueblos indígenas de lo que hoy es Colombia mucho antes de la llegada de los españoles, y desde entonces la arepa no ha dejado de estar en la mesa de casi todas las regiones del país -- gruesa o delgada, asada o frita, sola o rellena, según a qué valle o a qué montaña se llegue.',
    'Lo que la hace especial no es un ingrediente raro, sino el gesto: la masa se amasa con las manos, se aplana con las palmas, se voltea en la plancha con los dedos. Es una comida que se hace tocándola. Y por eso mismo es una comida portátil, de las que caben en una mano: se le lleva al trabajo, al campo, a la escuela, se come de pie o caminando, con queso derretido adentro si hay, y sola si no hay.',
    'En Japón existe una comida que nace del mismo gesto: el onigiri. Arroz cocido, todavía tibio, que se moldea con las manos -- con un poco de sal en las palmas -- hasta darle forma de triángulo o de bola, muchas veces con un relleno en el centro y una tira de alga nori alrededor. Igual que la arepa, es alimento de viaje, de jornada larga, de lonchera; igual que la arepa, es tan cotidiano que casi nadie lo piensa como "receta", y sin embargo cada casa tiene su manera de hacerlo.',
    'Son dos cereales distintos, en dos extremos del planeta, que llegaron a una idea parecida: que la comida más reconfortante es la que se puede sostener con una mano, la que se hace sin cubiertos y sin ceremonia, con lo que hay a la mano y con las manos de quien cocina. En ambos casos el ingrediente principal es humilde; lo que lo convierte en algo memorable es quién lo prepara y con qué cuidado.',
    'En Boogaloo las arepas se hacen así, a mano y sobre la plancha, rellenas de queso fundido, de carne o de pollo desmechado. Si algún día extraña su onigiri de la tienda de la esquina, venga a probar la arepa colombiana: no es el mismo plato, pero vienen de la misma idea. Lo esperamos en Boogaloo.',
  ],
  en: [
    "In its simplest form, the arepa is ground corn, water and salt, cooked on a hot griddle. Nothing more. That simplicity is centuries old: the Indigenous peoples of what is now Colombia were grinding corn and cooking it into flat cakes long before the Spanish arrived, and the arepa has never left the table in almost any region of the country since -- thick or thin, grilled or fried, plain or filled, depending on which valley or mountain you're in.",
    "What makes it special isn't a rare ingredient but the gesture: the dough is kneaded by hand, flattened with the palms, flipped on the griddle with the fingers. It's food you make by touching it. And for that very reason it's portable food, the kind that fits in one hand: taken to work, to the fields, to school, eaten standing up or on the move, with melted cheese inside if there is any, and plain if there isn't.",
    "Japan has a food born of the same gesture: the onigiri. Cooked rice, still warm, shaped by hand -- with a little salt on the palms -- into a triangle or a ball, often with a filling in the center and a strip of nori seaweed around it. Like the arepa, it's food for travel, for long days, for lunch boxes; like the arepa, it's so everyday that hardly anyone thinks of it as a recipe, and yet every household has its own way of making it.",
    "Two different grains, on opposite sides of the planet, arrived at a similar idea: that the most comforting food is the kind you can hold in one hand, made without cutlery and without ceremony, with what's at hand and with the hands of whoever is cooking. In both cases the main ingredient is humble; what makes it memorable is who prepares it and how carefully.",
    "At Boogaloo, arepas are made just like that, by hand and on the griddle, filled with melted cheese, beef or shredded chicken. If you ever miss the onigiri from your corner store, come try the Colombian arepa: it's not the same dish, but it comes from the same idea. We're waiting for you at Boogaloo.",
  ],
  ja: [
    'アレパを最もシンプルな形で言えば、挽いたトウモロコシと水と塩を、熱した鉄板で焼いたものだ。それだけである。このシンプルさには何世紀もの歴史がある。現在のコロンビアにあたる土地の先住民は、スペイン人が到来するはるか前からトウモロコシを挽いて平たい生地にして焼いていた。それ以来、アレパは国内のほぼどの地域の食卓からも消えたことがない ―― 厚いものも薄いものも、焼いたものも揚げたものも、具なしも具入りも、どの谷、どの山にいるかによって違う。',
    'アレパを特別にしているのは珍しい材料ではなく、手の動きだ。生地は手でこね、手のひらで平たくし、指で鉄板の上で裏返す。触れながら作る食べ物である。だからこそ、片手で持てる携帯食でもある。仕事へ、畑へ、学校へ持って行き、立ったまま、あるいは歩きながら食べる。あればとろけるチーズを中に入れ、なければそのまま。',
    '日本にも、同じ手の動きから生まれた食べ物がある。おにぎりだ。炊きたてで温かいご飯を、手のひらに少し塩をつけて、三角や丸に握る。中央に具を入れ、周りに海苔を巻くことも多い。アレパと同じく、旅や長い一日、お弁当のための食べ物であり、アレパと同じく、あまりに日常的で「レシピ」と考える人はほとんどいないのに、家ごとに握り方がある。',
    '異なる二つの穀物が、地球の反対側どうしで、似た考えにたどり着いた。いちばん心を温めてくれる食べ物は、片手で持てるもの、カトラリーも儀式もいらず、そこにあるものと、作る人の手だけで作れるものだ、という考えである。どちらも主役は素朴な食材で、それを忘れがたいものにするのは、誰が、どれだけ丁寧に作るかだ。',
    'Boogalooのアレパも、まさにそうして作られる。手で成形し、鉄板で焼き、とろけるチーズ、牛肉、ほぐした鶏肉を詰めている。近所のお店のおにぎりが恋しくなったら、コロンビアのアレパを食べに来てほしい。同じ料理ではないけれど、同じ発想から生まれた食べ物だ。Boogalooでお待ちしています。',
  ],
  pt: [
    'Na sua forma mais simples, a arepa é milho moído, água e sal, cozido numa chapa quente. Nada mais. Essa simplicidade tem séculos: os povos indígenas do que hoje é a Colômbia já moíam o milho e o cozinhavam em bolos achatados muito antes da chegada dos espanhóis, e desde então a arepa não deixou de estar na mesa de quase todas as regiões do país -- grossa ou fina, assada ou frita, simples ou recheada, dependendo do vale ou da montanha.',
    'O que a torna especial não é um ingrediente raro, e sim o gesto: a massa é sovada com as mãos, achatada com as palmas, virada na chapa com os dedos. É comida que se faz tocando. E por isso mesmo é comida portátil, das que cabem numa mão: leva-se ao trabalho, ao campo, à escola, come-se em pé ou andando, com queijo derretido dentro se houver, e sem nada se não houver.',
    'O Japão tem uma comida que nasce do mesmo gesto: o onigiri. Arroz cozido, ainda morno, modelado à mão -- com um pouco de sal nas palmas -- em forma de triângulo ou de bola, muitas vezes com um recheio no centro e uma tira de alga nori em volta. Assim como a arepa, é alimento de viagem, de jornada longa, de lancheira; assim como a arepa, é tão cotidiano que quase ninguém pensa nele como "receita", e mesmo assim cada casa tem seu jeito de fazer.',
    'São dois cereais diferentes, em extremos opostos do planeta, que chegaram a uma ideia parecida: que a comida mais reconfortante é a que se segura com uma mão, feita sem talheres e sem cerimônia, com o que se tem à mão e com as mãos de quem cozinha. Nos dois casos o ingrediente principal é humilde; o que o torna memorável é quem o prepara e com quanto cuidado.',
    'No Boogaloo as arepas são feitas assim, à mão e na chapa, recheadas com queijo derretido, carne ou frango desfiado. Se um dia sentir falta do onigiri da lojinha da esquina, venha experimentar a arepa colombiana: não é o mesmo prato, mas vem da mesma ideia. Esperamos você no Boogaloo.',
  ],
};

const STORY8_PARRAFOS = {
  es: [
    'Basta con subir un poco para entender cómo es Colombia: la cordillera de los Andes entra al país por el sur como una sola cadena y, más al norte, se abre en tres -- la Occidental, la Central y la Oriental --, con valles profundos entre una y otra. Casi todo lo que pasa en el país -- dónde se cultiva, dónde se vive, por dónde pasa una carretera -- se explica mirando hacia dónde se doblan esas montañas.',
    'Las ciudades también se acomodaron a ese relieve. Medellín está en el valle de Aburrá, rodeada de montañas; Bogotá se levanta en una sabana a unos 2.600 metros sobre el nivel del mar. Y la altura cambia el clima casi como si se viajara de un país a otro: en Colombia se habla de “pisos térmicos” -- tierra caliente, templada, fría y páramo --, y en un solo día de camino se puede pasar del calor húmedo al frío de la neblina.',
    'Japón vive algo parecido, aunque casi nadie lo piense así. Cerca de tres cuartas partes de su territorio son montañosas, y por eso la gente se concentró en las llanuras y las cuencas que quedan entre ellas. Nagoya, por ejemplo, está en la llanura de Nōbi, en la prefectura de Aichi, con montañas hacia el norte. Allá también la altura manda: la nieve, los cultivos y la temperatura cambian según qué tan arriba se esté.',
    'En los dos países, entonces, el paisaje no es un telón de fondo: es lo que decide cómo se vive. Quien crece entre montañas aprende a medir las distancias en horas y no en kilómetros, a mirar el cielo antes de salir y a valorar lo que logra llegar hasta su mesa desde lo alto. La foto de esta entrada, tomada desde una montaña con el valle y las nubes al fondo, podría ser de cualquiera de los dos.',
    'El café colombiano es parte de esa historia: generalmente se cultiva en laderas de montaña, entre unos 1.200 y 1.800 metros de altura, donde el clima templado y las noches frescas le dan su carácter. Tomar una taza de ese café en una ciudad de llanura como Nagoya cierra un círculo curioso. Si quiere probarlo y mirar de vez en cuando por la ventana, lo esperamos en Boogaloo.',
  ],
  en: [
    "You only have to climb a little to understand what Colombia is like: the Andes enter the country from the south as a single chain and, farther north, split into three -- the Western, Central and Eastern ranges -- with deep valleys in between. Almost everything that happens in the country -- where things are grown, where people live, where a road can go -- is explained by looking at where those mountains bend.",
    "Cities adapted to that terrain too. Medellín sits in the Aburrá Valley, surrounded by mountains; Bogotá rises on a high plain about 2,600 meters above sea level. And altitude changes the climate almost as if you were traveling to another country: in Colombia people talk about “thermal floors” -- hot land, temperate, cold and páramo -- and in a single day on the road you can go from humid heat to the chill of the fog.",
    "Japan lives something similar, though hardly anyone thinks of it that way. Around three quarters of its territory is mountainous, which is why people gathered on the plains and basins between the ranges. Nagoya, for example, sits on the Nōbi Plain in Aichi Prefecture, with mountains to the north. There too, altitude rules: snow, crops and temperature change depending on how high up you are.",
    "In both countries, then, the landscape isn't a backdrop: it's what decides how people live. Anyone who grows up among mountains learns to measure distance in hours instead of kilometers, to look at the sky before heading out, and to appreciate whatever manages to make its way down to the table from up high. The photo in this post, taken from a mountain with the valley and clouds in the distance, could belong to either of them.",
    "Colombian coffee is part of that story: it's generally grown on mountain slopes, roughly between 1,200 and 1,800 meters above sea level, where the mild climate and cool nights give it its character. Drinking a cup of that coffee in a lowland city like Nagoya closes a curious circle. If you'd like to taste it and glance out the window now and then, we're waiting for you at Boogaloo.",
  ],
  ja: [
    '少し高いところへ登れば、コロンビアという国のことがわかります。アンデス山脈は南から一本の連なりとして国内に入り、北へ進むにつれて西・中央・東の三つの山脈に分かれ、その間に深い谷が広がっています。作物がどこで育つか、人がどこに住むか、道路がどこを通れるか。国で起きるほとんどのことは、この山々がどこで曲がっているかを見れば説明がつきます。',
    '都市も、この地形に合わせて作られてきました。メデジンは山々に囲まれたアブラ渓谷にあり、ボゴタは海抜およそ2,600メートルの高原に広がっています。そして標高によって気候は、まるで別の国へ旅したかのように変わります。コロンビアでは「ピソ・テルミコ（気温帯）」 ―― 暑い土地、温暖な土地、寒い土地、そしてパラモ（高地の湿原） ―― という言い方があり、一日移動するだけで、蒸し暑さから霧の冷たさまで体験できます。',
    '日本にも似たところがありますが、そう考える人はあまりいません。国土の約4分の3が山地で、人々はその間にある平野や盆地に集まって暮らしてきました。たとえば名古屋は愛知県の濃尾平野にあり、北には山々が連なっています。日本でも標高がものを言います。雪も、作物も、気温も、どれくらい高いところにいるかで変わります。',
    'つまり二つの国では、風景は背景ではなく、暮らし方を決めるものです。山の間で育った人は、距離をキロではなく時間で測ることを学び、出かける前に空を見上げ、高い場所から食卓までたどり着いたものを大切にするようになります。この記事の写真は、谷と雲を遠くに望む山から撮ったものですが、どちらの国の風景だと言われても不思議ではありません。',
    'コロンビアのコーヒーも、その物語の一部です。一般に標高およそ1,200〜1,800メートルの山の斜面で育てられ、穏やかな気候と涼しい夜がその個性を生みます。名古屋のような平野の街でその一杯を飲むと、不思議な円が閉じる気がします。ときどき窓の外を眺めながら味わってみたい方は、ぜひBoogalooへ。',
  ],
  pt: [
    'Basta subir um pouco para entender como é a Colômbia: a cordilheira dos Andes entra no país pelo sul como uma única cadeia e, mais ao norte, se abre em três -- a Ocidental, a Central e a Oriental --, com vales profundos entre elas. Quase tudo o que acontece no país -- onde se cultiva, onde se vive, por onde passa uma estrada -- se explica olhando para onde essas montanhas se dobram.',
    'As cidades também se acomodaram a esse relevo. Medellín fica no vale de Aburrá, cercada de montanhas; Bogotá se ergue numa savana a cerca de 2.600 metros acima do nível do mar. E a altitude muda o clima quase como se a pessoa viajasse de um país a outro: na Colômbia fala-se em “pisos térmicos” -- terra quente, temperada, fria e páramo --, e em um único dia de estrada é possível passar do calor úmido ao frio da neblina.',
    'O Japão vive algo parecido, embora quase ninguém pense assim. Cerca de três quartos do seu território são montanhosos, e por isso as pessoas se concentraram nas planícies e bacias que ficam entre elas. Nagoia, por exemplo, está na planície de Nōbi, na província de Aichi, com montanhas ao norte. Lá também a altitude manda: a neve, as lavouras e a temperatura mudam conforme a altura em que se está.',
    'Nos dois países, portanto, a paisagem não é cenário: é o que decide como se vive. Quem cresce entre montanhas aprende a medir distâncias em horas e não em quilômetros, a olhar o céu antes de sair e a valorizar o que consegue chegar à mesa lá de cima. A foto desta entrada, tirada de uma montanha com o vale e as nuvens ao fundo, poderia ser de qualquer um dos dois.',
    'O café colombiano faz parte dessa história: geralmente é cultivado em encostas de montanha, entre cerca de 1.200 e 1.800 metros de altitude, onde o clima ameno e as noites frescas lhe dão seu caráter. Tomar uma xícara desse café numa cidade de planície como Nagoia fecha um círculo curioso. Se quiser prová-lo e olhar de vez em quando pela janela, esperamos você no Boogaloo.',
  ],
};

const STORY9_PARRAFOS = {
  es: [
    'En Ráquira, un pueblo de Boyacá, el barro no es un recuerdo para turistas: es un oficio de generaciones. Su nombre, según suele explicarse, viene de una palabra chibcha que significa “ciudad de las ollas”, y todavía hoy el pueblo vive de moldear barro a mano y en torno.',
    'Colombia tiene varias tradiciones de cerámica, y cada una cuenta algo distinto. En La Chamba, un caserío del Guamo, en el Tolima, se hace una cerámica negra y bruñida que sirve para cocinar sobre el fuego. En El Carmen de Viboral, en Antioquia, la loza se pinta a mano, muchas veces con flores de colores. Una es para la olla y la otra para la mesa, pero las dos salen de manos que moldean y decoran.',
    'Aichi, la prefectura de Nagoya, tiene su propia historia con el barro. Seto y Tokoname están entre los “seis hornos antiguos” de Japón, los centros de cerámica con más tradición del país. De Seto salió tanta vajilla que en japonés la palabra setomono llegó a significar “cerámica” en general. Y Tokoname es famosa por sus teteras de arcilla roja y por los maneki-neko, los gatos de la suerte.',
    'Las dos tradiciones comparten algo básico: el barro se moldea con las manos, se cuece, y el color llega como un último gesto. Pintar una pieza es la parte final de un proceso largo, y por eso mucha gente la disfruta más de lo que esperaba: no hace falta ser artista, solo tomar el pincel y decidir qué quedará en la superficie.',
    'En Boogaloo, en Nagoya, esa tradición tiene una excusa más: el 10 y el 17 de octubre hay Arte y Café, un especial de Halloween en el que puede elegir entre pintar cerámica o hacer un retrato de fantasma, con café colombiano en la mesa. La inscripción (¥1.500 por persona) se hace en la página de eventos del sitio. Lo esperamos en Boogaloo.',
  ],
  en: [
    "In Ráquira, a town in Boyacá, clay isn't a souvenir for tourists: it's a trade passed down through generations. Its name, as it is usually explained, comes from a Chibcha word meaning “city of pots,” and even today the town lives from shaping clay by hand and on the wheel.",
    "Colombia has several pottery traditions, and each one says something different. In La Chamba, a hamlet in El Guamo, Tolima, makers produce a black, burnished pottery meant for cooking over fire. In El Carmen de Viboral, in Antioquia, dishware is painted by hand, often with colorful flowers. One is for the pot and the other for the table, but both come from hands that shape and decorate.",
    "Aichi, the prefecture where Nagoya sits, has its own history with clay. Seto and Tokoname are among Japan's “Six Ancient Kilns,” the country's pottery centers with the longest tradition. So much tableware came out of Seto that in Japanese the word setomono came to mean “ceramics” in general. And Tokoname is famous for its red-clay teapots and for maneki-neko, the lucky cats.",
    "The two traditions share something basic: clay is shaped by hand, fired, and the color arrives as a final gesture. Painting a piece is the last part of a long process, which is why many people enjoy it more than they expected: you don't have to be an artist, just pick up the brush and decide what stays on the surface.",
    "At Boogaloo, in Nagoya, that tradition gets one more excuse: on October 10 and 17 there is Art & Coffee, a Halloween special where you can choose between painting pottery or making a ghost portrait, with Colombian coffee on the table. Registration (¥1,500 per person) is on the events page of the site. We're waiting for you at Boogaloo.",
  ],
  ja: [
    'ボヤカ県の町ラキラでは、粘土は観光客向けの記念品ではなく、何世代にもわたって受け継がれてきた仕事です。町の名前は、一般には、チブチャ語の「壺の町」を意味する言葉に由来すると説明されていて、今も町は手とろくろで粘土を形づくることで成り立っています。',
    'コロンビアにはいくつもの陶芸の伝統があり、それぞれが違う物語を語ります。トリマ県グアモの集落ラ・チャンバでは、火にかけて調理するための、黒く磨き上げた焼き物が作られています。アンティオキア県のエル・カルメン・デ・ビボラルでは、食器に手で絵付けをし、色とりどりの花が描かれることも多くあります。一方は鍋のため、もう一方は食卓のためですが、どちらも形づくり、飾る人の手から生まれます。',
    '名古屋のある愛知県にも、粘土との深い歴史があります。瀬戸と常滑は、日本の「六古窯」に数えられる、最も歴史ある焼き物の産地です。瀬戸からあまりに多くの食器が生まれたため、日本語では「せともの」が焼き物全般を指す言葉になりました。そして常滑は、赤土の急須と、招き猫で知られています。',
    '二つの伝統には、基本的な共通点があります。粘土を手で形づくり、焼き、色は最後のひと手間として加わること。絵付けは長い工程の最後の部分で、だからこそ、思った以上に楽しめる人が多いのです。芸術家である必要はなく、筆を持って、表面に何を残すかを決めるだけでいいのです。',
    '名古屋のBoogalooでは、この伝統にもう一つ楽しむきっかけがあります。10月10日と17日に、ハロウィンスペシャルの「アート＆コーヒークラブ」を開催。陶器の絵付けか、ゴーストの肖像画のどちらかを選んで、コロンビアコーヒーを楽しめます。お申し込み（1名 ¥1,500）は、サイトのイベントページからどうぞ。Boogalooでお待ちしています。',
  ],
  pt: [
    'Em Ráquira, uma cidade de Boyacá, o barro não é lembrança para turista: é um ofício de gerações. Seu nome, segundo costuma ser explicado, vem de uma palavra chibcha que significa “cidade das panelas”, e ainda hoje a cidade vive de moldar barro à mão e no torno.',
    'A Colômbia tem várias tradições de cerâmica, e cada uma conta algo diferente. Em La Chamba, um povoado de El Guamo, no Tolima, faz-se uma cerâmica preta e polida, própria para cozinhar no fogo. Em El Carmen de Viboral, em Antioquia, a louça é pintada à mão, muitas vezes com flores coloridas. Uma é para a panela e a outra para a mesa, mas as duas saem de mãos que moldam e decoram.',
    'Aichi, a província de Nagoia, tem sua própria história com o barro. Seto e Tokoname estão entre os “seis fornos antigos” do Japão, os centros de cerâmica com mais tradição do país. De Seto saiu tanta louça que, em japonês, a palavra setomono passou a significar “cerâmica” em geral. E Tokoname é famosa por seus bules de argila vermelha e pelos maneki-neko, os gatos da sorte.',
    'As duas tradições compartilham algo básico: o barro é moldado à mão, queimado, e a cor chega como um último gesto. Pintar uma peça é a parte final de um longo processo, e por isso muita gente gosta mais do que esperava: não é preciso ser artista, basta pegar o pincel e decidir o que ficará na superfície.',
    'No Boogaloo, em Nagoia, essa tradição ganha mais um motivo: nos dias 10 e 17 de outubro acontece o Arte e Café, um especial de Halloween em que você pode escolher entre pintar cerâmica ou fazer um retrato de fantasma, com café colombiano na mesa. A inscrição (¥1.500 por pessoa) é feita na página de eventos do site. Esperamos você no Boogaloo.',
  ],
};

const STORY10_PARRAFOS = {
  es: [
    'El tinto es, en su forma más simple, café negro en un pocillo pequeño. Sin leche, sin espuma, sin nombre largo. En Colombia nadie pide “un café negro”: se pide “un tinto”, y quien lo sirve ya sabe todo lo demás. Se toma caliente, a sorbos cortos, y muchas veces de pie.',
    'Lo que lo hace especial no es el grano, sino el gesto. En las calles de las ciudades colombianas, los vendedores de tinto caminan con un termo en una mano y una pila de vasitos en la otra, y sirven por unas pocas monedas. En las oficinas y en las casas pasa lo mismo: llega una visita y lo primero que se oye es “¿le provoca un tintico?”. Es la forma colombiana de decir “bienvenido, quédese un rato”. Y en el campo, como en la foto, el café se sirve de una jarra de metal en un pocillo, entre las matas, a mitad de la jornada.',
    'En Japón existe una pausa que nace del mismo gesto. En casi cualquier esquina hay una máquina expendedora de café enlatado -- lo caliente se marca en rojo y lo frío en azul --, y en 1969 la empresa UCC lanzó allá su café con leche en lata, uno de los primeros del mundo. Y en Nagoya, donde está Boogaloo, la pausa tiene nombre propio: el モーニング (“mōningu”), la costumbre de que el café de la mañana llegue acompañado de tostada y huevo en las cafeterías de barrio, los kissaten.',
    'Son dos países muy distintos que llegaron a la misma idea: que el café no tiene que ser un evento. Basta con que sea una pausa corta, a la mano, ofrecida sin ceremonia, que le dice a quien la recibe que por cinco minutos no tiene que hacer nada más. En los dos casos, lo que se comparte no es el café: es el rato.',
    'En Boogaloo el tinto se sirve así: negro, caliente, sin más ceremonia que sentarse. Si algún día extraña su lata caliente de la máquina o su モーニング de la esquina, venga a tomarse un tinto con nosotros: no es el mismo café, pero es la misma pausa. Lo esperamos en Boogaloo.',
  ],
  en: [
    "A tinto is, in its simplest form, black coffee in a small cup. No milk, no foam, no long name. In Colombia nobody orders “a black coffee”: you ask for “a tinto,” and whoever pours it already knows everything else. It's drunk hot, in short sips, and often standing up.",
    "What makes it special isn't the bean, it's the gesture. On the streets of Colombian cities, tinto sellers walk around with a thermos in one hand and a stack of tiny cups in the other, and pour for a few coins. In offices and homes it's the same: a visitor arrives and the first thing you hear is “¿le provoca un tintico?” -- “would you like a little tinto?” It's the Colombian way of saying “welcome, stay a while.” And in the countryside, as in the photo, coffee is poured from a metal jug into a small cup, among the coffee plants, halfway through the workday.",
    "Japan has a pause born from the same gesture. On almost every corner there is a vending machine selling canned coffee -- hot is marked in red, cold in blue -- and in 1969 the company UCC launched its canned coffee with milk there, one of the first in the world. And in Nagoya, where Boogaloo is, the pause has its own name: モーニング (“mōningu”), the custom of morning coffee arriving with toast and an egg at neighborhood coffee shops, the kissaten.",
    "Two very different countries arrived at the same idea: that coffee doesn't have to be an event. It's enough for it to be a short pause, close at hand, offered without ceremony, telling whoever receives it that for five minutes there's nothing else to do. In both cases, what gets shared isn't the coffee: it's the moment.",
    "At Boogaloo, tinto is served just like that: black, hot, with no ceremony other than sitting down. If you ever miss the hot can from the machine or the モーニング from the corner, come have a tinto with us: it's not the same coffee, but it's the same pause. We're waiting for you at Boogaloo.",
  ],
  ja: [
    'ティント（tinto）は、いちばんシンプルに言えば、小さなカップに入ったブラックコーヒーです。ミルクも泡も、長い名前もありません。コロンビアでは「ブラックコーヒーをください」とは言いません。「ティントをひとつ」と言えば、注ぐ人はそれだけで全部わかります。熱いものを、短いひと口ずつ、立ったまま飲むことも多いのです。',
    'ティントを特別にしているのは、豆ではなく、その仕草です。コロンビアの街角では、ティント売りが片手に魔法瓶、もう片手に小さなカップの束を持って歩き、わずかな小銭でコーヒーを注いでくれます。会社でも家でも同じで、お客さんが来ると最初に聞こえるのは「¿le provoca un tintico?（ティントでもいかがですか？）」。「ようこそ、ゆっくりしていってください」を伝えるコロンビア流の言い方です。そして写真のように、田舎ではコーヒーの木々の間で、仕事の合間に金属の水差しから小さなカップへコーヒーを注ぎます。',
    '日本にも、同じ仕草から生まれた休憩があります。ほとんどどの街角にも缶コーヒーの自動販売機があり ―― 温かいものは赤、冷たいものは青で示されます ―― 1969年には、UCCが日本でミルク入りの缶コーヒーを発売しました。世界でも最初期の缶コーヒーのひとつです。そしてBoogalooのある名古屋では、この休憩に名前があります。「モーニング」。朝のコーヒーに、トーストとゆで卵がついてくる、町の喫茶店の習慣です。',
    '二つの国は、まったく違うのに、同じ考えにたどり着きました。コーヒーは、特別な出来事でなくていい、ということ。手の届くところにある短い休憩で、仰々しさなしに差し出されるもの。受け取った人に「この5分は、ほかに何もしなくていいよ」と伝えるものです。どちらの国でも、分かち合っているのはコーヒーではなく、その時間なのです。',
    'Boogalooのティントも、そのまま。黒くて、熱くて、座ること以外に特別な儀式はありません。自動販売機の温かい缶や、近所のモーニングが恋しくなったら、ぜひティントを飲みにいらしてください。同じコーヒーではないけれど、同じ休憩です。Boogalooでお待ちしています。',
  ],
  pt: [
    'O tinto é, na sua forma mais simples, café preto numa xícara pequena. Sem leite, sem espuma, sem nome comprido. Na Colômbia ninguém pede “um café preto”: pede-se “um tinto”, e quem serve já sabe todo o resto. Toma-se quente, em goles curtos, e muitas vezes em pé.',
    'O que o torna especial não é o grão, e sim o gesto. Nas ruas das cidades colombianas, os vendedores de tinto andam com uma garrafa térmica numa mão e uma pilha de copinhos na outra, e servem por poucas moedas. Nos escritórios e nas casas é igual: chega uma visita e a primeira coisa que se ouve é “¿le provoca un tintico?” -- “quer um tintinho?”. É o jeito colombiano de dizer “seja bem-vindo, fique mais um pouco”. E no campo, como na foto, o café é servido de uma jarra de metal numa caneca, entre os pés de café, no meio da jornada.',
    'O Japão tem uma pausa que nasce do mesmo gesto. Em quase toda esquina há uma máquina de venda de café em lata -- o quente é marcado em vermelho e o frio em azul --, e em 1969 a empresa UCC lançou lá seu café com leite em lata, um dos primeiros do mundo. E em Nagoia, onde fica o Boogaloo, a pausa tem nome próprio: o モーニング (“mōningu”), o costume de o café da manhã vir acompanhado de torrada e ovo nas cafeterias de bairro, os kissaten.',
    'São dois países muito diferentes que chegaram à mesma ideia: que o café não precisa ser um evento. Basta que seja uma pausa curta, à mão, oferecida sem cerimônia, que diz a quem a recebe que, por cinco minutos, não precisa fazer mais nada. Nos dois casos, o que se divide não é o café: é o momento.',
    'No Boogaloo o tinto é servido assim: preto, quente, sem outra cerimônia além de se sentar. Se um dia sentir falta da lata quente da máquina ou do モーニング da esquina, venha tomar um tinto com a gente: não é o mesmo café, mas é a mesma pausa. Esperamos você no Boogaloo.',
  ],
};

const STORY11_PARRAFOS = {
  es: [
    'A comienzos de los años veinte, un joven que estudiaba español en Tokio, Yuzo Takeshima, se encontró con una novela colombiana del siglo XIX: “María”, de Jorge Isaacs, publicada en 1867 y ambientada en las haciendas del valle del río Cauca. La leyó, la tradujo al japonés, y esa traducción terminó siendo parte de su hoja de vida cuando una compañía de emigración de Fukuoka buscó a alguien que conociera el idioma y el país.',
    'En 1926 esa compañía lo mandó a Colombia en un viaje de exploración. Recorrió el Valle del Cauca y llegó hasta la Hacienda El Paraíso, en El Cerrito, la casa que Isaacs usó como escenario de su novela. Su informe fue lo bastante convincente como para que la compañía decidiera fundar una colonia agrícola. La tierra del Valle resultó demasiado cara, así que se compró una finca un poco más al sur, en el departamento del Cauca: El Jagual, en el municipio de Corinto.',
    'El 16 de noviembre de 1929 el barco Rakuyo Maru atracó en Buenaventura con las primeras cinco familias -- Emura, Kuratomi, Nakamura, Nikaido y Yoshioka --, veinticinco personas en total. Uno de los requisitos del programa era que el jefe de cada familia fuera agricultor. Hasta 1935 llegaron otras familias, hasta completar unas veinte en El Jagual, donde sembraron fríjol. No eran viajeros: venían a quedarse y a trabajar la tierra.',
    'La Segunda Guerra Mundial les cambió el rumbo. Cuando Colombia rompió relaciones con los países del Eje, varios inmigrantes japoneses fueron detenidos, y el Hotel Sabaneta de Fusagasugá se convirtió en un centro de reclusión para ciudadanos japoneses, alemanes e italianos. Los japoneses fueron los últimos en salir, el 6 de septiembre de 1945. Después, la colonia de El Jagual se dispersó: las familias se repartieron por Santander de Quilichao, Palmira, Florida, Miranda y Cartago -- el pueblo de la foto, con su camino rural y la cordillera al fondo --, donde siguieron sembrando fríjol, maíz, sorgo y soya. Hoy hay asociaciones colombo-japonesas en Cali, Bogotá y Barranquilla, y en 2007 el director Carlos Palau contó esta historia en la película “El sueño del paraíso”.',
    'Lo que trajo a esas familias no fue una campaña ni una ruta comercial: fue un libro que describía un valle verde, y la decisión de ir a sembrarlo. Boogaloo hace el camino al revés: trae a Nagoya la cocina de ese mismo lado de Colombia, con arepas hechas a mano y café de ladera. Si quiere probar lo que se come en la tierra que enamoró a Takeshima, lo esperamos en Boogaloo.',
  ],
  en: [
    "In the early 1920s, a young man studying Spanish in Tokyo, Yuzo Takeshima, came across a 19th-century Colombian novel: “María,” by Jorge Isaacs, published in 1867 and set on the haciendas of the Cauca River valley. He read it, translated it into Japanese, and that translation ended up on his résumé when an emigration company in Fukuoka went looking for someone who knew the language and the country.",
    "In 1926 the company sent him to Colombia on a scouting trip. He traveled through the Valle del Cauca and reached the Hacienda El Paraíso in El Cerrito, the house Isaacs used as the setting for his novel. His report was convincing enough for the company to decide to found a farming colony. Land in the Valle turned out to be too expensive, so it bought a farm a little farther south, in the department of Cauca: El Jagual, in the municipality of Corinto.",
    "On November 16, 1929, the ship Rakuyo Maru docked in Buenaventura with the first five families -- Emura, Kuratomi, Nakamura, Nikaido and Yoshioka -- twenty-five people in all. One of the program's requirements was that the head of each family be a farmer. More families arrived until 1935, bringing the total at El Jagual to about twenty, and there they planted beans. They weren't travelers: they came to stay and work the land.",
    "World War II changed their course. When Colombia broke relations with the Axis powers, several Japanese immigrants were detained, and the Hotel Sabaneta in Fusagasugá was turned into an internment center for Japanese, German and Italian citizens. The Japanese were the last to be released, on September 6, 1945. Afterwards the El Jagual colony scattered: the families spread out to Santander de Quilichao, Palmira, Florida, Miranda and Cartago -- the town in the photo, with its rural road and the mountains behind it -- where they kept planting beans, corn, sorghum and soy. Today there are Colombian-Japanese associations in Cali, Bogotá and Barranquilla, and in 2007 director Carlos Palau told this story in the film “El sueño del paraíso.”",
    "What brought those families wasn't an ad campaign or a trade route: it was a book describing a green valley, and the decision to go and farm it. Boogaloo makes the trip in reverse: it brings the cooking of that same side of Colombia to Nagoya, with handmade arepas and hillside coffee. If you want to taste what people eat in the land that won Takeshima over, we're waiting for you at Boogaloo.",
  ],
  ja: [
    '1920年代のはじめ、東京でスペイン語を学んでいた青年、ユウゾウ・タケシマは、19世紀のコロンビア小説に出会いました。ホルヘ・イサークスの『マリア』。1867年に出版され、カウカ川流域の農園を舞台にした作品です。彼はそれを読み、日本語に翻訳しました。その翻訳が、のちに福岡の移民会社が言葉と国を知る人物を探したとき、彼の経歴の一部になりました。',
    '1926年、その会社は彼を視察のためにコロンビアへ送り出します。タケシマはバジェ・デル・カウカを巡り、エル・セリートにあるアシエンダ・エル・パライソ ―― イサークスが小説の舞台に使った屋敷 ―― にまでたどり着きました。彼の報告は、会社が農業移住地をつくると決めるのに十分な説得力を持っていました。ところがバジェの土地は高すぎたため、少し南のカウカ県コリント市にある農園、エル・ハグアルが購入されました。',
    '1929年11月16日、楽洋丸がブエナベントゥラ港に着きました。乗っていたのは最初の5家族 ―― エムラ、クラトミ、ナカムラ、ニカイドウ、ヨシオカ ―― 合わせて25人です。移住の条件のひとつは、家長が農業者であることでした。その後1935年までに家族が加わり、エル・ハグアルにはおよそ20家族が暮らすようになり、インゲン豆（フリホール）を育てました。彼らは旅人ではなく、根を下ろして土地を耕すために来たのです。',
    '第二次世界大戦が、その歩みを変えました。コロンビアが枢軸国と国交を断つと、日本人移民の何人かが拘束され、フサガスガのサバネタ・ホテルは日本人・ドイツ人・イタリア人の収容施設になりました。日本人が最後に解放されたのは1945年9月6日のことです。その後、エル・ハグアルの移住地は散り散りになり、家族たちはサンタンデール・デ・キリチャオ、パルミラ、フロリダ、ミランダ、そしてカルタゴ ―― 写真の町、山並みを背にした田舎道のある町です ―― へと移り住み、インゲン豆、トウモロコシ、ソルガム、大豆を育て続けました。今ではカリ、ボゴタ、バランキージャに日系コロンビア人の協会があり、2007年にはカルロス・パラウ監督がこの歴史を映画『El sueño del paraíso（楽園の夢）』で描いています。',
    'その家族たちを連れてきたのは、広告でも交易路でもありませんでした。緑の谷を描いた一冊の本と、そこを耕しに行くという決心でした。Boogalooは、その道を逆向きにたどっています。コロンビアの同じ地方の料理 ―― 手づくりのアレパや山の斜面で育ったコーヒー ―― を名古屋に届けているのです。タケシマを魅了した土地で食べられている味を、ぜひBoogalooで。',
  ],
  pt: [
    'No começo dos anos vinte, um jovem que estudava espanhol em Tóquio, Yuzo Takeshima, encontrou um romance colombiano do século XIX: “María”, de Jorge Isaacs, publicado em 1867 e ambientado nas fazendas do vale do rio Cauca. Ele o leu, traduziu-o para o japonês, e essa tradução acabou entrando no seu currículo quando uma companhia de emigração de Fukuoka procurou alguém que conhecesse a língua e o país.',
    'Em 1926 a companhia o mandou à Colômbia numa viagem de exploração. Ele percorreu o Valle del Cauca e chegou à Hacienda El Paraíso, em El Cerrito, a casa que Isaacs usou como cenário do romance. Seu relatório foi convincente o bastante para que a companhia decidisse fundar uma colônia agrícola. A terra do Valle saiu cara demais, então compraram uma fazenda um pouco mais ao sul, no departamento do Cauca: El Jagual, no município de Corinto.',
    'Em 16 de novembro de 1929 o navio Rakuyo Maru atracou em Buenaventura com as cinco primeiras famílias -- Emura, Kuratomi, Nakamura, Nikaido e Yoshioka --, vinte e cinco pessoas ao todo. Um dos requisitos do programa era que o chefe de cada família fosse agricultor. Até 1935 chegaram outras famílias, até somar cerca de vinte em El Jagual, onde plantaram feijão. Não eram viajantes: vinham para ficar e trabalhar a terra.',
    'A Segunda Guerra Mundial mudou o rumo delas. Quando a Colômbia rompeu relações com os países do Eixo, vários imigrantes japoneses foram detidos, e o Hotel Sabaneta, em Fusagasugá, virou um centro de reclusão para cidadãos japoneses, alemães e italianos. Os japoneses foram os últimos a sair, em 6 de setembro de 1945. Depois, a colônia de El Jagual se dispersou: as famílias se espalharam por Santander de Quilichao, Palmira, Florida, Miranda e Cartago -- a cidade da foto, com sua estrada de terra e a cordilheira ao fundo --, onde continuaram plantando feijão, milho, sorgo e soja. Hoje há associações colombo-japonesas em Cali, Bogotá e Barranquilla, e em 2007 o diretor Carlos Palau contou essa história no filme “El sueño del paraíso”.',
    'O que trouxe aquelas famílias não foi uma campanha nem uma rota comercial: foi um livro que descrevia um vale verde, e a decisão de ir cultivá-lo. O Boogaloo faz o caminho inverso: traz para Nagoia a cozinha desse mesmo lado da Colômbia, com arepas feitas à mão e café de encosta. Se quiser provar o que se come na terra que encantou Takeshima, esperamos você no Boogaloo.',
  ],
};

const STORY12_PARRAFOS = {
  es: [
    'La masa se extiende fina, casi nada, y se hornea. Encima, otra capa igual de fina. Entre las dos, arequipe, apenas. Así hasta que ya no se cuentan las capas -- por eso el nombre, milhojas, mil hojas, aunque nadie las haya contado nunca una por una.',
    'En Japón hay otra costumbre de contar sin contar: las mil grullas, senbazuru. Papel doblado, una grulla a la vez, muchas veces por muchas manos distintas a lo largo de semanas, hasta llegar a un número que tampoco se mira de cerca. Se hace por un deseo -- una salud que vuelve, una paz, un regreso. Kawabata tomó esa imagen, una vez, para el título de una de sus novelas: algo hecho de mil partes pequeñas y frágiles que, juntas, se vuelven una sola cosa que se puede ofrecer.',
    'Ninguna hoja de masa, sola, sostiene nada. Ninguna grulla, sola, sostiene nada frente al viento. Pero mil, dobladas o apiladas una por una, sin prisa, sostienen algo: una ofrenda, un postre, una mesa.',
    'El "mil" en los dos casos no es un número -- es una manera de decir "más de lo que se puede mirar y contar", hecho despacio, hoja por hoja, grulla por grulla, por una mano que no se apura.',
    'En Boogaloo la milhojas de arequipe todavía se hace así, capa por capa, sin apurar el arequipe entre una y otra. La próxima vez que la pida, cuente cuántas capas se rompen antes de llegar al fondo. Lo esperamos en Boogaloo para que lo compruebe usted mismo.',
  ],
  en: [
    'The dough is rolled out thin, almost nothing, and baked. On top, another layer just as thin. Between the two, arequipe, barely. This goes on until the layers are no longer counted -- which is where the name comes from, milhojas, a thousand leaves, though no one has ever counted them one by one.',
    'Japan has another custom of counting without counting: the thousand cranes, senbazuru. Paper folded, one crane at a time, often by many different hands over the course of weeks, until reaching a number that is also never looked at too closely. It is done for a wish -- a health that returns, a peace, a homecoming. Kawabata once borrowed that image for the title of one of his novels: something made of a thousand small, fragile parts that, together, become a single thing that can be offered.',
    'No single leaf of dough, alone, holds anything up. No single crane, alone, holds up against the wind. But a thousand, folded or stacked one at a time, without hurry, hold something: an offering, a dessert, a table.',
    'The "thousand" in both cases is not a number -- it is a way of saying "more than can be looked at and counted," made slowly, leaf by leaf, crane by crane, by a hand that does not rush.',
    "At Boogaloo the arequipe milhojas is still made this way, layer by layer, without rushing the arequipe between one and the next. Next time you order it, count how many layers break before you reach the bottom. We're waiting for you at Boogaloo, so you can find out for yourself.",
  ],
  ja: [
    '生地は薄く、ほとんど何もないくらいに薄く伸ばされ、焼かれる。その上に、同じくらい薄い生地がもう一枚重なる。二枚の間には、ほんのわずかなアレキペ（コロンビア風キャラメルクリーム）。これが繰り返され、やがて層の数を数えなくなる――その名の由来も、ミルオハス、千の葉という意味だが、実際に一枚ずつ数えた人はいない。',
    '日本にも、数えずに数える習慣がある。千羽鶴だ。紙を折る、一羽ずつ。何週間もかけて、何人もの違う手によって折られることも多く、やがて近くで見ることさえしない数に達する。願いのために折られる――治る健康、平和、無事な帰り。川端康成はかつて、その姿を自身の小説の題名に借りた。千の小さく脆いものが、集まって、ひとつの差し出せるものになる――そのイメージに惹かれたのだ。',
    '一枚だけの生地は、何も支えられない。一羽だけの鶴は、風の前では何も支えられない。しかし千、折られたもの、あるいは重ねられたものが、急がずに積み重なれば、何かを支える――捧げもの、デザート、一つの卓を。',
    'どちらの場合も「千」は数字ではない。「見て数えられる以上のもの」を言うための言い方であり、急がない手によって、一枚ずつ、一羽ずつ、ゆっくりと作られたものだ。',
    'Boogalooのアレキペ・ミルオハスも、今もそうして作られている。一枚ずつ重ね、アレキペを急がずに広げながら。次に注文するときは、底に着くまでに何層が崩れるか数えてみてほしい。それを自分で確かめに、ぜひBoogalooへ。',
  ],
  pt: [
    'A massa é esticada fina, quase nada, e assada. Por cima, outra camada igualmente fina. Entre as duas, arequipe, só um pouco. Isso se repete até que as camadas já não se contam -- daí o nome, milhojas, mil folhas, embora ninguém jamais as tenha contado uma por uma.',
    'No Japão existe outro costume de contar sem contar: os mil grous de papel, senbazuru. Papel dobrado, um grou por vez, muitas vezes por mãos diferentes ao longo de semanas, até chegar a um número que também não se olha de perto. Faz-se por um desejo -- uma saúde que volta, uma paz, um retorno. Kawabata tomou essa imagem, uma vez, para o título de um de seus romances: algo feito de mil partes pequenas e frágeis que, juntas, se tornam uma única coisa que se pode oferecer.',
    'Nenhuma folha de massa, sozinha, sustenta nada. Nenhum grou, sozinho, resiste ao vento. Mas mil, dobrados ou empilhados um a um, sem pressa, sustentam algo: uma oferenda, um doce, uma mesa.',
    'O "mil", nos dois casos, não é um número -- é uma forma de dizer "mais do que se pode olhar e contar", feito devagar, folha por folha, grou por grou, por uma mão que não se apressa.',
    'No Boogaloo, a milhojas de arequipe ainda é feita assim, camada por camada, sem apressar o arequipe entre uma e outra. Na próxima vez que pedir, conte quantas camadas se quebram antes de chegar ao fundo. Esperamos por você no Boogaloo, para que descubra por si mesmo.',
  ],
};

const STORY13_PARRAFOS = {
  es: [
    'Hay platos que no se piden cuando ya se tiene hambre, sino antes. El sancocho colombiano es uno: una olla grande, carne en trozos, plátano, yuca, papa y mazorca, todo cociéndose a fuego bajo durante horas hasta que el caldo se vuelve espeso y los sabores dejan de ser separados. Nadie lo apura, y por eso sabe como sabe.',
    'En Japón existe una idea hermana: el nabe (鍋), la olla que se pone en el centro de la mesa. Cada quien se sirve del mismo caldo, y la olla sigue hirviendo mientras se conversa. En los días fríos de diciembre, cualquier casa de Nagoya conoce ese vapor sobre la mesa.',
    'En los dos casos, el plato no es solo lo que hay dentro de la olla, sino la espera y la compañía alrededor. Una olla compartida avisa de antemano que la comida va a ser un rato largo, no una parada rápida.',
    'En Boogaloo todo se prepara fresco, y los platos fuertes como el sancocho y la bandeja paisa llevan su tiempo. Por eso le pedimos que los encargue con antelación: así los cocinamos justo para su mesa, y el servicio es más rápido cuando usted llega.',
    'Si viene con amigos o en familia, elijan juntos lo que van a comer y avísenos. Lo esperamos en Boogaloo con la olla lista y la mesa puesta.',
  ],
  en: [
    'Some dishes are not ordered when you are already hungry, but before. Colombian sancocho is one of them: a big pot, chunks of meat, plantain, yuca, potato and corn on the cob, all simmering on low heat for hours until the broth turns thick and the flavors stop being separate. Nobody rushes it, and that is why it tastes the way it does.',
    'Japan has a sister idea: nabe (鍋), the pot set in the middle of the table. Everyone serves themselves from the same broth, and the pot keeps simmering while people talk. On the cold days of December, every home in Nagoya knows that steam over the table.',
    'In both cases, the dish is not only what is inside the pot, but the wait and the company around it. A shared pot announces in advance that the meal will be a long one, not a quick stop.',
    'At Boogaloo everything is prepared fresh, and main dishes like sancocho and bandeja paisa take their time. That is why we ask you to order them in advance: we cook them just for your table, and service is faster when you arrive.',
    'If you come with friends or family, choose together what you will eat and let us know. We are waiting for you at Boogaloo with the pot ready and the table set.',
  ],
  ja: [
    'お腹がすいてから頼むのではなく、その前に頼む料理があります。コロンビアのサンコーチョはそのひとつ。大きな鍋に、大きく切った肉、プラタノ（調理用バナナ）、ユカ、じゃがいも、とうもろこしを入れ、弱火で何時間も煮込みます。スープがとろりとするころには、それぞれの味の境目がなくなっています。誰も急がない。だから、あの味になるのです。',
    '日本にも、よく似た考え方があります。食卓の真ん中に置かれる鍋です。同じスープを皆で分け合い、話をしている間も鍋はぐつぐつと煮えています。十二月の寒い日、名古屋のどの家庭にも、食卓にのぼるあの湯気があるでしょう。',
    'どちらも、料理は鍋の中身だけではなく、待つ時間とまわりにいる人たちのことです。分け合う鍋は、食事がゆっくりした時間になることを、あらかじめ教えてくれます。',
    'Boogalooでは、すべてのお料理を新鮮な食材でつくっています。サンコーチョやバンデハ・パイサのようなメイン料理は、じっくり時間がかかります。だから、事前のご注文をお願いしています。お客様のテーブルに合わせて仕上げるので、ご来店のときにはスムーズにお出しできます。',
    'ご友人やご家族とお越しの際は、何を食べるか一緒に決めて、お知らせください。鍋の準備をして、テーブルを整えてお待ちしています。',
  ],
  pt: [
    'Há pratos que não se pedem quando já se está com fome, mas antes. O sancocho colombiano é um deles: uma panela grande, carne em pedaços, banana-da-terra, mandioca, batata e espiga de milho, tudo cozinhando em fogo baixo por horas, até que o caldo fique espesso e os sabores deixem de ser separados. Ninguém apressa, e é por isso que tem o sabor que tem.',
    'No Japão existe uma ideia irmã: o nabe (鍋), a panela colocada no meio da mesa. Cada um se serve do mesmo caldo, e a panela continua fervendo enquanto se conversa. Nos dias frios de dezembro, toda casa de Nagoya conhece esse vapor sobre a mesa.',
    'Nos dois casos, o prato não é só o que está dentro da panela, mas a espera e a companhia ao redor. Uma panela compartilhada avisa de antemão que a refeição vai ser demorada, e não uma parada rápida.',
    'No Boogaloo tudo é preparado na hora, e os pratos principais como o sancocho e a bandeja paisa levam o seu tempo. Por isso pedimos que os encomende com antecedência: assim cozinhamos justo para a sua mesa, e o serviço é mais rápido quando você chega.',
    'Se vier com amigos ou em família, escolham juntos o que vão comer e nos avisem. Esperamos por vocês no Boogaloo, com a panela pronta e a mesa posta.',
  ],
};

const STORIES = [
  {
    key: 'story1',
    date: '2026-09-08',
    parrafos: STORY1_PARRAFOS,
    titleKey: 'blogStory1Title',
    color: 'red',
    image: 'img/blog/tolima-valle.jpg',
    imageAlt: 'Valle visto desde una montaña del Tolima, Colombia',
    credit: null,
  },
  {
    key: 'story2',
    date: '2026-09-08',
    parrafos: STORY2_PARRAFOS,
    titleKey: 'blogStory2Title',
    color: 'blue',
    image: 'img/blog/tolima-mirador.jpg',
    imageAlt: 'Mirador con mesa y sillas en las montañas del Tolima, Colombia',
    credit: null,
  },
  {
    key: 'story3',
    date: '2026-09-09',
    parrafos: STORY3_PARRAFOS,
    titleKey: 'blogStory3Title',
    color: 'gold',
    image: 'img/blog/tolima-arcoiris.jpg',
    imageAlt: 'Arcoíris sobre las montañas verdes del Tolima, Colombia',
    credit: null,
  },
  {
    key: 'story4',
    date: '2026-09-11',
    parrafos: STORY4_PARRAFOS,
    titleKey: 'blogStory4Title',
    color: 'red',
    image: 'img/blog/tolima-aguacates.jpg',
    imageAlt: 'Cosecha de aguacates apilados en un almacén, Tolima, Colombia',
    credit: null,
  },
  {
    key: 'story5',
    date: '2026-09-14',
    parrafos: STORY5_PARRAFOS,
    titleKey: 'blogStory5Title',
    color: 'blue',
    image: 'img/blog/tolima-reserva-falan.jpg',
    imageAlt: 'Letrero de entrada de la Reserva Natural Ciudad Perdida de Falan, Tolima, Colombia',
    credit: null,
  },
  {
    key: 'story6',
    date: '2026-09-16',
    parrafos: STORY6_PARRAFOS,
    titleKey: 'blogStory6Title',
    color: 'gold',
    image: 'img/blog/catedral-plaza.jpg',
    imageAlt: 'Catedral con dos torres en una plaza principal de Colombia',
    credit: null,
  },
  {
    key: 'story7',
    date: '2026-09-19',
    parrafos: STORY7_PARRAFOS,
    titleKey: 'blogStory7Title',
    color: 'red',
    image: 'img/blog/tolima-ladera.jpg',
    imageAlt: 'Ladera verde con plantas de hojas rojizas al atardecer, Tolima, Colombia',
    credit: null,
  },
  {
    key: 'story8',
    date: '2026-10-07',
    parrafos: STORY8_PARRAFOS,
    titleKey: 'blogStory8Title',
    color: 'blue',
    image: 'img/blog/tolima-valle-nubes.jpg',
    imageAlt: 'Vista desde lo alto de una montaña hacia un valle con un río y nubes, Colombia',
    credit: null,
  },
  {
    key: 'story9',
    date: '2026-10-09',
    parrafos: STORY9_PARRAFOS,
    titleKey: 'blogStory9Title',
    color: 'gold',
    image: 'img/blog/raquira-ceramica.jpg',
    imageAlt: 'Manos de un artesano moldeando barro en un torno, Ráquira, Boyacá, Colombia',
    credit: { name: 'Daniela Quintana', url: 'https://www.pexels.com/@daniela-quintana-75707103/', source: 'Pexels' },
  },  {
    key: 'story10',
    date: '2026-10-19',
    parrafos: STORY10_PARRAFOS,
    titleKey: 'blogStory10Title',
    color: 'red',
    image: 'img/blog/caicedonia-cafe.jpg',
    imageAlt: 'Un cafetero sirve café de una jarra de metal en un pocillo, entre las matas de café, Caicedonia, Valle del Cauca, Colombia',
    credit: { name: 'Loguista_', url: 'https://www.pexels.com/@loguista_-47134893/', source: 'Pexels' },
  },
  {
    key: 'story11',
    date: '2026-11-12',
    parrafos: STORY11_PARRAFOS,
    titleKey: 'blogStory11Title',
    color: 'blue',
    image: 'img/blog/cartago-camino-rural.jpg',
    imageAlt: 'Camino rural junto a un campo en Cartago, Valle del Cauca, Colombia, con la cordillera al fondo',
    credit: { name: 'Stroessner', url: 'https://www.pexels.com/@edgares26/', source: 'Pexels' },
  },
  {
    key: 'story12',
    date: '2026-11-19',
    parrafos: STORY12_PARRAFOS,
    titleKey: 'blogStory12Title',
    color: 'gold',
    image: 'img/platos/postre-milhojas.jpg',
    imageAlt: 'Primer plano de la milhojas de arequipe de Boogaloo, capas de hojaldre y arequipe',
    credit: null,
  },
  {
    key: 'story13',
    date: '2026-11-30',
    parrafos: STORY13_PARRAFOS,
    titleKey: 'blogStory13Title',
    color: 'red',
    image: 'img/platos/bandeja-paisa.jpg',
    imageAlt: 'La bandeja paisa de Boogaloo servida en un solo plato con frijoles, arroz, carne, chorizo, huevo y aguacate',
    credit: null,
  },
];

function ctaRowHtml(idPrefix) {
  return `
    <div class="blog-cta-row">
      <a class="primary-btn" href="reserva.html" id="${idPrefix}-cta-reserve"></a>
      <a class="ghost-btn" href="index.html" id="${idPrefix}-cta-menu"></a>
    </div>
  `;
}

function creditHtml(credit) {
  if (!credit) return '';
  return `<figcaption>Foto: <a href="${credit.url}" target="_blank" rel="noopener">${credit.name}</a> / ${credit.source}</figcaption>`;
}

// ---------------- Render con URL por post + carga perezosa ----------------
// El blog completo se sigue viendo en blog.html, pero cada post tiene su
// propia URL para compartir (blog.html#storyN): al abrirla se garantiza que
// ese post esté renderizado (aunque sea viejo y aún no le tocara cargar) y la
// página baja directo a él. Sin ancla, solo se renderiza un primer lote y el
// resto entra solo, en lotes, a medida que se hace scroll.
const PAGE_SIZE = 3;
const ORDERED_STORIES = STORIES.slice().reverse(); // más nueva primero, orden fijo
let renderedCount = 0;
let loadMoreObserver = null;

function hashStoryKey() {
  const raw = (location.hash || '').replace('#', '');
  return ORDERED_STORIES.some((s) => s.key === raw) ? raw : null;
}

function postHtml(story) {
  const idPrefix = `blog-${story.key}`;
  return `
    <article class="ab-section blog-post blog-post-${story.color}" data-reveal id="${idPrefix}">
      <h2 id="${idPrefix}-title" class="blog-post-title"></h2>
      <p class="blog-byline" id="${idPrefix}-byline"></p>
      <button type="button" class="blog-share-btn" id="${idPrefix}-share" data-key="${story.key}"></button>
      <figure class="blog-post-figure">
        <img src="${story.image}" alt="${story.imageAlt}" loading="lazy" />
        ${creditHtml(story.credit)}
      </figure>
      <div class="blog-post-body" id="${idPrefix}-body"></div>
    </article>
  `;
}

function formatStoryDate(iso, lang) {
  const [y, m, d] = iso.split('-').map(Number);
  const locale = { es: 'es', en: 'en-US', ja: 'ja-JP', pt: 'pt-BR' }[lang] || 'es';
  return new Date(y, m - 1, d).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
}

function applyStaticI18nToStory({ key, parrafos, titleKey, date }) {
  const lang = STORY1_PARRAFOS[I18n.lang] ? I18n.lang : 'es';
  const idPrefix = `blog-${key}`;
  const titleEl = document.getElementById(`${idPrefix}-title`);
  if (titleEl) titleEl.textContent = I18n.t(titleKey);
  const bylineEl = document.getElementById(`${idPrefix}-byline`);
  if (bylineEl) bylineEl.textContent = '— Joseph de Boogaloo' + (date ? ' · ' + formatStoryDate(date, lang) : '');
  const shareBtn = document.getElementById(`${idPrefix}-share`);
  if (shareBtn) shareBtn.textContent = I18n.t('blogShareLabel');
  const body = document.getElementById(`${idPrefix}-body`);
  if (!body) return;
  body.innerHTML = parrafos[lang].map((p) => `<p>${p}</p>`).join('') + ctaRowHtml(idPrefix);
  document.getElementById(`${idPrefix}-cta-reserve`).textContent = I18n.t('gateReserveBtn');
  document.getElementById(`${idPrefix}-cta-menu`).textContent = I18n.t('abVerMenuBtn');
}

// ---------------- Compartir (enlace, Facebook, Instagram) ----------------
// Instagram no tiene URL de "compartir" para la web: el estándar es subir una
// imagen. Se genera en un canvas con el formato oficial (post 4:5 = 1080x1350,
// historia 9:16 = 1080x1920), se descarga y se copia el texto de la publicación.
// Facebook sí acepta un enlace (sharer.php).

const STORY_COLORS = { red: '#ce1126', blue: '#003893', gold: '#a8701c' };

function storyUrl(key) {
  return `${location.origin}${location.pathname}#${key}`;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function wrapLines(ctx, text, maxWidth) {
  // Parte por palabras; si no hay espacios (japonés) parte por caracteres.
  const tokens = /\s/.test(text) ? text.split(/(\s+)/) : Array.from(text);
  const lines = [];
  let line = '';
  tokens.forEach((t) => {
    if (ctx.measureText(line + t).width > maxWidth && line.trim()) {
      lines.push(line.trim());
      line = t.trim() ? t : '';
    } else {
      line += t;
    }
  });
  if (line.trim()) lines.push(line.trim());
  return lines;
}

async function makeShareImage(story, W, H) {
  const lang = STORY1_PARRAFOS[I18n.lang] ? I18n.lang : 'es';
  const color = STORY_COLORS[story.color] || '#003893';
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const font = '"Helvetica Neue", Arial, "Hiragino Sans", "Noto Sans JP", sans-serif';

  ctx.fillStyle = '#fbf7ef';
  ctx.fillRect(0, 0, W, H);

  // Franja de bandera colombiana arriba
  const bandH = 16;
  ctx.fillStyle = '#ffcd00'; ctx.fillRect(0, 0, W / 2, bandH);
  ctx.fillStyle = '#003893'; ctx.fillRect(W / 2, 0, W / 4, bandH);
  ctx.fillStyle = '#ce1126'; ctx.fillRect(W * 0.75, 0, W / 4, bandH);

  // Foto (cover) en la parte superior
  const photoTop = bandH;
  const photoH = Math.round(H * (H > 1500 ? 0.5 : 0.56));
  const photo = await loadImage(story.image);
  const scale = Math.max(W / photo.width, photoH / photo.height);
  const dw = photo.width * scale, dh = photo.height * scale;
  ctx.save();
  ctx.beginPath(); ctx.rect(0, photoTop, W, photoH); ctx.clip();
  ctx.drawImage(photo, (W - dw) / 2, photoTop + (photoH - dh) / 2, dw, dh);
  ctx.restore();

  // Título
  const pad = 72;
  let y = photoTop + photoH + 40;
  ctx.fillStyle = color;
  ctx.textBaseline = 'top';
  let size = 76;
  let lines;
  do {
    ctx.font = `800 ${size}px ${font}`;
    lines = wrapLines(ctx, I18n.t(story.titleKey), W - pad * 2);
    size -= 4;
  } while (lines.length > 3 && size > 44);
  const lh = (size + 4) * 1.18;
  lines.forEach((l) => { ctx.fillText(l, pad, y); y += lh; });

  // Firma + fecha
  y += 10;
  ctx.fillStyle = '#6b5f57';
  ctx.font = `italic 34px ${font}`;
  ctx.fillText('— Joseph de Boogaloo' + (story.date ? ' · ' + formatStoryDate(story.date, lang) : ''), pad, y);

  // Pie: logo + dominio
  const logo = await loadImage('img/logo/logo-web.png').catch(() => null);
  const footY = H - 130;
  if (logo) {
    const lh2 = 90, lw2 = logo.width * (lh2 / logo.height);
    ctx.drawImage(logo, pad, footY, lw2, lh2);
  }
  ctx.fillStyle = color;
  ctx.font = `700 40px ${font}`;
  ctx.textAlign = 'right';
  ctx.fillText('boogaloo.cafe', W - pad, footY + 24);
  ctx.textAlign = 'left';

  return new Promise((res) => canvas.toBlob(res, 'image/png'));
}

function buildCaption(story) {
  const lang = STORY1_PARRAFOS[I18n.lang] ? I18n.lang : 'es';
  const first = story.parrafos[lang][0];
  const excerpt = first.length > 220 ? first.slice(0, 220).replace(/\s+\S*$/, '') + '…' : first;
  return `${I18n.t(story.titleKey)}\n\n${excerpt}\n\n${I18n.t('blogShareCaptionRead')}\n\n#Boogaloo #Nagoya #Colombia #ComidaColombiana #カフェ #名古屋`;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    return false;
  }
}

function downloadBlob(blob, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

const shareModal = document.getElementById('share-modal');
const shareModalBody = document.getElementById('share-modal-body');
shareModal.addEventListener('click', (e) => {
  if (e.target === shareModal) shareModal.classList.remove('open');
});

let lastSelection = '';

function storySentences(story) {
  const lang = STORY1_PARRAFOS[I18n.lang] ? I18n.lang : 'es';
  return story.parrafos[lang]
    .join(' ')
    .split(/(?<=[.!?。])\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 40 && s.length <= 200);
}

// X cuenta cada enlace como 23 caracteres, sin importar su largo real.
const X_LIMIT = 280;
const X_URL_LEN = 23;

function openShareModal(key) {
  const story = STORIES.find((s) => s.key === key);
  if (!story) return;
  shareModalBody.innerHTML = `
    <h2>${I18n.t('blogShareModalTitle')}</h2>
    <p class="subt">${I18n.t(story.titleKey)}</p>
    <div class="share-options">
      <button class="ghost-btn" data-share="link" type="button">${I18n.t('blogShareCopyLink')}</button>
      <button class="ghost-btn" data-share="facebook" type="button">${I18n.t('blogShareFacebook')}</button>
      <button class="ghost-btn" data-share="ig-post" type="button">${I18n.t('blogShareInstagramPost')}</button>
      <button class="ghost-btn" data-share="ig-story" type="button">${I18n.t('blogShareInstagramStory')}</button>
    </div>
    <p class="subt" style="margin-top:12px;">${I18n.t('blogShareInstagramNote')}</p>
    <h3 style="margin:14px 0 6px; font-size:0.95rem;">${I18n.t('blogShareXTitle')}</h3>
    <textarea id="share-x-text" rows="4" style="width:100%; padding:10px; border-radius:10px; border:1px solid var(--border); font:inherit;"></textarea>
    <div class="subt" id="share-x-count" style="margin:4px 0 8px;"></div>
    <div class="share-options">
      <button class="ghost-btn" data-share="x-next" type="button">${I18n.t('blogShareXNext')}</button>
      <button class="primary-btn" data-share="x-post" type="button">${I18n.t('blogShareXPost')}</button>
    </div>
    <p class="subt" style="margin-top:8px;">${I18n.t('blogShareXHint')}</p>
    <button class="link-btn" data-share="close" type="button" style="width:100%;">${I18n.t('blogShareClose')}</button>
  `;
  shareModal.classList.add('open');

  const sentences = storySentences(story);
  let sIdx = 0;
  const xText = document.getElementById('share-x-text');
  const xCount = document.getElementById('share-x-count');
  const updateXCount = () => {
    const left = X_LIMIT - X_URL_LEN - 1 - xText.value.length;
    xCount.textContent = left + ' / ' + (X_LIMIT - X_URL_LEN - 1);
    xCount.style.color = left < 0 ? 'var(--co-red)' : '';
  };
  xText.value = lastSelection ? '\u201c' + lastSelection.slice(0, 230) + '\u201d' : sentences.length ? '\u201c' + sentences[0] + '\u201d' : I18n.t(story.titleKey);
  xText.addEventListener('input', updateXCount);
  updateXCount();

  shareModalBody.onclick = async (e) => {
    const btn = e.target.closest('[data-share]');
    if (!btn) return;
    const kind = btn.dataset.share;
    const original = btn.textContent;
    if (kind === 'close') return shareModal.classList.remove('open');
    if (kind === 'x-next') {
      if (sentences.length) {
        sIdx = (sIdx + 1) % sentences.length;
        xText.value = '\u201c' + sentences[sIdx] + '\u201d';
        updateXCount();
      }
      return;
    }
    if (kind === 'x-post') {
      window.open(
        'https://twitter.com/intent/tweet?text=' + encodeURIComponent(xText.value.trim()) + '&url=' + encodeURIComponent(storyUrl(key)),
        '_blank',
        'noopener,width=600,height=500'
      );
      return;
    }
    if (kind === 'link') {
      const ok = await copyText(storyUrl(key));
      if (!ok) window.prompt(I18n.t('blogShareLabel'), storyUrl(key));
      btn.textContent = I18n.t('blogShareCopied');
    } else if (kind === 'facebook') {
      window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(storyUrl(key)), '_blank', 'noopener,width=640,height=560');
    } else {
      const [w, h] = kind === 'ig-story' ? [1080, 1920] : [1080, 1350];
      btn.disabled = true;
      try {
        const blob = await makeShareImage(story, w, h);
        const caption = buildCaption(story);
        const file = new File([blob], `boogaloo-${key}-${w}x${h}.png`, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], text: caption }).catch(() => {});
        } else {
          downloadBlob(blob, file.name);
          await copyText(caption);
        }
        btn.textContent = I18n.t('blogShareCopied');
      } catch (err) {
        alert(err.message);
      }
      btn.disabled = false;
    }
    setTimeout(() => { btn.textContent = original; }, 1800);
  };
}

function setupShareButtons(stories) {
  stories.forEach(({ key }) => {
    const btn = document.getElementById(`blog-${key}-share`);
    if (!btn) return;
    // La selección se toma antes del clic: así se conserva la frase elegida.
    btn.addEventListener('mousedown', () => {
      lastSelection = (window.getSelection().toString() || '').trim();
    });
    btn.addEventListener('click', () => {
      openShareModal(key);
      lastSelection = '';
    });
  });
}

function updateSentinel() {
  const sentinel = document.getElementById('blog-load-sentinel');
  if (!sentinel) return;
  if (renderedCount >= ORDERED_STORIES.length) {
    if (loadMoreObserver) loadMoreObserver.disconnect();
    sentinel.style.display = 'none';
  }
}

function renderMore(count) {
  const mount = document.getElementById('blog-posts-mount');
  if (!mount) return;
  const next = ORDERED_STORIES.slice(renderedCount, renderedCount + count);
  if (!next.length) return;
  mount.insertAdjacentHTML('beforeend', next.map(postHtml).join(''));
  renderedCount += next.length;
  next.forEach(applyStaticI18nToStory);
  setupReveal();
  setupShareButtons(next);
  updateSentinel();
}

function setupLazyLoad() {
  const sentinel = document.getElementById('blog-load-sentinel');
  if (!sentinel || !('IntersectionObserver' in window)) {
    // Sin soporte: no tiene sentido paginar, se muestra todo de una vez.
    renderMore(ORDERED_STORIES.length);
    return;
  }
  loadMoreObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) renderMore(PAGE_SIZE);
      });
    },
    { rootMargin: '400px' }
  );
  loadMoreObserver.observe(sentinel);
}

// ---------------- Idioma ----------------

function renderHistorias() {
  // Solo actualiza los posts ya renderizados -- no vuelve a crear el DOM,
  // para no perder el estado ab-visible de los que ya se revelaron.
  ORDERED_STORIES.slice(0, renderedCount).forEach(applyStaticI18nToStory);
}

function applyStaticI18n() {
  applyLayoutI18n();
  document.getElementById('page-subtitle').textContent = I18n.t('blogPageLabel');
  document.getElementById('blog-hero-title').textContent = I18n.t('blogHeroTitle');
  document.getElementById('blog-menu-link').textContent = I18n.t('abVerMenuBtn');
  renderHistorias();
}

function onLangChange() {
  applyStaticI18n();
}

renderSiteHeader(`
  <span id="lang-select-slot"></span>
  <a class="cart-btn" href="index.html" id="blog-menu-link" style="text-decoration:none;"></a>
`);
renderSiteFooter();
renderLangSelect(document.getElementById('lang-select-slot'));

// Si la URL trae #storyN, ese post entra sí o sí en el primer lote (aunque
// sea viejo), y la página baja directo a él.
const targetKey = hashStoryKey();
const targetIndex = targetKey ? ORDERED_STORIES.findIndex((s) => s.key === targetKey) : -1;
const firstBatch = targetIndex === -1 ? PAGE_SIZE : Math.max(PAGE_SIZE, targetIndex + 1);
renderMore(firstBatch);
applyStaticI18n();
setupLazyLoad();
setupReveal();
if (targetKey) {
  const el = document.getElementById(`blog-${targetKey}`);
  if (el) el.scrollIntoView({ block: 'start' });
}
