import type { DeviceData, HowToStep, DeviceFAQ } from '../data/devices';
import type { SupportedLang } from './ui';

interface LocalizedDeviceContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroHeading: string;
  heroSubtitle: string;
  badge: string;
  grilleSpecs: string;
  acousticFreq: string;
  recommendedDuration: string;
  overview: string[];
  steps: HowToStep[];
  technicalTips: string[];
  faqs: DeviceFAQ[];
}

// -------------------------------------------------------------
// Language-Specific Content Builders
// -------------------------------------------------------------

const spanishCustomContent: Record<string, { tips: string[]; faqs: DeviceFAQ[] }> = {
  'fix-iphone-17-pro-max-speaker': {
    tips: [
      'Agua dulce vs. agua salada: Apple clasifica el iPhone 17 Pro Max como IP68 (hasta 6 m durante 30 minutos en agua dulce, en pruebas de laboratorio). Apple recomienda limpiarlo enseguida si entra en contacto con sustancias distintas del agua, como jabón, loción o protector solar.',
      'Nunca introduzcas herramientas de extracción de SIM ni clips en las rejillas del altavoz, ni uses aire comprimido; una punta afilada puede rasgar la malla, y Apple desaconseja el aire comprimido.',
      'Si aparece el aviso de iOS de líquido detectado en el conector, no conectes ningún cable de carga. Según Apple, el secado completo puede tardar hasta 24 horas, y puedes usar un cargador inalámbrico con certificación Qi cuando la parte trasera esté seca.',
      'Realiza pruebas de balance de audio en iOS: verifica ambos altavoces de forma independiente en Ajustes > Accesibilidad > Audio y visuales > Balance (desliza a izquierda y derecha), o graba una nota en Notas de Voz y activa el altavoz para confirmar nitidez.',
    ],
    faqs: [
      {
        q: '¿Cómo comprobar si los altavoces del iPhone 17 Pro Max han quedado limpios tras expulsar el agua?',
        a: 'Puedes verificar el sonido mediante tres métodos en iOS: 1) Ve a Ajustes > Accesibilidad > Audio y visuales y mueve el control de Balance a los extremos izquierdo y derecho para aislar el altavoz superior del inferior. 2) Graba un clip en la app Notas de Voz y reprodúcelo con el altavoz activado. 3) Utiliza nuestra prueba de canales estéreo integrada en la web para comprobar la respuesta en agudos y graves sin distorsión.',
      },
      {
        q: '¿Qué hacer si el iPhone 17 Pro Max se cae al agua de mar o a una piscina con cloro?',
        a: 'Sécalo con un paño suave y sin pelusa y, si tocó jabón, loción, protector solar o algo parecido, límpialo enseguida como recomienda Apple. Dale unos golpecitos suaves contra la mano con el conector hacia abajo, reproduce el tono de 165 Hz con los altavoces boca abajo si el sonido sigue apagado y déjalo secar antes de conectar el cable USB-C.',
      },
      {
        q: '¿Por qué aparece el aviso "Líquido detectado en el conector USB-C" tras expulsar el agua?',
        a: 'El aviso se refiere al conector USB-C, no al altavoz. El tono solo suena por el altavoz, así que el conector sigue necesitando secarse. Apple indica que no cargues con cable mientras aparece el aviso, que el secado puede tardar hasta 24 horas y que puedes usar un cargador inalámbrico Qi cuando la parte trasera esté seca.',
      },
    ],
  },
  'fix-pixel-8-pro-speaker': {
    tips: [
      'Si aparece la notificación de Android "Líquido o suciedad en el puerto USB", no conectes el cargador por cable hasta que el puerto esté completamente seco.',
      'Nunca introduzcas agujas de extracción de SIM ni clips en los orificios del micrófono o del altavoz inferior, ni uses aire a presión.',
    ],
    faqs: [
      {
        q: '¿Qué hacer si el Pixel 8 Pro se cae al agua salada o a la piscina?',
        a: 'Google aconseja sacar el teléfono del agua, apagarlo, secarlo con un paño suave y dejarlo terminar de secarse sobre una superficie plana a temperatura ambiente. Si el sonido sigue apagado, reproduce el tono de 165 Hz con los altavoces hacia abajo y déjalo secar bien antes de cargarlo.',
      },
      {
        q: '¿Cómo expulsa el agua el sonido de 165 Hz en el Pixel 8 Pro?',
        a: 'El tono de 165 Hz es un sonido grave que se reproduce por el altavoz. Con la rejilla hacia abajo, la vibración puede ayudar a soltar gotas que quedan en la abertura. Los resultados varían y no repara un altavoz dañado.',
      },
      {
        q: '¿Qué significa la notificación "Líquido o suciedad en el puerto USB" en el Pixel 8 Pro?',
        a: 'Indica que el teléfono ha detectado líquido o suciedad en el puerto USB-C. El tono solo suena por el altavoz, así que el puerto sigue necesitando secarse al aire antes de cargar con cable.',
      },
    ],
  },
  'eject-water-samsung-galaxy-s24-ultra': {
    tips: [
      'Si aparece el icono de la gota de agua de One UI, no conectes el cargador por cable. Samsung indica que el puerto suele secarse en una o dos horas y sugiere la carga inalámbrica como alternativa.',
    ],
    faqs: [
      {
        q: '¿Qué significa el icono de la gota de agua "Humedad detectada"?',
        a: 'El teléfono ha detectado agua en el puerto USB-C y detiene la carga por cable, algo que Samsung describe como una medida para proteger el teléfono de daños y corrosión. La humedad alta también puede activarlo. Deja secar el puerto; Samsung sugiere la carga inalámbrica como alternativa.',
      },
    ],
  },
  'eject-water-samsung-galaxy-s22-ultra': {
    tips: [
      'Si estuvo expuesto a agua salada, Samsung indica lavarlo con agua dulce y secarlo bien con un paño limpio y suave, para que la sal no se acumule en el altavoz o el micrófono.',
    ],
    faqs: [
      {
        q: '¿Afecta la antigüedad a la resistencia al agua IP68 del Galaxy S22 Ultra?',
        a: 'Puede ocurrir. Samsung indica que la resistencia al agua no es permanente y puede disminuir con el desgaste normal, y que golpes y grietas pueden reducirla mucho. Si tu S22 Ultra se moja, sécalo cuanto antes en lugar de confiar en la clasificación.',
      },
      {
        q: '¿Qué hacer si la alerta de "Humedad detectada" no desaparece?',
        a: 'Comprueba que el conector USB-C esté seco. Límpialo con un paño seco o agita el teléfono con suavidad con el puerto hacia abajo, y déjalo secar en un lugar ventilado o cerca de un ventilador. Samsung sugiere la carga inalámbrica como alternativa mientras tanto.',
      },
    ],
  },
  'fix-motorola-edge-50-ultra-speaker': {
    tips: [
      'Agua dulce vs. piscina y mar: si el teléfono estuvo en agua salada o en una piscina, sigue las indicaciones de limpieza de Motorola y déjalo secar por completo antes de reproducir el tono de 165 Hz.',
    ],
    faqs: [
      {
        q: '¿Es seguro expulsar agua a 165 Hz en los altavoces Dolby Atmos de Motorola?',
        a: 'Es un tono grave normal, como los que suenan en la música. Mantén el teléfono lejos de los oídos mientras suena y detenlo si oyes distorsión. No repara un altavoz que ya esté dañado.',
      },
    ],
  },
  'fix-redmi-note-13-speaker': {
    tips: [
      'Aviso de resistencia IP54: el Redmi Note 13 solo cuenta con protección IP54 frente a salpicaduras; NO es sumergible. Nunca lo metas en agua ni lo laves bajo el grifo. Seca cualquier líquido de inmediato con un paño seco.',
      'Atención al modo auriculares: si entra agua en el jack de 3.5 mm superior y el teléfono actúa como si hubiera auriculares conectados, dale unos golpecitos suaves con la parte superior hacia abajo y deja secar el conector.',
    ],
    faqs: [
      {
        q: '¿Por qué aparece el icono de auriculares y no suena el altavoz tras mojarse?',
        a: 'Si entra agua en el conector de 3.5 mm, el teléfono puede comportarse como si hubiera auriculares conectados. Coloca la parte superior hacia abajo, dale unos golpecitos suaves y deja secar el orificio.',
      },
      {
        q: '¿Es sumergible el Redmi Note 13?',
        a: 'No. Su clasificación IP54 cubre salpicaduras, lluvia ligera y polvo, no la inmersión. Si se moja, sécalo y deja que las aberturas se sequen por completo antes de cargarlo. El tono solo suena por los altavoces; no seca nada por dentro.',
      },
    ],
  },
  'fix-moto-g84-speaker': {
    tips: [
      'Revisa el conector jack de 3.5 mm del borde superior: si entra agua y el teléfono actúa como si hubiera auriculares conectados, golpéalo suavemente contra la mano con la parte superior hacia abajo y deja secar el conector.',
    ],
    faqs: [
      {
        q: '¿Qué hacer si entra agua en el conector jack de 3.5 mm del Moto G84?',
        a: 'Si entra humedad en la toma de audio, el teléfono puede silenciar los altavoces como si hubiera auriculares conectados. Coloca el teléfono con esa parte hacia abajo, dale unos toques suaves contra la palma y déjalo secar al aire sin introducir bastoncillos ni objetos metálicos.',
      },
      {
        q: '¿Cómo ayuda el sonido de 165 Hz a solucionar el audio apagado en el Moto G84?',
        a: 'El agua que queda en la malla del altavoz puede apagar el sonido hasta que se seca. El tono de 165 Hz puede ayudar a soltar gotas de la abertura con la rejilla hacia abajo. Los resultados varían.',
      },
    ],
  },
  'fix-samsung-galaxy-a25-speaker': {
    tips: [
      'Ubica los altavoces: busca la rejilla del altavoz en el borde inferior y el auricular en la parte superior de la pantalla.',
      'Aviso importante de protección contra agua: a diferencia de los modelos A35 o A55, el Galaxy A25 5G NO tiene certificación oficial IP67 ni IP68. Solo cuenta con resistencia básica a salpicaduras: nunca lo sumerjas ni lo laves bajo el grifo.',
      'Comprueba el conector jack de 3.5 mm: si entra agua y el teléfono actúa como si hubiera auriculares conectados, sacúdelo con suavidad hacia abajo y deja secar el conector.',
      'Si el móvil se moja con lluvia o salpicaduras, apágalo de inmediato, seca la superficie con una toalla y ejecuta el sonido de 165 Hz orientando las aberturas hacia abajo sobre un paño absorbente.',
      'Diagnóstico de hardware Samsung: abre la aplicación Teléfono y marca *#0*#, luego pulsa "SPEAKER" para verificar que tanto el altavoz inferior como el auricular superior suenen nítidos y sin distorsión.',
    ],
    faqs: [
      {
        q: '¿Dónde se ubican los altavoces en el Samsung Galaxy A25 5G?',
        a: 'Busca la rejilla del altavoz en el borde inferior, junto al puerto USB-C, y el auricular en la parte superior de la pantalla.',
      },
      {
        q: '¿Es resistente al agua el Samsung Galaxy A25 5G?',
        a: 'No es sumergible. El Galaxy A25 5G no tiene clasificación IP67 ni IP68, así que no está pensado para meterlo en agua. Si se moja, apágalo, sécalo y deja que se seque por completo antes de cargarlo.',
      },
      {
        q: '¿Cómo probar los altavoces en el Galaxy A25 con el menú de diagnóstico de Samsung?',
        a: 'Abre el marcador telefónico de Samsung y marca *#0*#. En la cuadrícula de pruebas pulsa "SPEAKER": el teléfono reproducirá un tono de prueba por el altavoz inferior y, al pulsar nuevamente, conmutará al auricular superior para verificar que no queden ruidos apagados ni crujidos.',
      },
      {
        q: '¿Por qué el altavoz del Galaxy A25 no suena o parece estar en modo auriculares tras mojarse?',
        a: 'Si entra agua en la toma de audio de 3.5 mm, el teléfono puede comportarse como si hubiera auriculares conectados y silenciar el altavoz. Dale unos toques suaves contra la mano con esa parte hacia abajo y deja que se seque.',
      },
      {
        q: '¿Cómo protege la expulsión de agua a 165 Hz a un teléfono sin protección sumergible como el A25?',
        a: 'No lo protege. El tono de 165 Hz solo suena por el altavoz y, con la rejilla hacia abajo, puede ayudar a soltar gotas de la abertura. En un teléfono sin clasificación IP, secarlo pronto importa más que cualquier sonido.',
      },
    ],
  },
};

function buildSpanish(device: DeviceData): LocalizedDeviceContent {
  const isEarbuds = device.category === 'earbuds';
  const isWatch = device.category === 'smartwatch';
  const isTablet = device.category === 'tablet';
  const isLaptop = device.category === 'laptop';

  const steps: HowToStep[] = isEarbuds
    ? [
        {
          name: 'Retira los auriculares de tus oídos',
          text: `Sácate ambos auriculares ${device.shortName} antes de iniciar. Las frecuencias de sonido de alto volumen nunca deben reproducirse dentro del canal auditivo.`,
        },
        {
          name: 'Quita las almohadillas de silicona',
          text: 'Si tienen almohadillas de silicona, retíralas para que la malla acústica negra quede expuesta al aire libre.',
        },
        {
          name: 'Coloca la malla del altavoz hacia abajo',
          text: `Apoya los ${device.shortName} con las aberturas de los altavoces orientadas hacia abajo sobre una servilleta o paño seco.`,
        },
        {
          name: 'Reproduce el tono de expulsión de agua 165 Hz',
          text: 'Asegúrate de que el audio se reproduzca por los auriculares conectados, sube el volumen al 100% y deja correr el ciclo de 60 segundos.',
        },
        {
          name: 'Limpia la malla y comprueba el estéreo',
          text: 'Cepilla la malla con suavidad con un cepillo suave y seco y prueba el sonido. El modo Limpiar Polvo es un extra opcional; el sonido no quita la cera pegada.',
        },
      ]
    : isWatch
    ? [
        {
          name: 'Quítate el reloj de la muñeca',
          text: `Desabrocha la correa de tu ${device.shortName} para que la abertura del altavoz no quede tapada.`,
        },
        {
          name: 'Orienta la rejilla del altavoz hacia abajo',
          text: 'Sostén el reloj con las ranuras de los altavoces apuntando hacia abajo sobre una toalla limpia y seca.',
        },
        {
          name: 'Usa la función de agua del reloj',
          text: `Si tu ${device.shortName} tiene una función de bloqueo o expulsión de agua, úsala como indica el fabricante. Una página web no puede reproducir sonido por el altavoz de un reloj.`,
        },
        {
          name: 'Deja secar el reloj',
          text: 'Deja el reloj con el altavoz hacia abajo sobre un paño seco, en un lugar con algo de ventilación.',
        },
        {
          name: 'Seca el exterior y prueba el micrófono/altavoz',
          text: 'Limpia las gotas con un paño de microfibra y comprueba que los sonidos de notificación se oyen claros.',
        },
      ]
    : isTablet || isLaptop
    ? [
        {
          name: 'Desconecta cargadores y accesorios',
          text: `Desconecta auriculares, cables USB-C y cargadores de tu ${device.shortName}.`,
        },
        {
          name: 'Sube el volumen multimedia al 100%',
          text: 'Sube el volumen del sistema.',
        },
        {
          name: 'Inclina el dispositivo hacia las rejillas',
          text: 'Orienta el dispositivo de forma que las aberturas de los altavoces miren hacia abajo sobre un paño seco.',
        },
        {
          name: 'Ejecuta el ciclo de expulsión de agua a 165 Hz',
          text: 'Inicia la herramienta con las rejillas hacia abajo; el tono puede ayudar a soltar gotas de las aberturas.',
        },
        {
          name: 'Seca el contorno y prueba el estéreo',
          text: 'Limpia las rejillas y ejecuta la Prueba de Altavoz para verificar el balance de los canales izquierdo y derecho.',
        },
      ]
    : [
        {
          name: 'Desconecta cables y auriculares Bluetooth',
          text: `Desconecta cables de carga y auriculares inalámbricos para que el audio suene por los altavoces de tu ${device.shortName}.`,
        },
        {
          name: 'Sube el volumen multimedia al 100%',
          text: 'Usa los botones laterales para subir el volumen multimedia al máximo.',
        },
        {
          name: 'Sostén el teléfono boca abajo',
          text: `Mantén tu ${device.shortName} en posición vertical con el altavoz inferior apuntando hacia una toalla o paño seco.`,
        },
        {
          name: 'Inicia el sonido de expulsión de agua a 165 Hz',
          text: 'Toca Iniciar Expulsión y deja sonar el tono de 60 segundos mientras das suaves golpes hacia abajo contra la palma de tu mano.',
        },
        {
          name: 'Seca la rejilla y prueba el sonido',
          text: 'Limpia el exterior con un paño de microfibra y ejecuta la Prueba de Altavoz para comprobar la claridad estéreo.',
        },
      ];

  const customContent = spanishCustomContent[device.slug];

  const technicalTips = customContent
    ? customContent.tips
    : isEarbuds
    ? [
        `Nunca sumerjas tus ${device.shortName} en agua ni los laves bajo el grifo.`,
        'Asegúrate de que el estuche de carga y los auriculares estén 100% secos antes de guardarlos.',
        'Nunca utilices agujas ni objetos punzantes para limpiar la malla acústica; una punta puede rasgarla.',
      ]
    : isWatch
    ? [
        `Si tu ${device.shortName} estuvo en el mar o en una piscina, sigue las indicaciones de aclarado del fabricante antes de secarlo.`,
        'Nunca insertes alfileres en los orificios del micrófono ni en la ranura del altavoz.',
        'No coloques el reloj en el cargador magnético si aún quedan gotas visibles.',
      ]
    : [
        'Si tu teléfono muestra una alerta de "Líquido detectado en el puerto USB", no conectes el cable de carga hasta que esté totalmente seco.',
        'No lo seques con un secador de pelo ni otra fuente de calor.',
        'Nunca introduzcas palillos ni clips en los orificios de los altavoces.',
      ];

  const faqs: DeviceFAQ[] = customContent
    ? customContent.faqs
    : [
    {
      q: `¿Cómo expulsa el sonido de 165 Hz el agua de ${device.shortName}?`,
      a: `El tono de 165 Hz es un sonido grave que se reproduce por el altavoz de ${device.shortName}. Con la rejilla hacia abajo, la vibración puede ayudar a soltar gotas de la abertura. Los resultados varían y no seca el interior del teléfono.`,
    },
    {
      q: `¿Por qué el altavoz de mi ${device.shortName} suena apagado tras mojarse?`,
      a: `El agua que queda en la rejilla puede hacer que el sonido salga bajo o apagado hasta que se seca. Si sigue así cuando el teléfono está completamente seco, contacta con el fabricante o un servicio técnico.`,
    },
    {
      q: `¿Cuántos ciclos de limpieza debo ejecutar?`,
      a: `Empieza con un ciclo de 60 segundos. Si el sonido sigue apagado, seca la rejilla y repite con el altavoz boca abajo; luego deja secar el dispositivo.`,
    },
  ];

  return {
    metaTitle: `Arreglar altavoz de ${device.name}: Sonido para expulsar agua y limpiar audio`,
    metaDescription: `Reproduce un tono de 165 Hz para expulsar agua por el altavoz de ${device.name}. Con la rejilla hacia abajo, puede ayudar a soltar gotas que apagan el sonido.`,
    eyebrow: `Expulsión de Agua y Diagnóstico para ${device.shortName}`,
    heroHeading: `Arreglar altavoz de ${device.shortName} y expulsar agua`,
    heroSubtitle: `Reproduce un tono grave de 165 Hz por el altavoz de ${device.name}, sin instalar apps. Con la rejilla hacia abajo, puede ayudar a soltar gotas de la abertura.`,
    badge: `Expulsor de Agua 165 Hz · ${device.shortName}`,
    grilleSpecs: isEarbuds
      ? 'Malla del altavoz y pequeños orificios de ventilación'
      : isWatch
      ? 'Abertura del altavoz en el lateral de la caja'
      : isTablet || isLaptop
      ? 'Rejillas de altavoz en los laterales o el borde inferior'
      : 'Rejilla del altavoz inferior y auricular superior',
    acousticFreq: 'Tono de 165 Hz + barrido de alta frecuencia',
    recommendedDuration: 'Tono de 165 Hz + barrido de 2,4–14,5 kHz',
    overview: [
      `El ${device.name} tiene protección ${device.ipRating}, pero tras la lluvia, el sudor o una salpicadura puede quedar agua en la rejilla del altavoz y hacer que el sonido salga apagado hasta que se seca.`,
      `Fix The Speaker reproduce un tono grave de 165 Hz en tu navegador, que mucha gente usa después de que entre agua en el altavoz. Los resultados varían y no repara un altavoz dañado.`,
    ],
    steps,
    technicalTips,
    faqs,
  };
}

function buildJapanese(device: DeviceData): LocalizedDeviceContent {
  const isEarbuds = device.category === 'earbuds';
  const isWatch = device.category === 'smartwatch';
  const isTablet = device.category === 'tablet';
  const isLaptop = device.category === 'laptop';

  const steps: HowToStep[] = isEarbuds
    ? [
        {
          name: 'イヤホンを耳から外す',
          text: `水抜きを開始する前に、必ず両耳の${device.shortName}を外してください。大音量の周波数スイープ音を耳元で直接鳴らさないでください。`,
        },
        {
          name: 'イヤーピースを取り外す',
          text: 'シリコンイヤーピースが付いている場合は外し、スピーカーメッシュを露出させます。',
        },
        {
          name: 'スピーカー面を下にして置く',
          text: `乾いたタオルやティッシュの上に、${device.shortName}のスピーカー開口部を下に向けて置きます。`,
        },
        {
          name: '165Hz水抜き音を再生する',
          text: '接続されたイヤホンから音が出ることを確認し、音量を100%にして60秒間の水抜きサイクルを実行します。',
        },
        {
          name: 'メッシュを払いステレオ診断を行う',
          text: '柔らかく乾いたブラシでメッシュを優しく払い、音を確認します。ホコリ掃除モードは先に試せる補助ですが、ベタつく耳垢は音では取れません。',
        },
      ]
    : isWatch
    ? [
        {
          name: 'ウォッチを手首から外す',
          text: `スピーカーの開口部がふさがれないよう、${device.shortName}のバンドを外して手首から外します。`,
        },
        {
          name: '側面のスピーカー穴を下に向ける',
          text: 'ウォッチ側面のスピーカー穴を下に向けて乾いた布の上に構えます。',
        },
        {
          name: 'ウォッチの水抜き機能を使う',
          text: `${device.shortName}に水濡れロックなどの水抜き機能がある場合は、メーカーの説明どおりに使ってください。Webページからウォッチのスピーカーで音を鳴らすことはできません。`,
        },
        {
          name: 'ウォッチを乾かす',
          text: `スピーカー穴を下にして乾いた布の上に置き、風通しのよい場所で乾かします。`,
        },
        {
          name: '水分を拭き取りマイク・スピーカーを確認',
          text: '水滴を拭き取り、通知音や音声がはっきり聞こえるか確認します。',
        },
      ]
    : isTablet || isLaptop
    ? [
        {
          name: '充電ケーブルや周辺機器を外す',
          text: `${device.shortName}からUSBケーブルやイヤホンを外します。`,
        },
        {
          name: 'システム音量を100%にする',
          text: 'システムの音量を上げます。',
        },
        {
          name: 'スピーカー部を下に向ける',
          text: '側部や下部のスピーカー穴が下を向くよう、タオル等の上で傾けます。',
        },
        {
          name: '165Hz水抜き音を実行する',
          text: '水抜き音を再生します。グリルを下に向けると、開口部の水滴が落ちやすくなることがあります。',
        },
        {
          name: '周囲を拭き取りステレオテストを行う',
          text: 'グリルを拭き、左右スピーカーの音質バランスを確認します。',
        },
      ]
    : [
        {
          name: 'ケーブル・Bluetooth機器を外す',
          text: `${device.shortName}の内蔵スピーカーから音が出るよう、充電ケーブルやイヤホンを外します。`,
        },
        {
          name: 'メディア音量を100%にする',
          text: '側面の音量ボタンでメディア音量を最大（100%）に設定します。',
        },
        {
          name: 'スピーカーを下に向けて構える',
          text: `本体下部のスピーカー開口部を下に向けて、乾いたタオルの上で縦に持ちます。`,
        },
        {
          name: '165Hz水抜き音を再生する',
          text: '水抜きボタンをタップし、60秒間のパルス音を鳴らしながら、手のひらで軽くトントンと振動を与えます。',
        },
        {
          name: '水分を拭き取りスピーカーテストを行う',
          text: '拭き取った後、スピーカーテストでクリアな音質が戻ったか確認します。',
        },
      ];

  const technicalTips = isEarbuds
    ? [
        `${device.shortName}を水道の流水で丸洗いしないでください。`,
        'イヤホンと充電ケースが完全に乾くまで、ケースに収納して充電しないでください。',
        '針や爪楊枝などの鋭利なものでメッシュを突かないでください。メッシュが破れるおそれがあります。',
      ]
    : isWatch
    ? [
        `海水やプールで使用した場合は、メーカーのお手入れ方法に従ってから乾かしてください。`,
        'マイク穴やスピーカー穴にクリップ等を差し込まないでください。',
        '水分が残っている状態で充電器に乗せないでください。',
      ]
    : [
        '「充電ポートで液体が検出されました」等の警告が出ている場合は、完全に乾くまで充電ケーブルを挿さないでください。',
        'ドライヤーなどの熱で乾かさないでください。',
        'スピーカー穴に綿棒や金属ピンを差し込まないでください。',
      ];

  const faqs: DeviceFAQ[] = [
    {
      q: `165Hzの音波でなぜ${device.shortName}から水が抜けるのですか？`,
      a: `165Hzは低い音で、スピーカーから再生されます。スピーカーを下に向けて使うと、振動でグリルの水滴が落ちやすくなることがあります。効果には個人差があり、故障したスピーカーは直せません。`,
    },
    {
      q: `水に濡れた後、音がこもる原因は何ですか？`,
      a: `スピーカーのグリルに水滴が残ると、乾くまで音がこもることがあります。完全に乾いてもこもる場合は、メーカーや修理店に相談してください。`,
    },
    {
      q: `何回実行すればいいですか？`,
      a: `まずは1回（60秒）再生してください。まだこもる場合はグリルを拭いてもう一度再生し、その後は本体を乾かしてください。`,
    },
  ];

  return {
    metaTitle: `${device.name}のスピーカー水抜き音 & ホコリ掃除ツール`,
    metaDescription: `${device.name}のスピーカーから165Hzの水抜き音を再生します。グリルを下に向けると、音をこもらせる水滴が落ちやすくなることがあります。`,
    eyebrow: `${device.shortName} スピーカー水抜き & 診断`,
    heroHeading: `${device.shortName} スピーカーの水抜き & こもり解消`,
    heroSubtitle: `アプリ不要で、${device.name}のスピーカーから165Hzの低い音を再生します。グリルを下に向けると、開口部の水滴が落ちやすくなることがあります。`,
    badge: `165 Hz ${device.shortName} 水抜き音`,
    grilleSpecs: isEarbuds
      ? 'スピーカーメッシュと小さな通気口'
      : isWatch
      ? 'ケース側面のスピーカー穴'
      : isTablet || isLaptop
      ? '側面または下部のスピーカーグリル'
      : '下部スピーカーグリルと上部受話口',
    acousticFreq: '165 Hz の低音 ＋ 2.4–14.5 kHz スイープ',
    recommendedDuration: '60〜120秒（1〜2サイクル）',
    overview: [
      `${device.name}は${device.ipRating}の防水仕様ですが、雨や汗、水しぶきのあとにスピーカーグリルに水滴が残り、乾くまで音がこもったり小さくなったりすることがあります。`,
      `Fix The Speakerはブラウザ上で165Hzの低い音を再生します。水に濡れたあとに使う人が多いですが、効果には個人差があり、故障したスピーカーは修理できません。`,
    ],
    steps,
    technicalTips,
    faqs,
  };
}

function buildFrench(device: DeviceData): LocalizedDeviceContent {
  const isEarbuds = device.category === 'earbuds';
  const isWatch = device.category === 'smartwatch';
  const isTablet = device.category === 'tablet';
  const isLaptop = device.category === 'laptop';

  const steps: HowToStep[] = isEarbuds
    ? [
        {
          name: 'Retirez les écouteurs de vos oreilles',
          text: `Enlevez vos ${device.shortName} avant de démarrer. Les sons à fort volume ne doivent jamais être joués directement dans le conduit auditif.`,
        },
        {
          name: 'Retirez les embouts en silicone',
          text: 'Retirez les embouts en silicone pour exposer directement la grille acoustique noire à l’air libre.',
        },
        {
          name: 'Placez la grille du haut-parleur vers le bas',
          text: `Déposez les ${device.shortName} avec la grille acoustique orientée vers le bas sur un mouchoir sec ou un chiffon.`,
        },
        {
          name: 'Lancez l’éjection d’eau à 165 Hz',
          text: 'Assurez-vous que le son sort par les écouteurs, montez le volume à 100% et laissez tourner le cycle de 60 secondes.',
        },
        {
          name: 'Brossez délicatement et testez le son',
          text: 'Brossez délicatement la grille avec une brosse à dents souple et sèche, puis testez l’audio. Le mode Nettoyer Poussière est un extra facultatif ; le son ne retire pas le cérumen collant.',
        },
      ]
    : isWatch
    ? [
        {
          name: 'Retirez la montre de votre poignet',
          text: `Détachez le bracelet de votre ${device.shortName} pour que les cavités du haut-parleur soient dégagées.`,
        },
        {
          name: 'Orientez les ouvertures du haut-parleur vers le bas',
          text: 'Tenez la montre avec les fentes du haut-parleur dirigées vers le bas au-dessus d’un linge sec.',
        },
        {
          name: 'Utilisez la fonction eau de la montre',
          text: `Si votre ${device.shortName} a une fonction de verrouillage ou d’éjection d’eau, utilisez-la comme l’explique le fabricant. Une page web ne peut pas jouer de son sur le haut-parleur d’une montre.`,
        },
        {
          name: 'Laissez sécher la montre',
          text: `Posez la montre haut-parleur vers le bas sur un chiffon sec, dans une pièce un peu aérée.`,
        },
        {
          name: 'Séchez le boîtier et vérifiez le micro/haut-parleur',
          text: 'Essuyez les gouttes avec un chiffon en microfibre et vérifiez que les sons de notification sont clairs.',
        },
      ]
    : isTablet || isLaptop
    ? [
        {
          name: 'Débranchez chargeurs et accessoires',
          text: `Déconnectez tout câble ou casque branché sur votre ${device.shortName}.`,
        },
        {
          name: 'Réglez le volume système à 100%',
          text: 'Montez le volume dans vos réglages audio.',
        },
        {
          name: 'Inclinez l’appareil vers les grilles',
          text: 'Inclinez l’appareil pour que les fentes des haut-parleurs soient dirigées vers le bas sur un tissu sec.',
        },
        {
          name: 'Lancez le cycle d’éjection 165 Hz',
          text: 'Lancez le son avec les grilles vers le bas ; il peut aider à faire sortir les gouttes restées dans les ouvertures.',
        },
        {
          name: 'Séchez et effectuez le test stéréo',
          text: 'Essuyez les grilles et lancez le Test Haut-Parleur pour vérifier l’équilibre des canaux.',
        },
      ]
    : [
        {
          name: 'Débranchez câbles et écouteurs Bluetooth',
          text: `Déconnectez les câbles et appareils audio Bluetooth pour que le son sorte par les haut-parleurs de votre ${device.shortName}.`,
        },
        {
          name: 'Montez le volume média à 100%',
          text: 'Utilisez les boutons latéraux pour régler le volume multimédia à son niveau maximal.',
        },
        {
          name: 'Tenez le téléphone orienté vers le bas',
          text: `Maintenez votre ${device.shortName} verticalement avec le haut-parleur inférieur pointé vers un chiffon propre et sec.`,
        },
        {
          name: 'Lancez le son d’éjection d’eau à 165 Hz',
          text: 'Appuyez sur Lancer l’Éjection et laissez tourner le son pendant 60 secondes en tapotant doucement le châssis contre votre paume.',
        },
        {
          name: 'Séchez la grille et lancez le test audio',
          text: 'Essuyez l’extérieur avec un chiffon doux, puis lancez le Test Haut-Parleur pour confirmer la clarté du son.',
        },
      ];

  const technicalTips = isEarbuds
    ? [
        `Ne plongez jamais vos ${device.shortName} sous l’eau courante.`,
        'Assurez-vous que les écouteurs et le boîtier sont 100% secs avant de les ranger.',
        'N’insérez pas d’objets pointus dans la grille : une pointe peut déchirer le maillage.',
      ]
    : isWatch
    ? [
        `Si votre ${device.shortName} a été dans l’eau de mer ou de piscine, suivez les conseils de rinçage du fabricant avant de la sécher.`,
        'N’insérez jamais d’épingles dans les micros ou les haut-parleurs.',
        'Ne posez pas la montre sur son chargeur si des gouttes sont visibles.',
      ]
    : [
        'Si votre smartphone affiche une notification de liquide dans le port USB-C/Lightning, ne branchez aucun câble avant séchage complet.',
        'Ne séchez pas l’appareil avec un sèche-cheveux ou une autre source de chaleur.',
        'N’insérez jamais d’épingles ou d’objets métalliques dans les trous du haut-parleur.',
      ];

  const faqs: DeviceFAQ[] = [
    {
      q: `Comment le son 165 Hz éjecte-t-il l’eau de ${device.shortName} ?`,
      a: `Le son de 165 Hz est un son grave joué dans le haut-parleur. Grille vers le bas, la vibration peut aider à faire sortir les gouttes de l’ouverture. Les résultats varient et il ne répare pas un haut-parleur endommagé.`,
    },
    {
      q: `Pourquoi le son est-il étouffé après être tombé dans l’eau ?`,
      a: `L’eau restée dans la grille peut étouffer le son jusqu’à ce qu’elle sèche. Si le son reste étouffé une fois le téléphone sec, contactez le fabricant ou un réparateur.`,
    },
    {
      q: `Combien de cycles faut-il lancer ?`,
      a: `Commencez par un cycle de 60 secondes. Si le son reste étouffé, essuyez la grille et relancez un cycle, puis laissez sécher l’appareil.`,
    },
  ];

  return {
    metaTitle: `Réparer le haut-parleur ${device.name} : Son pour éjecter l’eau`,
    metaDescription: `Jouez un son d’éjection d’eau de 165 Hz dans le haut-parleur de ${device.name}. Grille vers le bas, il peut aider à faire sortir les gouttes qui étouffent le son.`,
    eyebrow: `Éjection d’Eau & Diagnostic ${device.shortName}`,
    heroHeading: `Réparer le haut-parleur ${device.shortName} et éjecter l’eau`,
    heroSubtitle: `Jouez un son grave de 165 Hz dans le haut-parleur de ${device.name}, sans application. Grille vers le bas, il peut aider à faire sortir les gouttes restées dans les ouvertures.`,
    badge: `Éjection d’Eau 165 Hz · ${device.shortName}`,
    grilleSpecs: isEarbuds
      ? 'Grille du haut-parleur et petits évents'
      : isWatch
      ? 'Ouverture du haut-parleur sur le côté du boîtier'
      : isTablet || isLaptop
      ? 'Grilles de haut-parleurs sur les côtés ou le bord inférieur'
      : 'Grille du haut-parleur inférieur et écouteur supérieur',
    acousticFreq: 'Son de 165 Hz + balayage de 2,4–14,5 kHz',
    recommendedDuration: '60 à 120 secondes (1 à 2 cycles)',
    overview: [
      `Le ${device.name} bénéficie d’un indice ${device.ipRating}, mais des gouttes d’eau peuvent rester dans la grille du haut-parleur après la pluie, la sueur ou une éclaboussure et étouffer le son jusqu’à ce qu’elles sèchent.`,
      `Fix The Speaker joue un son grave de 165 Hz dans votre navigateur. Beaucoup de gens l’utilisent après un contact avec l’eau ; les résultats varient et il ne répare pas un haut-parleur endommagé.`,
    ],
    steps,
    technicalTips,
    faqs,
  };
}

function buildGerman(device: DeviceData): LocalizedDeviceContent {
  const isEarbuds = device.category === 'earbuds';
  const isWatch = device.category === 'smartwatch';
  const isTablet = device.category === 'tablet';
  const isLaptop = device.category === 'laptop';

  const steps: HowToStep[] = isEarbuds
    ? [
        {
          name: 'Kopfhörer aus den Ohren nehmen',
          text: `Nehmen Sie beide ${device.shortName} aus den Ohren. Laute Frequenztöne dürfen niemals im Gehörgang abgespielt werden.`,
        },
        {
          name: 'Silikon-Aufsätze abnehmen',
          text: 'Entfernen Sie die Silikon-Ohrpolster, damit das Lautsprechergitter frei liegt.',
        },
        {
          name: 'Lautsprecheröffnung nach unten legen',
          text: `Legen Sie die ${device.shortName} mit der Gitteröffnung nach unten auf ein trockenes Tuch.`,
        },
        {
          name: '165-Hz-Wasser-Auswurf starten',
          text: 'Lautstärke auf 100% stellen und den 60-Sekunden-Auswurfton abspielen.',
        },
        {
          name: 'Gitter sanft bürsten & Audio testen',
          text: 'Das Gitter vorsichtig mit einer weichen, trockenen Zahnbürste abbürsten und testen. Der Staubreiniger-Modus ist ein optionaler Schritt; klebriges Ohrenschmalz löst ein Ton nicht.',
        },
      ]
    : isWatch
    ? [
        {
          name: 'Uhr vom Handgelenk nehmen',
          text: `Lösen Sie das Armband Ihrer ${device.shortName}, damit die seitlichen Lautsprecheröffnungen frei liegen.`,
        },
        {
          name: 'Lautsprecher nach unten halten',
          text: 'Halten Sie die Uhr mit den Lautsprecherschlitzen nach unten über ein Tuch.',
        },
        {
          name: 'Wasserfunktion der Uhr nutzen',
          text: `Hat Ihre ${device.shortName} eine Wassersperre oder Wasser-Auswurf-Funktion, nutzen Sie sie wie vom Hersteller beschrieben. Eine Webseite kann keinen Ton über den Lautsprecher einer Uhr abspielen.`,
        },
        {
          name: 'Uhr trocknen lassen',
          text: `Legen Sie die Uhr mit dem Lautsprecher nach unten auf ein trockenes Tuch in einen gut belüfteten Raum.`,
        },
        {
          name: 'Gehäuse abtrocknen & testen',
          text: 'Wassertropfen abwischen und prüfen, ob Benachrichtigungstöne klar klingen.',
        },
      ]
    : isTablet || isLaptop
    ? [
        {
          name: 'Kabel & Zubehör trennen',
          text: `Trennen Sie Ladekabel und Kopfhörer von Ihrem ${device.shortName}.`,
        },
        {
          name: 'Systemlautstärke auf 100% erhöhen',
          text: 'Stellen Sie die Ausgabelautstärke hoch.',
        },
        {
          name: 'Gerät mit Lautsprechern nach unten neigen',
          text: 'Neigen Sie das Gerät so, dass die Lautsprecherschlitze nach unten auf ein trockenes Tuch zeigen.',
        },
        {
          name: '165-Hz-Wasser-Auswurf starten',
          text: 'Starten Sie den Ton und halten Sie das Gerät mit dem Lautsprecher nach unten; das kann helfen, Tropfen aus den Öffnungen zu lösen.',
        },
        {
          name: 'Gitter abtrocknen & Stereo testen',
          text: 'Wischen Sie die Öffnungen ab und testen Sie die Audiowiedergabe.',
        },
      ]
    : [
        {
          name: 'Kabel & Bluetooth trennen',
          text: `Trennen Sie Ladekabel und Bluetooth-Kopfhörer, damit der Ton über die internen Lautsprecher Ihrer ${device.shortName} ausgegeben wird.`,
        },
        {
          name: 'Medienlautstärke auf 100% erhöhen',
          text: 'Nutzen Sie die Lautstärketasten, um die Medienlautstärke auf das Maximum zu stellen.',
        },
        {
          name: 'Gerät mit Lautsprecher nach unten halten',
          text: `Halten Sie Ihr ${device.shortName} senkrecht mit den unteren Lautsprecheröffnungen nach unten über ein trockenes Tuch.`,
        },
        {
          name: '165-Hz-Wasser-Auswurf starten',
          text: 'Tippen Sie auf Auswurf Starten und klopfen Sie das Gerät während des Tons leicht gegen den Handballen.',
        },
        {
          name: 'Gitter abtrocknen & Lautsprecher-Test durchführen',
          text: 'Trocknen Sie die Außenseite ab und prüfen Sie mit dem Lautsprecher-Test die Stereo-Kanäle.',
        },
      ];

  const technicalTips = isEarbuds
    ? [
        `Tauchen Sie Ihre ${device.shortName} niemals unter fließendes Wasser.`,
        'Ladecase und Kopfhörer vor dem Einsetzen vollständig trocknen lassen.',
        'Keine spitzen Gegenstände in das Lautsprechergitter einführen.',
      ]
    : isWatch
    ? [
        `War Ihre ${device.shortName} im Meer oder Pool, folgen Sie den Spülhinweisen des Herstellers, bevor Sie sie trocknen.`,
        'Keine Nadeln in Mikrofon- oder Lautsprecheröffnungen stecken.',
        'Nicht auf das magnetische Ladegerät legen, wenn noch Tropfen sichtbar sind.',
      ]
    : [
        'Falls eine Meldung über Flüssigkeit im Ladeanschluss erscheint, warten Sie mit dem Laden, bis alles trocken ist.',
        'Trocknen Sie das Gerät nicht mit einem Föhn oder einer anderen Wärmequelle.',
        'Führen Sie niemals Nadeln oder spitze Gegenstände in die Lautsprecheröffnungen ein.',
      ];

  const faqs: DeviceFAQ[] = [
    {
      q: `Was bewirkt der 165-Hz-Ton bei ${device.shortName}?`,
      a: `Der 165-Hz-Ton ist ein tiefer Ton, der über den Lautsprecher von ${device.shortName} gespielt wird. Mit dem Gitter nach unten kann die Bewegung des Lautsprechers helfen, Tropfen aus der Öffnung zu lösen. Die Ergebnisse sind unterschiedlich, und einen beschädigten Lautsprecher repariert er nicht.`,
    },
    {
      q: `Warum klingt mein Lautsprecher nach Wasserkontakt dumpf?`,
      a: `Wasser im Lautsprechergitter kann den Klang dämpfen, bis es getrocknet ist. Klingt er nach dem vollständigen Trocknen noch dumpf, wenden Sie sich an den Hersteller oder eine Werkstatt.`,
    },
    {
      q: `Wie viele Durchläufe sind nötig?`,
      a: `Beginnen Sie mit einem Durchlauf (60 s). Klingt es noch dumpf, wischen Sie das Gitter ab, spielen Sie den Ton erneut ab und lassen Sie das Gerät dann trocknen.`,
    },
  ];

  return {
    metaTitle: `${device.name} Lautsprecher reparieren: Wasser auswerfen & reinigen`,
    metaDescription: `Spielen Sie einen 165-Hz-Wasser-Auswurf-Ton über den Lautsprecher von ${device.name}. Mit dem Gitter nach unten kann er helfen, Tropfen zu lösen, die den Klang dämpfen.`,
    eyebrow: `${device.shortName} Wasser-Auswurf & Diagnose`,
    heroHeading: `${device.shortName} Lautsprecher reparieren & Wasser auswerfen`,
    heroSubtitle: `Spielen Sie ohne App einen tiefen 165-Hz-Ton über den Lautsprecher von ${device.name}. Mit dem Gitter nach unten kann er helfen, Tropfen in den Öffnungen zu lösen.`,
    badge: `165 Hz ${device.shortName} Wasser-Auswurf`,
    grilleSpecs: isEarbuds
      ? 'Lautsprechergitter und kleine Öffnungen'
      : isWatch
      ? 'Lautsprecheröffnung an der Seite des Gehäuses'
      : isTablet || isLaptop
      ? 'Lautsprechergitter an den Seiten oder an der Unterkante'
      : 'Unteres Lautsprechergitter und obere Hörmuschel',
    acousticFreq: '165-Hz-Tiefton + 2,4–14,5-kHz-Sweep',
    recommendedDuration: '60–120 Sekunden (1–2 Zyklen)',
    overview: [
      `Das ${device.name} ist nach ${device.ipRating} geschützt, doch nach Regen, Schweiß oder Spritzwasser können Wassertropfen im Lautsprechergitter bleiben und den Klang dämpfen, bis sie trocknen.`,
      `Fix The Speaker spielt im Browser einen tiefen 165-Hz-Ton. Viele nutzen ihn nach Wasserkontakt; die Ergebnisse sind unterschiedlich, und einen beschädigten Lautsprecher repariert er nicht.`,
    ],
    steps,
    technicalTips,
    faqs,
  };
}

function buildPortuguese(device: DeviceData): LocalizedDeviceContent {
  const isEarbuds = device.category === 'earbuds';
  const isWatch = device.category === 'smartwatch';
  const isTablet = device.category === 'tablet';
  const isLaptop = device.category === 'laptop';

  const steps: HowToStep[] = isEarbuds
    ? [
        {
          name: 'Retire os fones dos ouvidos',
          text: `Tire ambos os ${device.shortName} dos ouvidos antes de começar. Frequências em alto volume nunca devem ser reproduzidas no canal auditivo.`,
        },
        {
          name: 'Remova as pontas de silicone',
          text: 'Se houver borrachinhas de silicone, retire-as para expor a grade acústica preta ao ar livre.',
        },
        {
          name: 'Coloque a grade virada para baixo',
          text: `Apoie os ${device.shortName} com as saídas de som para baixo sobre um pano ou papel seco.`,
        },
        {
          name: 'Inicie a ejeção de água em 165 Hz',
          text: 'Coloque o volume em 100% nos fones conectados e execute o ciclo de 60 segundos.',
        },
        {
          name: 'Escove a grade e faça o teste estéreo',
          text: 'Passe uma escova macia e seca na grade e teste o som. O modo Limpar Poeira é um extra opcional; o som não remove cera grudada.',
        },
      ]
    : isWatch
    ? [
        {
          name: 'Tire o relógio do pulso',
          text: `Solte a pulseira do seu ${device.shortName} para liberar as saídas de áudio laterais.`,
        },
        {
          name: 'Aponte o alto-falante para baixo',
          text: 'Segure o relógio com as aberturas do alto-falante viradas para baixo sobre um pano seco.',
        },
        {
          name: 'Use a função de água do relógio',
          text: `Se o seu ${device.shortName} tiver uma função de bloqueio ou ejeção de água, use-a como o fabricante explica. Uma página da web não consegue tocar som no alto-falante de um relógio.`,
        },
        {
          name: 'Deixe o relógio secar',
          text: `Deixe o relógio com o alto-falante para baixo sobre um pano seco, em um lugar ventilado.`,
        },
        {
          name: 'Seque e teste o áudio',
          text: 'Limpe as gotas com um pano de microfibra e veja se os sons de notificação estão nítidos.',
        },
      ]
    : isTablet || isLaptop
    ? [
        {
          name: 'Desconecte cabos e fones',
          text: `Desconecte cabos USB e fones de ouvido do seu ${device.shortName}.`,
        },
        {
          name: 'Aumente o volume para 100%',
          text: 'Aumente o volume do sistema.',
        },
        {
          name: 'Incline o aparelho para as grades',
          text: 'Incline o dispositivo com as aberturas de som viradas para baixo sobre um pano seco.',
        },
        {
          name: 'Execute o ciclo de 165 Hz',
          text: 'Inicie o som com as grades para baixo; ele pode ajudar a soltar gotas das aberturas.',
        },
        {
          name: 'Seque e faça o teste estéreo',
          text: 'Limpe as saídas e execute o Teste de Alto-Falante para verificar o equilíbrio.',
        },
      ]
    : [
        {
          name: 'Desconecte cabos e fones Bluetooth',
          text: `Desconecte o carregador e fones sem fio para que o áudio saia pelos alto-falantes do ${device.shortName}.`,
        },
        {
          name: 'Aumente o volume para 100%',
          text: 'Use os botões laterais para colocar o volume de mídia no nível máximo.',
        },
        {
          name: 'Segure o celular virado para baixo',
          text: `Mantenha seu ${device.shortName} na vertical com o alto-falante inferior apontado para uma toalha seca.`,
        },
        {
          name: 'Inicie o som de ejeção de 165 Hz',
          text: 'Toque em Iniciar Ejeção e deixe o som de 60s tocar dando leves batidinhas na palma da mão.',
        },
        {
          name: 'Seque a grade e teste o som',
          text: 'Limpe o exterior com pano de microfibra e faça o Teste de Alto-Falante.',
        },
      ];

  const technicalTips = isEarbuds
    ? [
        `Nunca lave seus ${device.shortName} em água corrente.`,
        'Certifique-se de que os fones e o estojo estejam 100% secos antes de recarregar.',
        'Não use agulhas ou objetos pontiagudos para limpar a grade.',
      ]
    : isWatch
    ? [
        `Se o seu ${device.shortName} esteve no mar ou na piscina, siga as orientações de enxágue do fabricante antes de secá-lo.`,
        'Não insira clipes nos orifícios de microfone ou alto-falante.',
        'Não coloque no carregador se houver gotas visíveis.',
      ]
    : [
        'Se o aparelho exibir aviso de umidade na porta USB, não conecte o carregador até secar por completo.',
        'Não seque o aparelho com secador de cabelo ou outra fonte de calor.',
        'Nunca insira agulhas ou objetos pontiagudos nos orifícios do alto-falante.',
      ];

  const faqs: DeviceFAQ[] = [
    {
      q: `O que o som de 165 Hz faz no ${device.shortName}?`,
      a: `O som de 165 Hz é um tom grave tocado pelo alto-falante do ${device.shortName}. Com a grade virada para baixo, o movimento do alto-falante pode ajudar a soltar gotas da abertura. Os resultados variam, e ele não conserta um alto-falante danificado.`,
    },
    {
      q: `Por que o som fica abafado após molhar?`,
      a: `A água que fica na grade pode deixar o som abafado até secar. Se continuar abafado com o aparelho totalmente seco, procure o fabricante ou uma assistência técnica.`,
    },
    {
      q: `Quantos ciclos devo executar?`,
      a: `Comece com um ciclo de 60s. Se ainda estiver abafado, seque a grade, repita e depois deixe o aparelho secar.`,
    },
  ];

  return {
    metaTitle: `Consertar alto-falante ${device.name}: Som para ejetar água`,
    metaDescription: `Toque um som de 165 Hz para ejetar água pelo alto-falante do ${device.name}. Com a grade para baixo, ele pode ajudar a soltar gotas que abafam o som.`,
    eyebrow: `Ejeção de Água e Diagnóstico para ${device.shortName}`,
    heroHeading: `Consertar alto-falante de ${device.shortName} e ejetar água`,
    heroSubtitle: `Toque um tom grave de 165 Hz pelo alto-falante do ${device.name}, direto no navegador. Com a grade para baixo, ele pode ajudar a soltar gotas presas na abertura.`,
    badge: `Ejetor de Água 165 Hz · ${device.shortName}`,
    grilleSpecs: isEarbuds
      ? 'Grade do alto-falante e pequenas saídas de ar'
      : isWatch
      ? 'Abertura do alto-falante na lateral da caixa'
      : isTablet || isLaptop
      ? 'Grades de alto-falante nas laterais ou na borda inferior'
      : 'Grade do alto-falante inferior e fone superior',
    acousticFreq: 'Tom de 165 Hz + varredura de 2,4–14,5 kHz',
    recommendedDuration: '60 a 120 segundos (1 a 2 ciclos)',
    overview: [
      `O ${device.name} tem proteção ${device.ipRating}, mas depois de chuva, suor ou respingos podem ficar gotas na grade do alto-falante, deixando o som abafado até secarem.`,
      `O Fix The Speaker toca um tom grave de 165 Hz no navegador. Muita gente usa depois de contato com água; os resultados variam, e ele não conserta um alto-falante danificado.`,
    ],
    steps,
    technicalTips,
    faqs,
  };
}

function buildKorean(device: DeviceData): LocalizedDeviceContent {
  const isEarbuds = device.category === 'earbuds';
  const isWatch = device.category === 'smartwatch';
  const isTablet = device.category === 'tablet';
  const isLaptop = device.category === 'laptop';

  const steps: HowToStep[] = isEarbuds
    ? [
        {
          name: '이어폰을 귀에서 빼기',
          text: `${device.shortName}을 귀에서 뺀 후 진행하세요. 고음량 주파수를 귓속에서 재생하면 안 됩니다.`,
        },
        {
          name: '실리콘 이어팁 분리',
          text: '이어팁을 분리하여 스피커 망이 외부로 노출되도록 합니다.',
        },
        {
          name: '스피커 망을 아래로 향해 놓기',
          text: `마른 수건 위에 ${device.shortName} 스피커 구멍이 아래를 향하도록 놓습니다.`,
        },
        {
          name: '165Hz 물빼기 소리 재생',
          text: '이어폰 볼륨을 100%로 설정하고 60초간 물빼기 사운드를 실행합니다.',
        },
        {
          name: '먼지 청소 및 좌우 밸런스 점검',
          text: '부드럽고 마른 칫솔로 그릴을 가볍게 털어낸 뒤 소리를 확인합니다. 먼지 청소 모드는 선택 사항이며, 끈적한 귀지는 소리로 제거되지 않습니다.',
        },
      ]
    : isWatch
    ? [
        {
          name: '워치를 손목에서 풀기',
          text: `${device.shortName} 측면 스피커 구멍이 가려지지 않도록 손목에서 풉니다.`,
        },
        {
          name: '스피커 구멍을 아래로 향하기',
          text: '마른 천 위에서 스피커 슬롯이 아래로 가도록 쥡니다.',
        },
        {
          name: '시계의 물 관련 기능 사용',
          text: `${device.shortName}에 방수 잠금이나 물빼기 기능이 있다면 제조사 안내대로 사용하세요. 웹페이지는 시계 스피커로 소리를 재생할 수 없습니다.`,
        },
        {
          name: '시계 말리기',
          text: `스피커 구멍이 아래를 향하도록 마른 천 위에 두고 통풍이 되는 곳에서 말립니다.`,
        },
        {
          name: '물기 닦고 마이크/스피커 확인',
          text: '물기를 닦아내고 알림음이나 음성이 또렷하게 들리는지 확인합니다.',
        },
      ]
    : isTablet || isLaptop
    ? [
        {
          name: '충전 케이블 및 이어폰 분리',
          text: `${device.shortName}에 연결된 충전선과 액세서리를 분리합니다.`,
        },
        {
          name: '시스템 볼륨 100% 설정',
          text: '시스템 볼륨을 올립니다.',
        },
        {
          name: '스피커 그릴을 아래로 기울이기',
          text: '기기 스피커 구멍이 마른 천 쪽으로 아래를 향하도록 기울여 놓습니다.',
        },
        {
          name: '165Hz 물빼기 음파 실행',
          text: '물빼기 소리를 재생합니다. 그릴을 아래로 향하게 하면 입구의 물방울이 떨어지는 데 도움이 될 수 있습니다.',
        },
        {
          name: '외관 건조 및 스테레오 진단',
          text: '스피커 그릴을 닦고 스피커 테스트로 좌우 채널 균형을 점검합니다.',
        },
      ]
    : [
        {
          name: '케이블 및 블루투스 해제',
          text: `${device.shortName} 내장 스피커로 소리가 출력되도록 충전선과 이어폰을 분리합니다.`,
        },
        {
          name: '미디어 볼륨 100% 설정',
          text: '스피커 공기압을 높이기 위해 미디어 볼륨을 최대로 올립니다.',
        },
        {
          name: '스피커가 아래를 향하게 들기',
          text: `${device.shortName} 하단 스피커가 아래를 향하도록 수직으로 세워 잡습니다.`,
        },
        {
          name: '165Hz 물빼기 주파수 재생',
          text: '물빼기 시작을 누르고 60초간 펄스음을 재생하며 손바닥으로 가볍게 털어줍니다.',
        },
        {
          name: '물기 닦고 스피커 테스트',
          text: '마른 천으로 닦은 후 스피커 테스트로 소리의 선명함을 점검합니다.',
        },
      ];

  const technicalTips = isEarbuds
    ? [
        `${device.shortName}을 물에 담그거나 흐르는 물로 세척하지 마세요.`,
        '이어폰과 충전 케이스가 완전히 마를 때까지 케이스에 넣지 마세요.',
        '스피커 망을 뾰족한 바늘이나 핀으로 찌르지 마세요. 망이 찢어질 수 있습니다.',
      ]
    : isWatch
    ? [
        `바닷물이나 수영장 물에 닿았다면 제조사의 세척 안내를 따른 뒤 말리세요.`,
        '마이크나 스피커 구멍에 바늘을 찌르지 마세요.',
        '물기가 남아있는 상태에서 무선 충전기에 올리지 마세요.',
      ]
    : [
        '충전 단자 액체 감지 알림이 떠 있다면 물기가 완전히 마를 때까지 충전기를 꽂지 마세요.',
        '헤어드라이어 같은 열로 말리지 마세요.',
        '스피커 구멍에 바늘이나 이쑤시개를 찌르지 마세요.',
      ];

  const faqs: DeviceFAQ[] = [
    {
      q: `165Hz 소리가 어떻게 ${device.shortName}에서 물을 빼내나요?`,
      a: `165Hz는 낮은 소리로, 스피커로 재생됩니다. 그릴을 아래로 향하게 하면 진동이 물방울을 떨어뜨리는 데 도움이 될 수 있습니다. 결과는 사람마다 다르며 고장 난 스피커는 고칠 수 없습니다.`,
    },
    {
      q: `물에 젖은 후 소리가 먹먹한 이유는?`,
      a: `스피커 망에 남은 물방울은 마를 때까지 소리를 먹먹하게 만들 수 있습니다. 완전히 마른 뒤에도 먹먹하면 제조사나 수리점에 문의하세요.`,
    },
    {
      q: `몇 번 실행해야 하나요?`,
      a: `먼저 60초 1회 재생하세요. 여전히 먹먹하면 그릴을 닦고 한 번 더 재생한 뒤 기기를 말리세요.`,
    },
  ];

  return {
    metaTitle: `${device.name} 스피커 물빼기: 음파 소리로 물 배출 및 먼지 청소`,
    metaDescription: `${device.name} 스피커로 165Hz 물빼기 소리를 재생하세요. 그릴을 아래로 향하게 하면 소리를 먹먹하게 하는 물방울이 떨어지는 데 도움이 될 수 있습니다.`,
    eyebrow: `${device.shortName} 스피커 물빼기 및 자가진단`,
    heroHeading: `${device.shortName} 스피커 물빼기 & 먹먹한 소리 해결`,
    heroSubtitle: `앱 설치 없이 브라우저에서 165Hz 낮은 소리를 재생합니다. ${device.name} 스피커가 물에 젖은 뒤 사용하는 분들이 많지만, 결과는 사람마다 다릅니다.`,
    badge: `165 Hz ${device.shortName} 물빼기 사운드`,
    grilleSpecs: isEarbuds
      ? '스피커 망과 작은 통기구'
      : isWatch
      ? '케이스 측면의 스피커 구멍'
      : isTablet || isLaptop
      ? '측면 또는 하단의 스피커 그릴'
      : '하단 스피커 그릴과 상단 수화부',
    acousticFreq: '165 Hz 낮은 소리 + 2.4–14.5 kHz 스윕',
    recommendedDuration: '60~120초 (1~2회 반복)',
    overview: [
      `${device.name}은(는) ${device.ipRating} 방수를 지원하지만, 비나 땀, 물튀김 뒤 스피커 망에 물방울이 남아 마를 때까지 소리가 먹먹해질 수 있습니다.`,
      `Fix The Speaker는 웹 브라우저에서 165Hz 낮은 소리를 재생합니다. 물에 젖은 뒤 사용하는 분들이 많지만, 결과는 사람마다 다르며 고장 난 스피커는 고칠 수 없습니다.`,
    ],
    steps,
    technicalTips,
    faqs,
  };
}

function buildItalian(device: DeviceData): LocalizedDeviceContent {
  const isEarbuds = device.category === 'earbuds';
  const isWatch = device.category === 'smartwatch';
  const isTablet = device.category === 'tablet';
  const isLaptop = device.category === 'laptop';

  const steps: HowToStep[] = isEarbuds
    ? [
        {
          name: 'Rimuovi gli auricolari dalle orecchie',
          text: `Togli entrambi i ${device.shortName} prima di iniziare. I toni ad alto volume non vanno mai riprodotti nel condotto uditivo.`,
        },
        {
          name: 'Rimuovi i gommini in silicone',
          text: 'Rimuovi i gommini in silicone per esporre la retina dell’altoparlante all’aria.',
        },
        {
          name: 'Posiziona la retina verso il basso',
          text: `Appoggia i ${device.shortName} con le uscite audio rivolte verso il basso su un panno asciutto.`,
        },
        {
          name: 'Avvia l’espulsione dell’acqua a 165 Hz',
          text: 'Porta il volume al 100% sugli auricolari connessi ed esegui il ciclo di 60 secondi.',
        },
        {
          name: 'Spazzola la retina e verifica l’audio',
          text: 'Spazzola delicatamente la griglia con uno spazzolino morbido e asciutto, poi fai il test stereo. La modalità Pulisci Polvere è un passaggio facoltativo; il suono non toglie il cerume appiccicoso.',
        },
      ]
    : isWatch
    ? [
        {
          name: 'Togli l’orologio dal polso',
          text: `Slaccia il cinturino del tuo ${device.shortName} per liberare le fessure audio laterali.`,
        },
        {
          name: 'Orienta le fessure verso il basso',
          text: 'Tieni l’orologio con le feritoie del diffusore rivolte verso il basso su un panno asciutto.',
        },
        {
          name: 'Usa la funzione acqua dell’orologio',
          text: `Se il tuo ${device.shortName} ha una funzione di blocco o espulsione dell’acqua, usala come indica il produttore. Una pagina web non può riprodurre suoni dall’altoparlante di un orologio.`,
        },
        {
          name: 'Lascia asciugare l’orologio',
          text: `Appoggia l’orologio con l’altoparlante verso il basso su un panno asciutto, in un ambiente un po’ ventilato.`,
        },
        {
          name: 'Asciuga la cassa e prova microfono/audio',
          text: 'Asciuga le goccioline con un panno in microfibra e verifica che i suoni di notifica siano chiari.',
        },
      ]
    : isTablet || isLaptop
    ? [
        {
          name: 'Scollega cavi e accessori',
          text: `Scollega cavi USB e cuffie dal tuo ${device.shortName}.`,
        },
        {
          name: 'Imposta il volume al 100%',
          text: 'Alza il volume di sistema.',
        },
        {
          name: 'Inclina il dispositivo verso le griglie',
          text: 'Orienta il dispositivo in modo che le feritoie degli altoparlanti guardino verso il basso su un panno asciutto.',
        },
        {
          name: 'Avvia il ciclo a 165 Hz',
          text: 'Avvia il suono con le griglie rivolte verso il basso; può aiutare a far uscire le gocce dalle aperture.',
        },
        {
          name: 'Asciuga e verifica lo stereo',
          text: 'Pulisci le griglie e avvia il Test Altoparlante per verificare il bilanciamento.',
        },
      ]
    : [
        {
          name: 'Scollega cavi e cuffie Bluetooth',
          text: `Scollega cavi e cuffie in modo che l’audio venga riprodotto dagli altoparlanti del tuo ${device.shortName}.`,
        },
        {
          name: 'Porta il volume multimediale al 100%',
          text: 'Usa i tasti laterali per impostare il volume multimediale al massimo.',
        },
        {
          name: 'Tieni il telefono rivolto verso il basso',
          text: `Mantieni il tuo ${device.shortName} in verticale con la griglia inferiore rivolta verso un panno asciutto.`,
        },
        {
          name: 'Riproduci il suono di espulsione a 165 Hz',
          text: 'Tocca Avvia Espulsione e lascia suonare per 60 secondi picchiettando delicatamente il telefono sul palmo.',
        },
        {
          name: 'Asciuga la griglia e prova l’altoparlante',
          text: 'Pulisci l’esterno con un panno in microfibra e avvia il Test Altoparlante per verificare la qualità stereo.',
        },
      ];

  const technicalTips = isEarbuds
    ? [
        `Non immergere mai i tuoi ${device.shortName} in acqua corrente.`,
        'Assicurati che auricolari e custodia siano completamente asciutti prima di ricaricare.',
        'Non usare oggetti appuntiti sulla retina: una punta può strapparla.',
      ]
    : isWatch
    ? [
        `Se il tuo ${device.shortName} è stato in mare o in piscina, segui le indicazioni di risciacquo del produttore prima di asciugarlo.`,
        'Non inserire spilli nei fori del microfono o dell’altoparlante.',
        'Non appoggiare sul caricabatterie se sono presenti gocce d’acqua.',
      ]
    : [
        'Se il telefono mostra l’avviso di liquido nella porta USB, non collegare il cavo finché non è asciutto.',
        'Non asciugare il dispositivo con l’asciugacapelli o altre fonti di calore.',
        'Non inserire aghi o oggetti appuntiti nei fori dell’altoparlante.',
      ];

  const faqs: DeviceFAQ[] = [
    {
      q: `In che modo il suono a 165 Hz espelle l’acqua da ${device.shortName}?`,
      a: `Il tono a 165 Hz è un suono basso riprodotto dall’altoparlante di ${device.shortName}. Con la griglia verso il basso, la vibrazione può aiutare a far uscire le gocce dall’apertura. I risultati variano e non ripara un altoparlante danneggiato.`,
    },
    {
      q: `Perché il suono è ovattato dopo il contatto con l’acqua?`,
      a: `L’acqua rimasta nella griglia può rendere il suono ovattato finché non si asciuga. Se resta ovattato quando il dispositivo è completamente asciutto, contatta il produttore o un centro assistenza.`,
    },
    {
      q: `Quanti cicli bisogna fare?`,
      a: `Inizia con un ciclo di 60s. Se il suono resta ovattato, asciuga la griglia, ripeti e poi lascia asciugare il dispositivo.`,
    },
  ];

  return {
    metaTitle: `Riparare altoparlante ${device.name}: Suono per espellere acqua`,
    metaDescription: `Riproduci un tono a 165 Hz per espellere l’acqua dall’altoparlante di ${device.name}. Con la griglia verso il basso, può aiutare a far uscire le gocce che rendono il suono ovattato.`,
    eyebrow: `Espulsione Acqua e Diagnostica ${device.shortName}`,
    heroHeading: `Riparare altoparlante ${device.shortName} ed espellere l’acqua`,
    heroSubtitle: `Riproduci un tono basso a 165 Hz dall’altoparlante di ${device.name}, senza scaricare app. Con la griglia verso il basso, può aiutare a far uscire le gocce rimaste nelle aperture.`,
    badge: `Espulsione Acqua 165 Hz · ${device.shortName}`,
    grilleSpecs: isEarbuds
      ? 'Retina dell’altoparlante e piccole prese d’aria'
      : isWatch
      ? 'Apertura dell’altoparlante sul lato della cassa'
      : isTablet || isLaptop
      ? 'Griglie degli altoparlanti sui lati o sul bordo inferiore'
      : 'Griglia dell’altoparlante inferiore e capsula superiore',
    acousticFreq: 'Tono a 165 Hz + sweep da 2,4–14,5 kHz',
    recommendedDuration: '60–120 secondi (1–2 cicli)',
    overview: [
      `Il ${device.name} è dotato di protezione ${device.ipRating}, ma dopo pioggia, sudore o schizzi l’acqua può rimanere nella griglia dell’altoparlante e rendere il suono ovattato finché non si asciuga.`,
      `Fix The Speaker riproduce nel browser un tono basso a 165 Hz. Molte persone lo usano dopo un contatto con l’acqua; i risultati variano e non ripara un altoparlante danneggiato.`,
    ],
    steps,
    technicalTips,
    faqs,
  };
}

export function getLocalizedDevice(device: DeviceData, lang: SupportedLang = 'en'): DeviceData {
  if (lang === 'en') return device;

  // Generated sentences use the name without catalogue qualifiers such as "(All Models)".
  const textDevice: DeviceData = { ...device, name: device.name.replace(/\s*\([^)]*\)/g, '') };
  let localized: LocalizedDeviceContent;

  switch (lang) {
    case 'es':
      localized = buildSpanish(textDevice);
      break;
    case 'ja':
      localized = buildJapanese(textDevice);
      break;
    case 'fr':
      localized = buildFrench(textDevice);
      break;
    case 'de':
      localized = buildGerman(textDevice);
      break;
    case 'pt':
      localized = buildPortuguese(textDevice);
      break;
    case 'ko':
      localized = buildKorean(textDevice);
      break;
    case 'it':
      localized = buildItalian(textDevice);
      break;
    default:
      return device;
  }

  return {
    ...device,
    metaTitle: localized.metaTitle,
    metaDescription: localized.metaDescription,
    eyebrow: localized.eyebrow,
    heroHeading: localized.heroHeading,
    heroSubtitle: localized.heroSubtitle,
    badge: localized.badge,
    grilleSpecs: localized.grilleSpecs || device.grilleSpecs,
    acousticFreq: localized.acousticFreq || device.acousticFreq,
    recommendedDuration: localized.recommendedDuration || device.recommendedDuration,
    overview: localized.overview,
    steps: localized.steps,
    technicalTips: localized.technicalTips,
    faqs: localized.faqs,
  };
}
