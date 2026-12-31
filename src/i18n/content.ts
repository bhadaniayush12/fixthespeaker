import type { SupportedLang } from './ui';

export interface FAQItem {
  q: string;
  a: string;
}

export interface SEOContent {
  title: string;
  description: string;
  keywords: string[];
  canonicalPath: string;
  articleHeading: string;
  articleIntro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    listType?: 'ul' | 'ol';
    listItems?: string[];
  }[];
  faqs: FAQItem[];
}

export const seoContent: Record<SupportedLang, SEOContent> = {
  en: {
    title: 'Fix The Speaker: Water Eject Sound & Phone Speaker Cleaner',
    description:
      'Free browser tool for a muffled phone speaker: play a low-frequency water eject tone or a dust cleaner sweep through your speaker. No app to install.',
    keywords: [
      'fix the speaker',
      'how to fix the speaker on my iphone',
      'water eject',
      'clean my speaker dust',
      'water eject on iphone',
      'speaker water eject',
      'water eject sound',
      'water eject shortcut',
      'clear water from phone speaker',
      'fix muffled speaker',
      'fix crackling phone speaker',
      'speaker cleaner sound wave',
      'how to get water out of phone speaker',
    ],
    canonicalPath: '/',
    articleHeading: 'How to Fix the Speaker on Your iPhone & Android with Water Eject Sound Waves',
    articleIntro:
      'Dropped your phone in a pool, sink or bath, or got caught in heavy rain? Water sitting in the speaker grille can make the sound muffled, quiet or crackly until it dries. Fix The Speaker is a free tool that runs in your browser: it plays a low-frequency tone through your speaker, which many people use after water exposure while the phone dries. Results vary, and it cannot repair a speaker that is damaged.',
    sections: [
      {
        heading: 'What the Water Eject Tone Does',
        paragraphs: [
          'The Water Eject mode plays a low-frequency tone (165 Hz) through your speaker for 60 seconds. The speaker moves as it plays any sound, and with the grille facing down that movement can help shake loose droplets sitting in the opening.',
          'It is not a repair. It does not dry the inside of the phone, and it cannot fix a speaker that was damaged by water, a drop or wear. If the sound is still muffled once the phone is completely dry, contact the manufacturer or a repair shop. Our guide on whether water eject sounds work goes into what is and is not known.',
        ],
      },
      {
        heading: 'The Three Modes',
        paragraphs: ['The tool has three modes. Each plays a different sound through the speaker of the device you open it on:'],
        listType: 'ul',
        listItems: [
          'Water Eject: a low-frequency tone, for use after rain, a splash or a spill.',
          'Dust Cleaner: a high-frequency sweep. Lint and dust in the grille mostly come off with a soft, dry brush; the sweep is an optional extra before brushing.',
          'Speaker Test: plays a tone on the left, the right and both channels, so you can hear whether one side is quieter than the other.',
        ],
      },
      {
        heading: 'Step-by-Step Guide: How to Fix the Speaker on My iPhone or Android',
        paragraphs: [
          'Follow these steps to give the water eject tone the best chance of clearing your speaker:',
        ],
        listType: 'ol',
        listItems: [
          'Remove Protective Cases: Thick silicone or leather cases trap expelled water against the exterior speaker port. Always take off the case first.',
          'Face Speaker Grille Downward: Hold your iPhone or Android phone vertically over a soft microfiber cloth or paper towel with the bottom speaker pointing down.',
          'Turn the Volume Up: Raise the media volume, and keep the phone away from your ears while the tone plays.',
          'Start Water Eject and Let the 60-Second Cycle Finish: Tap Start Ejection and let it run. Wipe away any water, and run another cycle if the sound is still muffled.',
          'Check with Speaker Test: Once the phone is wiped dry, switch to Speaker Test and listen to each side.',
        ],
      },
      {
        heading: 'Skip the Rice, Heat and Pins',
        paragraphs: [
          'Some popular fixes do more harm than good. Apple, for example, advises against them for a wet iPhone:',
          'Do not put the phone in a bag of rice. Apple warns that small particles of rice can get into the phone and damage it.',
          'Do not dry it with a hair dryer, another heat source or compressed air.',
          'Do not push cotton swabs, paper towels, pins or needles into the speaker grille or the charging port.',
          'Instead, wipe the phone, let it dry somewhere with some airflow, and wait until it is completely dry before charging it with a cable.',
        ],
      },
      {
        heading: 'Universal Compatibility: iPhone, Samsung, Pixel, Smartwatches & Laptops',
        paragraphs: [
          'Fix The Speaker operates natively within modern web browsers using the standard HTML5 Web Audio API. It runs in any current browser with no installation:',
          'iPhone 16 / 15 / 14 / 13 / 12 / SE (iOS Safari), Samsung Galaxy S24 / S23 / A-series, Google Pixel 9 / 8 / 7, iPad, and MacBook or Windows laptop speakers. (Apple Watch cannot play web audio through its own speaker; use its built-in Water Lock.)',
        ],
      },
    ],
    faqs: [
      {
        q: 'How does the water eject sound fix the speaker on my iPhone?',
        a: 'It plays a low-frequency tone through the iPhone speaker. Many people use it after water exposure, holding the phone with the speaker facing down so the vibration can help shake out droplets in the grille. Results vary: it does not dry the inside of the phone and cannot repair a damaged speaker.',
      },
      {
        q: 'Is this water eject sound safe for my phone speakers?',
        a: '165 Hz is an ordinary bass note that phone speakers play every day in music. Keep the phone away from your ears at full volume, stop if you hear rattling or distortion, and do not use it on a speaker that is already damaged.',
      },
      {
        q: 'How long should I run the speaker water eject sound?',
        a: 'Start with one 60-second cycle. If the sound is still muffled or quiet, wipe the grille with a lint-free cloth and run another, then let the phone dry. If it stays muffled once the phone is completely dry, the problem may not be water.',
      },
      {
        q: 'How is this different from the Apple Watch water eject or Siri water eject shortcut?',
        a: 'Apple Watch has its own Water Lock feature, which plays a sound from the watch speaker; this website cannot play sound through the watch. Our tool uses a similar idea, a low tone played through the speaker, for phones, tablets and laptops in any web browser, with no shortcut or app to install.',
      },
      {
        q: 'How do I clean my speaker dust with sound?',
        a: 'Dust and lint mostly come off with a soft, dry toothbrush brushed gently over the grille. The Dust Cleaner mode plays a high-frequency sweep you can run first, but brushing does most of the work.',
      },
      {
        q: 'Why does my speaker still sound muffled after water ejection?',
        a: 'Water may still be drying, or lint or dirt may be blocking the grille. Let the device air dry in a well-ventilated area, brush the grille gently, and check with Speaker Test. If it is still muffled once fully dry, the speaker may be damaged and need a repair.',
      },
      {
        q: 'Does this tool require microphone access or record anything?',
        a: 'No. The sounds are generated on your device with the Web Audio API. The site never asks for microphone access, and nothing is recorded or uploaded.',
      },
      {
        q: 'Can I use this water eject tool on AirPods, earbuds, or Bluetooth speakers?',
        a: 'Yes, provided your browser audio output is routed to the connected Bluetooth device. Always remove earbuds from your ears before playing high-volume tones.',
      },
    ],
  },
  es: {
    title: 'Arreglar Altavoz: Expulsar Agua y Limpiar Altavoz del Móvil',
    description:
      'Herramienta gratuita en el navegador para un altavoz que suena apagado: reproduce un tono de 165 Hz para el agua o un barrido para el polvo. Sin instalar apps.',
    keywords: [
      'arreglar altavoz',
      'expulsar agua',
      'como sacar agua del altavoz de mi iphone',
      'limpiar altavoz movil',
      'sonido para expulsar agua',
      'quitar agua del altavoz',
      'atajo expulsar agua iphone',
      'altavoz movil suena bajo',
      'limpiar altavoz celular agua',
      'sonido para limpiar altavoz',
    ],
    canonicalPath: '/es',
    articleHeading: 'Cómo arreglar el altavoz de tu móvil y expulsar agua con ondas de sonido',
    articleIntro:
      '¿Se te ha caído el móvil al agua o te ha pillado la lluvia? El agua que queda en la rejilla del altavoz puede hacer que el sonido salga apagado, bajo o con chasquidos hasta que se seca. Fix The Speaker es una herramienta gratuita que funciona en el navegador: reproduce un tono de baja frecuencia por el altavoz, algo que mucha gente usa mientras el móvil se seca. Los resultados varían y no repara un altavoz dañado.',
    sections: [
      {
        heading: 'Qué hace el tono para expulsar agua',
        paragraphs: [
          'El modo Expulsar Agua reproduce un tono de baja frecuencia (165 Hz) por el altavoz durante 60 segundos. El altavoz se mueve al reproducir cualquier sonido y, con la rejilla hacia abajo, ese movimiento puede ayudar a soltar gotas que quedan en la abertura.',
          'No es una reparación. No seca el interior del teléfono y no arregla un altavoz dañado por el agua, una caída o el desgaste. Si el sonido sigue apagado cuando el móvil está completamente seco, contacta con el fabricante o con un servicio técnico.',
        ],
      },
      {
        heading: 'Los tres modos',
        paragraphs: [
          'La herramienta tiene tres modos. Cada uno reproduce un sonido distinto por el altavoz del dispositivo en el que la abres:',
        ],
        listType: 'ul',
        listItems: [
          'Modo Expulsar Agua (165 Hz, tono grave): para usar después de lluvia, salpicaduras o un derrame.',
          'Modo Limpiar Polvo (barrido agudo de unos 2,4 a 14,5 kHz): la pelusa y el polvo de la rejilla suelen salir con un cepillo suave y seco; el barrido es un extra opcional antes de cepillar.',
          'Modo Prueba de Altavoz (Estéreo): reproduce un tono en el canal izquierdo, en el derecho y en ambos, para que oigas si un lado suena más bajo que el otro.',
        ],
      },
      {
        heading: 'Paso a paso para arreglar el altavoz mojado de tu iPhone o Android',
        paragraphs: [
          'Sigue estos pasos:',
        ],
        listType: 'ol',
        listItems: [
          'Quita la funda: Las fundas retienen el agua expulsada contra el borde del altavoz.',
          'Coloca el altavoz hacia abajo: Sujeta el teléfono en posición vertical sobre un paño seco o toalla de papel.',
          'Sube el volumen: sube el volumen multimedia y mantén el móvil lejos de los oídos mientras suena el tono.',
          'Pulsa Iniciar Expulsión y deja que termine el ciclo de 60 segundos: seca las gotas y repite si el sonido sigue apagado.',
          'Comprueba con la Prueba de Altavoz: cuando el móvil esté seco, escucha cada lado.',
        ],
      },
      {
        heading: 'Por qué no debes meter el móvil en arroz ni usar secadores',
        paragraphs: [
          'Algunos remedios populares hacen más mal que bien. Apple, por ejemplo, los desaconseja para un iPhone mojado:',
          'No metas el móvil en una bolsa de arroz. Apple advierte que pequeñas partículas de arroz pueden entrar en el teléfono y dañarlo.',
          'No lo seques con un secador de pelo, otra fuente de calor ni aire comprimido. No introduzcas bastoncillos, papel, alfileres ni agujas en la rejilla del altavoz ni en el puerto de carga.',
          'En su lugar, sécalo por fuera, déjalo secar en un lugar con algo de ventilación y espera a que esté completamente seco antes de cargarlo con cable.',
        ],
      },
      {
        heading: 'Compatibilidad universal: iPhone, Samsung, Xiaomi, Smartwatches y Portátiles',
        paragraphs: [
          'Fix The Speaker funciona directamente en el navegador mediante la API estándar Web Audio de HTML5. Funciona en iPhone 16/15/14/13/12/SE (Safari), Samsung Galaxy, Google Pixel, Xiaomi, iPad y altavoces de portátiles. (El Apple Watch no puede reproducir audio web por su altavoz; usa su función integrada «Water Lock».)',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cómo funciona el sonido para expulsar agua del altavoz?',
        a: 'Reproduce un tono de baja frecuencia por el altavoz. Mucha gente lo usa después de que entre agua, con el altavoz hacia abajo para que la vibración ayude a soltar gotas de la rejilla. Los resultados varían: no seca el interior del teléfono ni repara un altavoz dañado.',
      },
      {
        q: '¿Es seguro usar este tono en mi iPhone o Android?',
        a: '165 Hz es una nota grave normal que los altavoces del móvil reproducen a diario con la música. Mantén el teléfono lejos de los oídos, detente si oyes distorsión y no lo uses en un altavoz ya dañado.',
      },
      {
        q: '¿Cuántas veces debo reproducir el sonido?',
        a: 'Empieza con un ciclo de 60 segundos. Si el sonido sigue bajo o apagado, seca la rejilla con un paño sin pelusa y repite; luego deja secar el móvil. Si sigue apagado cuando está completamente seco, puede que el problema no sea el agua.',
      },
      {
        q: '¿Es igual que el atajo expulsar agua de Siri o Apple Watch?',
        a: 'Se basa en una idea parecida (un tono grave a todo volumen), pero para móviles, tabletas y portátiles desde el navegador. El Apple Watch usa su propia función «Water Lock»; esta web no puede reproducir sonido en el reloj.',
      },
      {
        q: '¿Cómo limpio el polvo del altavoz con sonido?',
        a: 'El polvo y la pelusa suelen salir con un cepillo de dientes suave y seco pasado con cuidado por la rejilla. El modo Limpiar Polvo reproduce un barrido agudo que puedes usar antes, pero el cepillo hace casi todo el trabajo.',
      },
      {
        q: '¿Se necesita descargar alguna app o dar permisos de micrófono?',
        a: 'No. Funciona 100% online en cualquier navegador (Safari, Chrome, Firefox) sin descargas, sin registros y sin acceso al micrófono.',
      },
    ],
  },
  ja: {
    title: 'Fix The Speaker: スピーカーの水抜き音 & ホコリ掃除ツール',
    description:
      'iPhone・Android対応の無料スピーカー水抜きツール。165Hzの低い音と、ホコリ掃除用の高音スイープをブラウザから再生します。アプリ不要。',
    keywords: [
      'スピーカー 水抜き',
      'スピーカー 水抜き 音',
      'iphone スピーカー 水抜き',
      'スピーカー 掃除',
      'スピーカー 音 こもる',
      '水抜き ショートカット',
      'スピーカー ホコリ 除去',
      'スマホ スピーカー 水没',
      'スピーカー 水抜き web',
    ],
    canonicalPath: '/ja',
    articleHeading: 'スマホのスピーカーに入った水を165Hzの水抜き音で落とす方法',
    articleIntro:
      'スマホをお風呂、プール、雨などで濡らしてしまい、スピーカーの音が小さくなったり、こもったりしていませんか？スピーカーグリルに残った水は、乾くまで音をこもらせることがあります。Fix The Speakerはアプリ不要でブラウザから低い周波数の音を再生する無料ツールで、スマホが乾くまでの間に使う人が多くいます。効果には個人差があり、故障したスピーカーは修理できません。',
    sections: [
      {
        heading: '水抜き音がすること',
        paragraphs: [
          '水抜きモードは、低い周波数の音（165Hz）を60秒間スピーカーから再生します。スピーカーは音を出すときに振動するため、グリルを下に向けておくと、その振動で開口部の水滴が落ちやすくなることがあります。',
          '修理ではありません。本体内部を乾かすことはできず、水濡れ・落下・劣化で故障したスピーカーも直せません。完全に乾いても音がこもる場合は、メーカーや修理店に相談してください。',
        ],
      },
      {
        heading: '水抜きモードとホコリ掃除モードの使い分け',
        paragraphs: [
          'このツールには3つのモードがあり、開いた端末のスピーカーからそれぞれ違う音を再生します：',
        ],
        listType: 'ul',
        listItems: [
          '水抜きモード（165Hzの低い音）：雨や水しぶき、こぼした水で濡れたあとに使います。',
          'ホコリ掃除モード（約2.4kHz〜14.5kHzの高音スイープ）：グリルの糸くずやホコリは、柔らかく乾いたブラシでほぼ落とせます。スイープはブラッシングの前に試せる補助です。',
          'スピーカーテスト（左右）：左・右・両方から音を鳴らし、片側だけ音が小さくないか確認できます。',
        ],
      },
      {
        heading: '水抜き音の使い方',
        paragraphs: [
          '次の手順で使ってください：',
        ],
        listType: 'ol',
        listItems: [
          'スマホケースを外す：ケースがスピーカー穴を塞ぎ、排出された水を溜め込んでしまうのを防ぎます。',
          'スピーカーを下に向ける：スマホを縦に持ち、ティッシュやタオルの上でスピーカー穴を下向きに保ちます。',
          '音量を上げる：メディア音量を上げ、音が鳴っている間は耳から離してください。',
          '水抜き音を再生して60秒待つ：水滴が出てきたら優しく拭き取り、音がまだこもる場合はもう一度再生します。',
          'スピーカーテストで確認：本体を拭いたあと、左右それぞれの音を聞きます。',
        ],
      },
      {
        heading: '生米・ドライヤー・つまようじを避ける理由',
        paragraphs: [
          'よく知られた対処法の中には、かえって逆効果なものがあります。たとえばAppleは、濡れたiPhoneに次の方法を使わないよう案内しています：',
          'お米の袋に入れないでください。Appleは、米の小さな粒がiPhoneに入り込み、損傷の原因になるおそれがあると注意しています。ドライヤーなどの熱源や圧縮空気で乾かすのも避けてください。',
          '綿棒やペーパータオル、ピン、針などをスピーカーグリルや充電ポートに差し込まないでください。代わりに本体を拭き、風通しのよい場所で乾かし、完全に乾くまでケーブルでの充電は待ってください。',
        ],
      },
      {
        heading: '対応機種：iPhone、Android、iPad、ノートパソコン',
        paragraphs: [
          'Fix The SpeakerはHTML5 Web Audio APIを使っており、iPhone (Safari)、Android (Chrome)、iPad、MacBook、Windows PCなどの最新ブラウザで動作します。（Apple Watchは自分のスピーカーでWebの音声を再生できないため、内蔵の「水濡れロック」を使ってください。）',
        ],
      },
    ],
    faqs: [
      {
        q: 'スピーカーの水抜き音は本当に効果がありますか？',
        a: '効果には個人差があります。低い周波数の音をスピーカーから再生し、スピーカーを下に向けて使うと、振動でグリルの水滴が落ちやすくなることがあります。本体内部を乾かしたり、故障したスピーカーを直したりはできません。',
      },
      {
        q: 'スマホのスピーカーが壊れる心配はありませんか？',
        a: '165Hzは音楽でも普段から再生される低音です。最大音量時は耳から離し、音割れが聞こえたら停止してください。すでに故障したスピーカーには使用しないでください。',
      },
      {
        q: '水抜きは何回行えばよいですか？',
        a: 'まずは1回（60秒）再生してください。音がまだこもる場合は、グリルを拭いてからもう一度再生し、その後は本体を乾かしてください。完全に乾いてもこもる場合は、水以外が原因かもしれません。',
      },
      {
        q: 'Apple Watchの水抜き機能やSiriショートカットと同じですか？',
        a: '低音を最大音量で鳴らすという考え方は似ていますが、本ツールはiPhone・Android・パソコンのブラウザ用です。Apple Watch本体の水抜きは、時計に内蔵された「水濡れロック（Water Lock）」を使ってください。',
      },
      {
        q: 'ホコリ掃除モードの使い方は？',
        a: 'ホコリや糸くずは、乾いた柔らかい歯ブラシでグリルを優しく払うとほぼ落とせます。ホコリ掃除モードの高音スイープは先に試せますが、主な作業はブラッシングです。',
      },
      {
        q: 'アプリをインストールする必要はありますか？',
        a: '不要です。SafariやChromeなどのブラウザでアクセスするだけで、登録やマイク権限なしでいつでもすぐに利用できます。',
      },
    ],
  },
  fr: {
    title: "Réparer le Haut-Parleur : Éjecter l'Eau & Nettoyer la Poussière",
    description:
      "Outil gratuit dans le navigateur pour un haut-parleur étouffé : jouez un son de 165 Hz pour l'eau ou un balayage pour la poussière. Sans application.",
    keywords: [
      'réparer le haut-parleur',
      'éjecter eau',
      'comment enlever l eau des haut parleurs iphone',
      'nettoyer poussiere haut parleur',
      'son pour ejecter l eau',
      'raccourci ejecter eau',
      'haut parleur gresille eau',
      'son etouffe telephone eau',
    ],
    canonicalPath: '/fr',
    articleHeading: "Comment réparer le haut-parleur de son smartphone et éjecter l'eau avec le son",
    articleIntro:
      "Votre téléphone est tombé dans l'eau ou a pris la pluie ? L'eau restée dans la grille du haut-parleur peut rendre le son étouffé, faible ou grésillant jusqu'à ce qu'elle sèche. Fix The Speaker est un outil gratuit qui fonctionne dans le navigateur : il joue un son basse fréquence dans le haut-parleur, que beaucoup de gens utilisent pendant que le téléphone sèche. Les résultats varient, et il ne répare pas un haut-parleur endommagé.",
    sections: [
      {
        heading: "Ce que fait le son d'éjection d'eau",
        paragraphs: [
          "Le mode Éjecter l'Eau joue un son basse fréquence (165 Hz) dans le haut-parleur pendant 60 secondes. Le haut-parleur bouge pour produire n'importe quel son ; grille tournée vers le bas, ce mouvement peut aider à faire sortir les gouttes restées dans l'ouverture.",
          "Ce n'est pas une réparation. Il ne sèche pas l'intérieur du téléphone et ne répare pas un haut-parleur abîmé par l'eau, une chute ou l'usure. Si le son reste étouffé une fois le téléphone complètement sec, contactez le fabricant ou un réparateur.",
        ],
      },
      {
        heading: "Les trois modes",
        paragraphs: [
          'L\'outil a trois modes. Chacun joue un son différent dans le haut-parleur de l\'appareil sur lequel vous l\'ouvrez :',
        ],
        listType: 'ul',
        listItems: [
          "Mode Éjecter l'Eau (165 Hz, son grave) : à utiliser après la pluie, une éclaboussure ou un liquide renversé.",
          'Mode Nettoyer Poussière (balayage aigu d’environ 2,4 à 14,5 kHz) : les peluches et la poussière de la grille partent surtout avec une brosse douce et sèche ; le balayage est un extra facultatif avant le brossage.',
          'Mode Test Haut-Parleur (Stéréo) : joue un son à gauche, à droite puis des deux côtés, pour entendre si un côté est plus faible que l’autre.',
        ],
      },
      {
        heading: 'Guide pas à pas pour réparer votre haut-parleur',
        paragraphs: [
          'Suivez ces étapes :',
        ],
        listType: 'ol',
        listItems: [
          'Retirez la coque de protection pour ne pas bloquer les sorties audio.',
          'Orientez le haut-parleur vers le bas au-dessus d’un essuie-tout ou chiffon sec.',
          'Montez le volume multimédia et gardez le téléphone loin de vos oreilles pendant le son.',
          "Lancez l'éjection et laissez tourner le cycle de 60 secondes.",
          'Séchez les gouttes et effectuez le test audio stéréo.',
        ],
      },
      {
        heading: 'Pourquoi éviter le riz, le sèche-cheveux et les aiguilles',
        paragraphs: [
          'Certains remèdes populaires font plus de mal que de bien. Apple, par exemple, les déconseille pour un iPhone mouillé :',
          'Ne mettez pas le téléphone dans un sac de riz. Apple prévient que de petites particules de riz peuvent entrer dans le téléphone et l’endommager. Ne le séchez pas non plus avec un sèche-cheveux, une autre source de chaleur ou de l’air comprimé.',
          'N’enfoncez pas de coton-tige, d’essuie-tout, d’épingle ou d’aiguille dans la grille du haut-parleur ou le port de charge. Essuyez plutôt le téléphone, laissez-le sécher dans un endroit un peu aéré et attendez qu’il soit complètement sec avant de le charger avec un câble.',
        ],
      },
      {
        heading: 'Compatibilité universelle',
        paragraphs: [
          'Compatible avec iPhone 16/15/14/13/12, Samsung Galaxy, Google Pixel, Xiaomi, iPad et ordinateurs portables. (L’Apple Watch ne peut pas lire l’audio web sur son haut-parleur : utilisez sa fonction intégrée « Water Lock ».)',
        ],
      },
    ],
    faqs: [
      {
        q: "Comment fonctionne le son d'éjection d'eau ?",
        a: "Il joue un son basse fréquence dans le haut-parleur. Beaucoup de gens l'utilisent après un contact avec l'eau, haut-parleur vers le bas, pour que la vibration aide à faire sortir les gouttes de la grille. Les résultats varient : il ne sèche pas l'intérieur du téléphone et ne répare pas un haut-parleur endommagé.",
      },
      {
        q: 'Est-ce sans danger pour mon smartphone ?',
        a: '165 Hz est une note grave ordinaire que les haut-parleurs jouent tous les jours avec la musique. Éloignez le téléphone de vos oreilles, arrêtez en cas de distorsion et ne l’utilisez pas sur un haut-parleur déjà endommagé.',
      },
      {
        q: 'Combien de fois dois-je lancer le son ?',
        a: 'Commencez par un cycle de 60 secondes. Si le son reste étouffé, essuyez la grille et relancez un cycle, puis laissez sécher le téléphone. S’il reste étouffé une fois complètement sec, le problème ne vient peut-être pas de l’eau.',
      },
      {
        q: 'Est-ce identique au raccourci Water Eject sur Apple Watch ?',
        a: 'L’idée est proche (un son grave à plein volume), mais pour les téléphones, tablettes et ordinateurs dans le navigateur. Sur l’Apple Watch, utilisez sa fonction intégrée « Water Lock » : ce site ne peut pas jouer de son sur la montre.',
      },
      {
        q: 'Faut-il installer une application ?',
        a: 'Non. Tout fonctionne directement en ligne dans votre navigateur web sans compte ni téléchargement.',
      },
    ],
  },
  de: {
    title: 'Lautsprecher Reparieren: Wasser Auswerfen & Lautsprecher Reinigen',
    description:
      'Kostenloses Browser-Tool für einen dumpfen Handy-Lautsprecher: spielt einen 165-Hz-Ton für Wasser oder einen Sweep für Staub. Ohne App.',
    keywords: [
      'Lautsprecher reparieren',
      'Wasser auswerfen',
      'Wasser aus Handy Lautsprecher entfernen',
      'Lautsprecher reinigen',
      'Wasser auswerfen Ton',
      'Wasser auswerfen Kurzbefehl',
      'Handy Lautsprecher klingt dumpf',
    ],
    canonicalPath: '/de',
    articleHeading: 'Handy-Lautsprecher reparieren: Wasser mit einem 165-Hz-Ton lösen',
    articleIntro:
      'Smartphone ins Wasser gefallen oder im Regen nass geworden? Wasser im Lautsprechergitter kann den Klang dumpf, leise oder kratzig machen, bis es getrocknet ist. Fix The Speaker ist ein kostenloses Tool im Browser: Es spielt einen tiefen Ton über den Lautsprecher, den viele Menschen nutzen, während das Handy trocknet. Die Ergebnisse sind unterschiedlich, und einen beschädigten Lautsprecher kann es nicht reparieren.',
    sections: [
      {
        heading: 'Was der Wasser-Auswurf-Ton macht',
        paragraphs: [
          'Der Wasser-Auswurf-Modus spielt 60 Sekunden lang einen tiefen Ton (165 Hz) über den Lautsprecher. Der Lautsprecher bewegt sich bei jedem Ton; zeigt das Gitter nach unten, kann diese Bewegung helfen, Tropfen in der Öffnung zu lösen.',
          'Es ist keine Reparatur. Das Tool trocknet nicht das Innere des Handys und repariert keinen Lautsprecher, der durch Wasser, einen Sturz oder Verschleiß beschädigt ist. Klingt er nach dem vollständigen Trocknen noch dumpf, wenden Sie sich an den Hersteller oder eine Werkstatt.',
        ],
      },
      {
        heading: 'Die drei Modi',
        paragraphs: [
          'Das Tool hat drei Modi. Jeder spielt einen anderen Klang über den Lautsprecher des Geräts, auf dem Sie es öffnen:',
        ],
        listType: 'ul',
        listItems: [
          'Wasser-Auswurf-Modus (165 Hz, tiefer Ton): für die Zeit nach Regen, Spritzwasser oder verschütteten Getränken.',
          'Staub-Reinigungs-Modus (hoher Sweep von etwa 2,4 bis 14,5 kHz): Fusseln und Staub im Gitter lösen sich meist mit einer weichen, trockenen Bürste; der Sweep ist ein optionaler Schritt vor dem Bürsten.',
          'Lautsprecher-Test (Stereo): spielt einen Ton links, rechts und auf beiden Kanälen, damit Sie hören, ob eine Seite leiser ist als die andere.',
        ],
      },
      {
        heading: 'Schritt-für-Schritt-Anleitung für iPhone und Android',
        paragraphs: [
          'Befolgen Sie diese Schritte:',
        ],
        listType: 'ol',
        listItems: [
          'Schutzhülle abnehmen, um den Lautsprecher nicht zu blockieren.',
          'Smartphone mit dem Lautsprecher nach unten über ein Tuch halten.',
          'Lautstärke erhöhen und das Gerät während des Tons vom Ohr fernhalten.',
          'Auswurf starten und 60 Sekunden laufen lassen.',
          'Ausgetretene Tropfen abwischen und mit dem Lautsprecher-Test prüfen.',
        ],
      },
      {
        heading: 'Warum Sie Reis, Föhn und Nadeln meiden sollten',
        paragraphs: [
          'Einige beliebte Tricks schaden mehr, als sie nützen. Apple rät zum Beispiel bei einem nassen iPhone davon ab:',
          'Legen Sie das Handy nicht in eine Tüte Reis. Apple warnt, dass kleine Reispartikel ins Gerät gelangen und es beschädigen können. Trocknen Sie es auch nicht mit einem Föhn, einer anderen Wärmequelle oder Druckluft.',
          'Stecken Sie keine Wattestäbchen, Papiertücher, Stecknadeln oder Nadeln in das Lautsprechergitter oder den Ladeanschluss. Wischen Sie das Handy stattdessen ab, lassen Sie es an einem gut belüfteten Ort trocknen und laden Sie es erst per Kabel, wenn es vollständig trocken ist.',
        ],
      },
      {
        heading: 'Universelle Kompatibilität',
        paragraphs: [
          'Funktioniert in aktuellen Browsern auf iPhone 16/15/14/13/12, Samsung Galaxy, Google Pixel, Xiaomi, iPad und Laptops. (Die Apple Watch kann Web-Audio nicht über ihren Lautsprecher abspielen; nutze dort die integrierte Wassersperre (Water Lock).)',
        ],
      },
    ],
    faqs: [
      {
        q: 'Wie funktioniert der Wasser-Auswurf-Ton?',
        a: 'Es spielt einen tiefen Ton über den Lautsprecher. Viele nutzen ihn nach Wasserkontakt, mit dem Lautsprecher nach unten, damit die Vibration Tropfen aus dem Gitter lösen kann. Die Ergebnisse sind unterschiedlich: Es trocknet nicht das Innere und repariert keinen beschädigten Lautsprecher.',
      },
      {
        q: 'Ist die Anwendung sicher für mein Smartphone?',
        a: '165 Hz ist ein gewöhnlicher Basston, den Handy-Lautsprecher täglich bei Musik wiedergeben. Halte das Gerät vom Ohr fern, stoppe bei Verzerrungen und verwende es nicht bei bereits beschädigten Lautsprechern.',
      },
      {
        q: 'Wie oft sollte der Ton abgespielt werden?',
        a: 'Beginnen Sie mit einem Durchgang von 60 Sekunden. Klingt es noch dumpf, wischen Sie das Gitter ab, spielen Sie den Ton erneut ab und lassen Sie das Handy dann trocknen. Bleibt es nach vollständigem Trocknen dumpf, liegt es vielleicht nicht am Wasser.',
      },
      {
        q: 'Muss eine App installiert werden?',
        a: 'Nein, das Tool läuft kostenlos im Webbrowser. Es fragt nicht nach dem Mikrofon und lädt nichts hoch.',
      },
    ],
  },
  pt: {
    title: 'Consertar Alto-Falante: Ejetar Água e Limpar Poeira do Celular',
    description:
      'Ferramenta grátis no navegador para alto-falante abafado: toca um som de 165 Hz para água ou uma varredura para poeira. Sem instalar aplicativo.',
    keywords: [
      'consertar alto-falante',
      'ejetar agua',
      'como tirar agua do alto-falante do iphone',
      'limpar poeira do alto-falante',
      'som para tirar agua do celular',
      'atalho ejetar agua',
      'som abafado celular agua',
    ],
    canonicalPath: '/pt',
    articleHeading: 'Como consertar o alto-falante do celular e ejetar água com frequências sonoras',
    articleIntro:
      'Seu celular caiu na água, na piscina ou pegou chuva e o som ficou abafado ou chiando? A água que fica na grade do alto-falante pode deixar o som abafado até secar. Fix The Speaker é uma ferramenta gratuita no navegador que toca um som de baixa frequência pelo alto-falante, algo que muita gente usa enquanto o celular seca. Os resultados variam, e ela não conserta um alto-falante danificado.',
    sections: [
      {
        heading: 'O que o som para ejetar água faz',
        paragraphs: [
          'O modo Ejetar Água toca um som de baixa frequência (165 Hz) pelo alto-falante durante 60 segundos. O alto-falante se move ao tocar qualquer som e, com a grade virada para baixo, esse movimento pode ajudar a soltar gotas presas na abertura.',
          'Não é um conserto. A ferramenta não seca o interior do celular e não conserta um alto-falante danificado por água, queda ou desgaste. Se o som continuar abafado com o aparelho totalmente seco, procure o fabricante ou uma assistência técnica.',
        ],
      },
      {
        heading: 'Os três modos',
        paragraphs: [
          'A ferramenta tem três modos. Cada um toca um som diferente pelo alto-falante do aparelho em que você a abre:',
        ],
        listType: 'ul',
        listItems: [
          'Modo Ejetar Água (165 Hz, som grave): para usar depois de chuva, respingos ou líquido derramado.',
          'Modo Limpar Poeira (varredura aguda de cerca de 2,4 a 14,5 kHz): fiapos e poeira da grade saem principalmente com uma escova macia e seca; a varredura é um extra opcional antes de escovar.',
          'Modo Testar Alto-Falante (Estéreo): toca um som no canal esquerdo, no direito e nos dois, para você ouvir se um lado está mais baixo que o outro.',
        ],
      },
      {
        heading: 'Passo a passo para usar o som no seu celular',
        paragraphs: [
          'Siga estes passos simples:',
        ],
        listType: 'ol',
        listItems: [
          'Tire a capa de proteção do celular.',
          'Segure o aparelho com o alto-falante virado para baixo sobre um pano seco.',
          'Aumente o volume de mídia e mantenha o celular longe dos ouvidos enquanto o som toca.',
          'Inicie a ejeção e aguarde os 60 segundos.',
          'Seque as gotas expelidas e faça o teste de som.',
        ],
      },
      {
        heading: 'Por que não usar arroz nem secador de cabelo',
        paragraphs: [
          'Alguns truques populares fazem mais mal do que bem. A Apple, por exemplo, não os recomenda para um iPhone molhado:',
          'Não coloque o celular em um saco de arroz. A Apple alerta que pequenas partículas de arroz podem entrar no aparelho e danificá-lo. Também não seque com secador de cabelo, outra fonte de calor ou ar comprimido.',
          'Não enfie cotonetes, papel-toalha, alfinetes ou agulhas na grade do alto-falante nem na porta de carregamento. Em vez disso, seque o celular por fora, deixe-o secar em um lugar ventilado e espere até que esteja totalmente seco antes de carregá-lo com cabo.',
        ],
      },
      {
        heading: 'Compatibilidade',
        paragraphs: [
          'Funciona no iPhone 16/15/14/13/12, Samsung Galaxy, Motorola, Xiaomi, iPad e caixas de som Bluetooth. (O Apple Watch não reproduz áudio da web no próprio alto-falante; use o recurso integrado Water Lock.)',
        ],
      },
    ],
    faqs: [
      {
        q: 'Como o som para tirar água do celular funciona?',
        a: 'Ele toca um som de baixa frequência pelo alto-falante. Muitas pessoas usam depois de contato com água, com o alto-falante para baixo, para que a vibração ajude a soltar gotas da grade. Os resultados variam: não seca o interior do celular nem conserta um alto-falante danificado.',
      },
      {
        q: 'É seguro para o meu celular?',
        a: '165 Hz é uma nota grave comum que os alto-falantes do celular tocam todos os dias com música. Mantenha o aparelho longe dos ouvidos, pare se ouvir distorção e não use em um alto-falante já danificado.',
      },
      {
        q: 'Quantas vezes devo executar o som?',
        a: 'Comece com um ciclo de 60 segundos. Se ainda estiver abafado, seque a grade, repita e depois deixe o celular secar. Se continuar abafado com o aparelho totalmente seco, o problema pode não ser água.',
      },
      {
        q: 'Preciso baixar algum aplicativo?',
        a: 'Não. Funciona diretamente no seu navegador de internet sem precisar baixar nada.',
      },
    ],
  },
  ko: {
    title: '스피커 물빼기: 스마트폰 스피커 물 빼는 소리 & 먼지 청소',
    description:
      '아이폰 및 갤럭시 스피커 물빼기 무료 웹 도구. 165Hz 낮은 소리와 먼지 청소용 고음 스윕을 브라우저에서 재생합니다. 앱 설치 불필요.',
    keywords: [
      '스피커 물빼기',
      '스마트폰 스피커 물빼기',
      '아이폰 스피커 물빼기',
      '스피커 물 빼는 소리',
      '스피커 먼지 청소',
      '스피커 먹먹함 해결',
      '물빼기 단축어',
      '핸드폰 물빼기 소리',
    ],
    canonicalPath: '/ko',
    articleHeading: '165Hz 음파 사운드로 스마트폰 스피커 물빼기 및 먹먹한 소리 해결 방법',
    articleIntro:
      '스마트폰이 물에 빠졌거나 비에 맞아 스피커 소리가 작아지고 먹먹해지셨나요? 스피커 망에 남은 물은 마를 때까지 소리를 먹먹하게 만들 수 있습니다. Fix The Speaker는 어플 설치 없이 브라우저에서 낮은 주파수의 소리를 재생하는 무료 도구로, 휴대폰이 마르는 동안 사용하는 분들이 많습니다. 결과는 사람마다 다르며, 고장 난 스피커는 고칠 수 없습니다.',
    sections: [
      {
        heading: '스피커 물빼기 소리가 하는 일',
        paragraphs: [
          '물빼기 모드는 낮은 주파수의 소리(165Hz)를 60초 동안 스피커로 재생합니다. 스피커는 소리를 낼 때 움직이며, 그릴을 아래로 향하게 하면 그 움직임이 입구에 맺힌 물방울을 떨어뜨리는 데 도움이 될 수 있습니다.',
          '수리가 아닙니다. 기기 내부를 말리지 못하며, 물·낙하·노후로 고장 난 스피커도 고칠 수 없습니다. 완전히 마른 뒤에도 소리가 먹먹하면 제조사나 수리점에 문의하세요.',
        ],
      },
      {
        heading: '물빼기 모드 vs 먼지 청소 모드 비교',
        paragraphs: [
          '이 도구에는 세 가지 모드가 있으며, 각 모드는 도구를 연 기기의 스피커로 서로 다른 소리를 재생합니다:',
        ],
        listType: 'ul',
        listItems: [
          '물빼기 모드 (165Hz 낮은 소리): 비, 물튀김, 쏟은 음료에 젖은 뒤 사용합니다.',
          '먼지 청소 모드 (약 2.4kHz ~ 14.5kHz 고음 스윕): 그릴의 보풀과 먼지는 대부분 부드럽고 마른 솔로 떨어집니다. 스윕은 솔질 전에 선택적으로 써볼 수 있습니다.',
          '스피커 테스트 모드 (좌우): 왼쪽, 오른쪽, 양쪽에서 소리를 재생해 한쪽 소리가 더 작은지 들어볼 수 있습니다.',
        ],
      },
      {
        heading: '스피커 물빼기 소리 사용 방법',
        paragraphs: [
          '다음 단계대로 진행하세요:',
        ],
        listType: 'ol',
        listItems: [
          '스마트폰 케이스를 분리합니다.',
          '스피커 구멍이 아래를 향하도록 휴지나 수건 위에 수직으로 세웁니다.',
          '미디어 음량을 올리고, 소리가 나는 동안 귀에서 떨어뜨리세요.',
          '물빼기 버튼을 누르고 60초 동안 소리가 끝나기를 기다립니다.',
          '흘러나온 물기를 닦아내고 스피커 테스트로 확인합니다.',
        ],
      },
      {
        heading: '쌀, 드라이기, 바늘을 피해야 하는 이유',
        paragraphs: [
          '널리 알려진 방법 중에는 오히려 해가 되는 것도 있습니다. 예를 들어 Apple은 젖은 iPhone에 다음 방법을 쓰지 말라고 안내합니다:',
          '휴대폰을 쌀 봉지에 넣지 마세요. Apple은 작은 쌀 입자가 기기 안으로 들어가 손상을 일으킬 수 있다고 경고합니다. 헤어드라이어 같은 열원이나 압축 공기로 말리는 것도 피하세요.',
          '면봉, 종이 타월, 핀, 바늘을 스피커 그릴이나 충전 포트에 넣지 마세요. 대신 겉면을 닦고 통풍이 되는 곳에서 말린 뒤, 완전히 마를 때까지 케이블 충전을 미루세요.',
        ],
      },
      {
        heading: '지원 기기',
        paragraphs: [
          '아이폰 16/15/14/13, 갤럭시 S24/S23, 아이패드, 노트북의 최신 브라우저에서 작동합니다. (애플워치는 자체 스피커로 웹 오디오를 재생할 수 없으므로 내장된 방수 잠금 기능을 사용하세요.)',
        ],
      },
    ],
    faqs: [
      {
        q: '스피커 물 빼는 소리는 정말 효과가 있나요?',
        a: '결과는 사람마다 다릅니다. 낮은 주파수의 소리를 스피커로 재생하며, 스피커를 아래로 향하게 하면 진동이 그릴의 물방울을 떨어뜨리는 데 도움이 될 수 있습니다. 기기 내부를 말리거나 고장 난 스피커를 고치지는 못합니다.',
      },
      {
        q: '스마트폰 스피커에 무리가 가지 않나요?',
        a: '165Hz는 음악에서도 평소에 재생되는 저음입니다. 최대 음량일 때는 귀에서 떨어뜨리고, 소리가 찢어지면 멈추세요. 이미 고장 난 스피커에는 사용하지 마세요.',
      },
      {
        q: '소리는 몇 번이나 재생해야 하나요?',
        a: '먼저 1회(60초) 재생하세요. 소리가 여전히 먹먹하면 그릴을 닦고 한 번 더 재생한 뒤 기기를 말리세요. 완전히 마른 뒤에도 먹먹하면 물이 원인이 아닐 수 있습니다.',
      },
      {
        q: '어플을 설치해야 하나요?',
        a: '아닙니다. 사파리나 크롬 브라우저에서 바로 무료로 사용 가능합니다.',
      },
    ],
  },
  it: {
    title: 'Riparare Altoparlante: Espellere Acqua e Pulire Polvere dal Telefono',
    description:
      "Strumento gratuito nel browser per un altoparlante ovattato: riproduce un tono a 165 Hz per l'acqua o uno sweep per la polvere. Senza app.",
    keywords: [
      'riparare altoparlante',
      'espellere acqua',
      'come togliere l acqua dall altoparlante iphone',
      'pulire polvere altoparlante',
      'suono per espellere acqua',
      'comando rapido espelli acqua',
      'altoparlante telefono gracchia',
    ],
    canonicalPath: '/it',
    articleHeading: "Come riparare l'altoparlante del telefono ed espellere l'acqua con il suono",
    articleIntro:
      "Telefono caduto in acqua o bagnato dalla pioggia? L'acqua rimasta nella griglia dell'altoparlante può rendere il suono ovattato, basso o gracchiante finché non si asciuga. Fix The Speaker è uno strumento gratuito che funziona nel browser: riproduce un tono a bassa frequenza nell'altoparlante, che molte persone usano mentre il telefono si asciuga. I risultati variano e non ripara un altoparlante danneggiato.",
    sections: [
      {
        heading: "Cosa fa il suono per espellere l'acqua",
        paragraphs: [
          "La modalità Espelli Acqua riproduce un tono a bassa frequenza (165 Hz) nell'altoparlante per 60 secondi. L'altoparlante si muove con qualsiasi suono e, con la griglia rivolta verso il basso, questo movimento può aiutare a far uscire le gocce rimaste nell'apertura.",
          "Non è una riparazione. Non asciuga l'interno del telefono e non ripara un altoparlante danneggiato da acqua, cadute o usura. Se il suono resta ovattato quando il telefono è completamente asciutto, contatta il produttore o un centro assistenza.",
        ],
      },
      {
        heading: 'Le tre modalità',
        paragraphs: [
          'Lo strumento ha tre modalità. Ognuna riproduce un suono diverso nell\'altoparlante del dispositivo su cui lo apri:',
        ],
        listType: 'ul',
        listItems: [
          'Modalità Espelli Acqua (165 Hz, tono basso): da usare dopo pioggia, schizzi o liquidi versati.',
          'Modalità Pulisci Polvere (sweep acuto da circa 2,4 a 14,5 kHz): lanugine e polvere nella griglia si tolgono soprattutto con uno spazzolino morbido e asciutto; lo sweep è un passaggio facoltativo prima di spazzolare.',
          'Modalità Test Altoparlante (Stereo): riproduce un tono sul canale sinistro, su quello destro e su entrambi, per sentire se un lato è più debole dell’altro.',
        ],
      },
      {
        heading: 'Guida passo-passo per il tuo iPhone o Android',
        paragraphs: [
          'Segui questi passaggi:',
        ],
        listType: 'ol',
        listItems: [
          'Rimuovi la cover di protezione.',
          "Tieni il telefono con l'altoparlante rivolto verso il basso sopra un panno asciutto.",
          'Alza il volume e tieni il telefono lontano dalle orecchie mentre suona il tono.',
          "Avvia l'espulsione e attendi 60 secondi.",
          'Asciuga le gocce e verifica con il test altoparlante.',
        ],
      },
      {
        heading: 'Perché evitare riso, asciugacapelli e spilli',
        paragraphs: [
          'Alcuni rimedi popolari fanno più male che bene. Apple, per esempio, li sconsiglia per un iPhone bagnato:',
          'Non mettere il telefono in un sacchetto di riso. Apple avverte che piccole particelle di riso possono entrare nel telefono e danneggiarlo. Non asciugarlo neanche con un asciugacapelli, altre fonti di calore o aria compressa.',
          'Non infilare cotton fioc, carta, spilli o aghi nella griglia dell’altoparlante o nella porta di ricarica. Asciuga invece il telefono all’esterno, lascialo asciugare in un luogo un po’ ventilato e aspetta che sia completamente asciutto prima di caricarlo con il cavo.',
        ],
      },
      {
        heading: 'Compatibilità universale',
        paragraphs: [
          'Compatibile con iPhone 16/15/14/13/12, Samsung Galaxy, Google Pixel, Xiaomi, iPad e computer. (Apple Watch non può riprodurre audio web dal proprio altoparlante: usa la funzione integrata Water Lock.)',
        ],
      },
    ],
    faqs: [
      {
        q: "Come funziona il suono per espellere l'acqua?",
        a: "Riproduce un tono a bassa frequenza nell'altoparlante. Molte persone lo usano dopo un contatto con l'acqua, con l'altoparlante rivolto verso il basso, perché la vibrazione aiuti a far uscire le gocce dalla griglia. I risultati variano: non asciuga l'interno del telefono e non ripara un altoparlante danneggiato.",
      },
      {
        q: 'È sicuro per il telefono?',
        a: '165 Hz è una normale nota bassa che gli altoparlanti riproducono ogni giorno con la musica. Tieni il telefono lontano dalle orecchie, fermati se senti distorsione e non usarlo su un altoparlante già danneggiato.',
      },
      {
        q: 'Quante volte devo eseguirlo?',
        a: 'Inizia con un ciclo di 60 secondi. Se il suono resta ovattato, asciuga la griglia, ripeti e poi lascia asciugare il telefono. Se resta ovattato quando è completamente asciutto, il problema potrebbe non essere l’acqua.',
      },
      {
        q: 'Bisogna installare applicazioni?',
        a: 'No, funziona direttamente nel browser web senza registrazione.',
      },
    ],
  },
};
