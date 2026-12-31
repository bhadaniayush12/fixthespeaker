export type DeviceBrand =
  | 'Apple'
  | 'Samsung'
  | 'Google'
  | 'Xiaomi'
  | 'OnePlus'
  | 'Vivo'
  | 'Oppo'
  | 'Realme'
  | 'Motorola'
  | 'Universal';

export type DeviceCategory = 'smartphone' | 'earbuds' | 'smartwatch' | 'tablet' | 'laptop' | 'hub';

export interface HowToStep {
  name: string;
  text: string;
}

export interface DeviceFAQ {
  q: string;
  a: string;
}

export interface DeviceData {
  slug: string;
  name: string;
  shortName: string;
  brand: DeviceBrand;
  category: DeviceCategory;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroHeading: string;
  heroSubtitle: string;
  badge: string;
  ipRating: string;
  grilleSpecs: string;
  acousticFreq: string;
  recommendedDuration: string;
  compatibilityList: string[];
  overview: string[];
  steps: HowToStep[];
  technicalTips: string[];
  faqs: DeviceFAQ[];
  relatedSlugs: string[];
}

interface RawDeviceDef {
  slug: string;
  name: string;
  shortName: string;
  brand: DeviceBrand;
  category: DeviceCategory;
  ipRating: string;
  grilleSpecs?: string;
  acousticFreq?: string;
  recommendedDuration?: string;
  compat?: string[];
  customTips?: string[];
  customFaqs?: DeviceFAQ[];
  relatedSlugs?: string[];
}

// -------------------------------------------------------------
// Short English intros for the device pages that are built in English.
// Each one uses only facts already sourced in src/data/deviceSpecifics.ts for that device
// (speaker layout, water rating, the manufacturer's own advice). Shown as the hero text.
// -------------------------------------------------------------
const ENGLISH_INTROS: Record<string, string> = {
  'fix-iphone-speaker':
    'iPhones play sound through a grille on the bottom edge and through the earpiece at the top, which works as the second stereo speaker. Apple rates iPhone 12 to iPhone 16 models for 6 metres of fresh water for up to 30 minutes, and older models for less. Unlike Apple Watch, iPhone has no built-in water eject feature, so this page plays a low tone through the speaker instead.',
  'fix-iphone-15-speaker':
    'The iPhone 15 has stereo speakers: one behind the grille on the bottom edge, to the right of the USB-C port, and one in the earpiece at the top of the display. Apple rates it IP68, tested to 6 metres in fresh water for up to 30 minutes, and says that resistance wears down with normal use. After it gets wet, Apple advises waiting at least 5 hours before charging it with a cable.',
  'fix-iphone-16-pro-max-speaker':
    'On the iPhone 16 Pro Max, sound comes from a grille on the bottom edge, to the right of the USB-C connector, and from the earpiece slit above the Dynamic Island. It is rated IP68 to 6 metres for up to 30 minutes, yet Apple still advises against swimming or showering with it. To get water out of the speaker and port, Apple suggests tapping the phone gently against your hand with the connector facing down.',
  'clean-airpods-speaker':
    'Each AirPod has a main speaker mesh (under the ear tip on AirPods Pro), plus side vents and microphone grilles where sweat and water can sit. AirPods Pro, AirPods 3 and AirPods 4 are sweat and water resistant; AirPods (1st and 2nd generation) and AirPods Max are not. Apple says never to run AirPods under water and to let them dry completely before they go back in the case.',
  'fix-apple-watch-speaker':
    'Apple Watch Series 2 and later are water resistant to 50 metres (Ultra models to 100 metres), and the watch clears its own speaker with Water Lock. This page explains how to use it and what to try when sound stays muffled. The tool here plays on the phone or computer you open it on, not on the watch.',
  'eject-water-samsung-galaxy':
    'Galaxy phones use a bottom speaker port and an upper earpiece slit, and the water rating depends on the model: IP68 on the Galaxy S25, S24 Ultra and S22 Ultra, IP48 on the Galaxy Z Fold 6. When moisture reaches the charging port, One UI shows a water drop icon and stops cable charging. Samsung’s advice is to unplug the cable, shake the phone gently with the port facing down, and let it dry.',
  'eject-water-samsung-galaxy-s25':
    'The Galaxy S25 has two speakers: a port on the bottom edge next to the USB-C connector and an earpiece slit above the front camera. Samsung rates it IP68 (1.5 metres of fresh water for up to 30 minutes) and says it is not meant for the beach or pool. If moisture reaches the charging port, One UI shows a water drop icon and pauses cable charging until the port is dry.',
  'eject-water-samsung-galaxy-s24-ultra':
    'The Galaxy S24 Ultra’s main speaker sits on the bottom frame between the USB-C port and the S Pen slot, with a second speaker in the earpiece slit at the top. Samsung rates both the phone and its S Pen IP68, for 1.5 metres of fresh water for up to 30 minutes. After pool water, sea water or a drink, Samsung recommends a gentle rinse in fresh water before drying.',
  'eject-water-samsung-galaxy-s22-ultra':
    'On the Galaxy S22 Ultra, the bottom speaker grille sits between the USB-C port and the built-in S Pen, and the earpiece doubles as the second stereo speaker. Samsung rates the phone and S Pen IP68 for 1.5 metres of fresh water for up to 30 minutes, and notes that this protection weakens over time. To get water out of the openings, Samsung suggests holding the phone upright and shaking it gently 5 to 10 times, bottom edge down.',
  'fix-samsung-galaxy-z-fold-6-speaker':
    'The Galaxy Z Fold 6 has dual stereo speakers, with grilles on its top and bottom frame rails. Its IP48 rating covers fresh water to 1.5 metres for up to 30 minutes, but unlike the IP68 Galaxy S phones it is not dust-tight. Samsung advises against taking it to the beach or pool.',
  'fix-android-speaker':
    'Most Android phones have a bottom speaker grille and a top earpiece, but water ratings vary widely: IP68 on the Pixel 8 Pro, splash-only IP54 on the Redmi Note 13, and IP52 on the Redmi 13C. Pixel and Galaxy phones warn you and block cable charging when they sense liquid in the USB port. Google’s advice for a wet phone is to turn it off, wipe it dry and leave it flat to dry at room temperature.',
  'fix-pixel-8-pro-speaker':
    'Google’s hardware diagram for the Pixel 8 Pro shows two speakers: one in the seam above the front camera and one on the bottom edge, to the right of the USB-C port. It is designed to meet IP68 when new, but Google says it is not waterproof and that the protection fades with wear, repairs and drops. If it gets wet, Google says to turn it off, wipe it dry and leave it on a flat surface at room temperature.',
  'fix-pixel-7-speaker':
    'The Pixel 7 has a top speaker in the earpiece slit and a bottom-firing speaker on the lower edge, separate from its three microphones. It is designed to IP68, though Google says it is not waterproof. Google’s advice for a wet Pixel is to turn it off, wipe it with a soft cloth and let it finish drying flat at room temperature.',
  'fix-pixel-7a-speaker':
    'The Pixel 7a plays sound through a grille on the bottom edge beside the USB-C port and an earpiece speaker in the slot above the display. It is rated IP67 rather than the IP68 of the Pixel 7, and Google says it is not waterproof. If it gets wet, Google says to turn it off, wipe it dry and leave it flat to dry at room temperature.',
  'clean-pixel-buds-pro-2-speaker':
    'Each Pixel Buds Pro 2 earbud has an 11 mm driver, with mesh under the silicone tip, a rear vent and microphone grilles where sweat and wax can build up. The earbuds are rated IP54 and the case IPX4, so they handle sweat and light rain but should never be submerged or held under a tap. Google says to let the earbuds air dry before putting them back in the case.',
  'fix-redmi-13c-speaker':
    'Xiaomi’s FAQ rates the Redmi 13C IP52, which covers light splashes, not submersion, and its spec page lists a 3.5 mm headphone jack but no speaker layout. Xiaomi says not to charge it while it is wet and that liquid damage is not covered by the warranty.',
  'fix-redmi-note-13-speaker':
    'The Redmi Note 13 (4G) has two speakers: one on the bottom edge beside the USB-C port and one on the top frame next to the headphone jack and IR blaster. Xiaomi’s spec sheet for the Redmi Note 13 5G does not list dual speakers. Both models are rated IP54, which covers splashes and dust, not submersion.',
  'fix-realme-12-pro-plus-speaker':
    'The realme 12 Pro+ 5G has dual stereo speakers, one on the bottom frame next to the USB-C port and one in the earpiece at the top. Its IP65 rating means splash and dust resistance only: realme says it is not built for submersion and should not be held under running water. realme also says not to charge it while it is damp.',
  'fix-motorola-edge-50-ultra-speaker':
    'The motorola edge 50 ultra has dual stereo speakers, one on the bottom edge next to the USB-C port and one in the earpiece, and no 3.5 mm jack. Motorola rates it IP68 for 1.5 metres of fresh water for up to 30 minutes, but says it is not waterproof or made to work underwater. Motorola also says not to charge it while wet, by cable or on a wireless stand.',
  'fix-moto-g84-speaker':
    'The moto g84 5G has stereo speakers, one on the bottom frame beside the USB-C port and one in the top screen border, plus a 3.5 mm jack. Motorola describes it as water-repellent, protecting against spills, splashes and light rain, and says it is not made to be submerged. So the advice for this model is to wipe it dry and let it air dry, not to rinse it.',
};

// -------------------------------------------------------------
// Metadata & Content Generator Helper
// -------------------------------------------------------------
function buildDeviceData(raw: RawDeviceDef): DeviceData {
  const isEarbuds = raw.category === 'earbuds';
  const isWatch = raw.category === 'smartwatch';
  const isTablet = raw.category === 'tablet';
  const isLaptop = raw.category === 'laptop';
  const isPhone = raw.category === 'smartphone' || raw.category === 'hub';

  const defaultGrille = isEarbuds
    ? 'Speaker mesh and small vents on each earbud'
    : isWatch
    ? 'Speaker opening on the side of the case'
    : isTablet || isLaptop
    ? 'Speaker grilles on the sides or bottom edge'
    : raw.brand === 'Apple'
    ? 'Bottom speaker grille and top earpiece'
    : raw.brand === 'Samsung'
    ? 'Bottom speaker slot and top earpiece'
    : 'Bottom speaker grille and top earpiece';

  const defaultFreq = isEarbuds
    ? '165 Hz tone (Water Eject) + 2.4–14.5 kHz sweep (Dust Cleaner)'
    : isWatch
    ? '165 Hz low tone'
    : '165 Hz tone (Water Eject) + 2.4–14.5 kHz sweep (Dust Cleaner)';

  const defaultDuration = isEarbuds ? '60 seconds per mode' : '60–120 seconds';

  // Tailored steps based on hardware category
  const steps: HowToStep[] = isEarbuds
    ? [
        {
          name: 'Remove Earbuds From Your Ears',
          text: `Take both ${raw.shortName} earbuds out of your ears before starting. High-volume sound sweeps should never be played directly inside the ear canal.`,
        },
        {
          name: 'Remove Silicone Tips (If Applicable)',
          text: 'Detach silicone or foam ear tips to expose the primary speaker mesh directly to free air.',
        },
        {
          name: 'Point Speaker Mesh Downward',
          text: `Place the ${raw.shortName} with the acoustic openings facing downward over a dry microfiber towel or clean tissue.`,
        },
        {
          name: 'Play 165 Hz Water Ejection Tone',
          text: 'Ensure audio routes through the connected earbuds, maximize media volume to 100%, and run the full 60-second cycle.',
        },
        {
          name: 'Brush Mesh & Test Audio Clarity',
          text: 'Gently brush the mesh with a clean, soft, dry toothbrush (Dust Cleaner mode is an optional extra first), then test audio balance.',
        },
      ]
    : isWatch
    ? [
        {
          name: 'Take Watch Off Your Wrist',
          text: `Unbuckle the strap and remove your ${raw.shortName} so the speaker opening is not covered.`,
        },
        {
          name: 'Orient Side Speaker Slots Downward',
          text: 'Hold the watch with the speaker grille holes pointed downward over a clean paper towel or dry cloth.',
        },
        {
          name: 'Use the Watch\'s Built-In Water Feature',
          text: `If your ${raw.shortName} has a water lock or water eject feature, use it as the maker describes. A web page cannot play sound through a watch speaker.`,
        },
        {
          name: 'Let the Watch Dry',
          text: 'Leave the watch speaker-down on a dry cloth in a room with some airflow.',
        },
        {
          name: 'Wipe Casing & Verify Microphone/Speaker',
          text: 'Gently wipe away water droplets with a microfiber cloth and check that notification sounds are clear.',
        },
      ]
    : isTablet || isLaptop
    ? [
        {
          name: 'Disconnect Accessories & Chargers',
          text: `Unplug external headphones, USB-C accessories, and power cables from your ${raw.shortName}.`,
        },
        {
          name: 'Maximize System Media Volume',
          text: 'Set speaker volume to 100% in system sound settings.',
        },
        {
          name: 'Tilt Device Toward Speaker Grilles',
          text: 'Angle the device so the side or bottom speaker perforations face slightly downward onto a dry surface.',
        },
        {
          name: 'Run 165 Hz Water Ejection Cycle',
          text: 'Start the water eject tool and let the low 165 Hz tone play for the full cycle while the grilles face down. It can help shake loose droplets sitting in the openings.',
        },
        {
          name: 'Dry Perimeter & Run Stereo Test',
          text: 'Wipe the exterior grilles and run the Speaker Test to hear whether the left and right sides sound the same.',
        },
      ]
    : [
        {
          name: 'Unplug Cables & Disconnect Bluetooth',
          text: `Disconnect charging cables and Bluetooth audio devices so playback routes directly through the ${raw.shortName} built-in speakers.`,
        },
        {
          name: 'Turn Media Volume to 100%',
          text: 'Use the volume rocker to raise media playback volume to maximum.',
        },
        {
          name: 'Hold Device Speaker-Down',
          text: `Hold your ${raw.shortName} vertically with the bottom speaker grille and USB port facing down over a dry towel.`,
        },
        {
          name: 'Play 165 Hz Water Eject Frequency',
          text: 'Tap Start Ejection and let the 165 Hz low tone run for 60 seconds. Gently tap the frame against your palm to help droplets escape.',
        },
        {
          name: 'Wipe Exterior & Run Speaker Test',
          text: 'Dry the bottom and earpiece grilles with a lint-free cloth, then run the Speaker Test to hear each side.',
        },
      ];

  // Tailored tips
  const technicalTips: string[] = raw.customTips || (
    isEarbuds
      ? [
          `Never submerge ${raw.shortName} under running water or taps to clean them.`,
          'Ensure the charging case and earbud stems are 100% dry before placing them back into the charging case.',
          'Never use needles, pins, or sharp metal picks to clean the speaker mesh; a sharp point can tear it.',
        ]
      : isWatch
      ? [
          `If your ${raw.shortName} was in salt water or a chlorinated pool, follow the maker's rinsing advice before you dry it.`,
          'Never insert paperclips or pins into the microphone or speaker slots.',
          'Do not place the watch on a magnetic charger while moisture remains in the speaker cavity.',
        ]
      : isPhone
      ? [
          raw.brand === 'Samsung' || raw.brand === 'Google'
            ? 'If your phone displays a "Moisture detected in USB port" warning, do not plug in a charging cable until the port is completely dry.'
            : 'If your device warns of liquid detected in the port, allow it to dry completely before connecting a charging cable.',
          'Never insert toothpicks or needles into the speaker holes or blast them with compressed air; a sharp point can tear the mesh.',
          'Do not dry the phone with a heat gun, hair dryer or other heat source.',
        ]
      : [
          'Do not dry the device with a hair dryer or other heat source.',
          'Never poke sharp objects into the speaker grilles.',
          'Allow ports to air dry fully in a well-ventilated area before charging.',
        ]
  );

  // Tailored FAQs
  const faqs: DeviceFAQ[] = raw.customFaqs || [
    {
      q: `What does the 165 Hz tone do for ${raw.shortName} speakers?`,
      a: `It plays a low tone through the ${raw.shortName} speaker for 60 seconds. The speaker moves as it plays, and with the openings facing down that movement can help shake loose droplets in the grille. It does not dry the inside of the device or repair a damaged speaker.`,
    },
    {
      q: `Is it OK to play this tone on ${raw.shortName}?`,
      a: `It is an ordinary audio tone played at the volume you set, like music. Keep it away from your ears, stop if you hear rattling or distortion, and do not run it on a speaker that was already damaged.`,
    },
    {
      q: `Why does my ${raw.shortName} speaker sound muffled after getting wet?`,
      a: `Water can collect in the speaker grille and muffle the sound until it clears or dries.`,
    },
    {
      q: `How many cycles should I run on ${raw.shortName}?`,
      a: `Start with one 60-second cycle. If the sound is still muffled, wipe the grille and run another with the speaker facing down, then let the device dry. If it stays muffled once fully dry, the problem may not be water.`,
    },
  ];

  const metaTitle = `Fix ${raw.name} Speaker: Water Eject Sound & Audio Cleaner`;
  const metaDescription = `Play a 165 Hz water eject tone through the ${raw.name} speaker. With the grille facing down, it can help shake loose droplets that muffle the sound.`;
  const eyebrow = `${raw.name} Water Eject & Diagnostics`;
  const heroHeading = `Fix ${raw.name} Speaker & Eject Water`;
  const heroSubtitle = ENGLISH_INTROS[raw.slug] ?? `Play a low 165 Hz tone through the ${raw.name} speaker to help shake loose water sitting in the openings. It runs in your browser, with no app to install.`;
  const badge = `165 Hz ${raw.shortName} Water Eject`;

  const overview = [
    raw.ipRating === 'Not listed by manufacturer'
      ? `The ${raw.name} has no official ingress protection rating listed by the manufacturer. Water can collect inside speaker ports and grilles after exposure to rain, sweat, or liquid splashes, causing muffled sound.`
      : `The ${raw.name} features ${raw.ipRating} water protection, but water can collect inside speaker ports and grilles after exposure to rain, sweat, or liquid splashes, causing muffled sound.`,
    `Fix The Speaker plays a low 165 Hz tone in your web browser. With the speaker facing down, it can help shake loose droplets in the openings; it cannot repair a damaged speaker.`,
  ];

  return {
    slug: raw.slug,
    name: raw.name,
    shortName: raw.shortName,
    brand: raw.brand,
    category: raw.category,
    metaTitle,
    metaDescription,
    eyebrow,
    heroHeading,
    heroSubtitle,
    badge,
    ipRating: raw.ipRating,
    grilleSpecs: raw.grilleSpecs || defaultGrille,
    acousticFreq: raw.acousticFreq || defaultFreq,
    recommendedDuration: raw.recommendedDuration || defaultDuration,
    compatibilityList: raw.compat || [raw.name],
    overview,
    steps,
    technicalTips,
    faqs,
    relatedSlugs: raw.relatedSlugs || [],
  };
}

// -------------------------------------------------------------
// Exhaustive Raw Device Catalog (125+ High-Search Models)
// -------------------------------------------------------------
const rawCatalog: RawDeviceDef[] = [
  // ==========================================
  // 1. APPLE IPHONES
  // ==========================================
  {
    slug: 'fix-iphone-17-speaker',
    name: 'Apple iPhone 17',
    shortName: 'iPhone 17',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (IEC 60529 — 6m depth up to 30 min)',
    compat: ['iPhone 17', 'iPhone 17 Plus', 'iPhone 17 Pro', 'iPhone 17 Pro Max'],
  },
  {
    slug: 'fix-iphone-17-pro-speaker',
    name: 'Apple iPhone 17 Pro',
    shortName: 'iPhone 17 Pro',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Titanium chassis, 6m depth up to 30 min)',
    compat: ['iPhone 17 Pro', 'iPhone 17 Pro Max', 'iPhone 17'],
  },
  {
    slug: 'fix-iphone-17-pro-max-speaker',
    name: 'Apple iPhone 17 Pro Max',
    shortName: 'iPhone 17 Pro Max',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (IEC 60529 — 6m depth up to 30 min)',
    compat: ['iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone Air'],
    customTips: [
      'Fresh water vs. salt water: Apple rates the iPhone 17 Pro Max IP68 (up to 6 m for 30 minutes in fresh water, in lab tests). Apple advises cleaning it right away if it touches substances other than water, such as soap, lotion or sunscreen.',
      'Never insert SIM ejector tools or needles into the speaker grilles or blast them with compressed air; a sharp point can tear the mesh, and Apple advises against compressed air.',
      'If the iOS liquid-detection alert appears, do not connect a charging cable. Apple says drying can take up to 24 hours and that a Qi-certified wireless charger can be used once the back of the iPhone is dry.',
      'Run built-in iOS speaker balance checks: isolate top and bottom speakers via Settings > Accessibility > Audio & Visual > Balance slider, or record a clip in Voice Memos to verify clarity across both transducers.',
    ],
    customFaqs: [
      {
        q: 'How do I test if my iPhone 17 Pro Max speakers are fully cleared after ejecting water?',
        a: 'You can test speaker clarity using three reliable iOS methods: 1) Go to Settings > Accessibility > Audio & Visual and drag the Balance slider fully left and right to isolate the top earpiece from the bottom loudspeaker. 2) Record a voice note in Voice Memos and play it back toggling the speakerphone button. 3) Use our built-in stereo channel and frequency sweep tests to confirm crisp treble and deep bass with zero crackling.',
      },
      {
        q: 'What should I do if my iPhone 17 Pro Max was dropped in salt water or a swimming pool?',
        a: 'Wipe it with a soft, lint-free cloth and clean it right away if it touched soap, lotion, sunscreen or a similar substance, as Apple advises. Tap it gently against your hand with the connector facing down, run our 165 Hz water eject tone with the speakers facing down if the sound is muffled, and let it dry before plugging into USB-C.',
      },
      {
        q: 'Why does my iPhone 17 Pro Max show "Liquid Detected in USB-C Connector" after ejecting water?',
        a: 'The alert is about the USB-C connector, not the speaker. The tone only plays through the speaker, so the connector still needs to dry. Apple says not to charge with a cable while the alert shows, that drying can take up to 24 hours, and that a Qi-certified wireless charger can be used once the back of the iPhone is dry.',
      },
    ],
  },
  {
    slug: 'fix-iphone-17-air-speaker',
    name: 'Apple iPhone Air',
    shortName: 'iPhone Air',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Ultra-slim chassis water resistance)',
    compat: ['iPhone Air', 'iPhone 17'],
  },
  {
    slug: 'fix-iphone-16-speaker',
    name: 'Apple iPhone 16',
    shortName: 'iPhone 16',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min)',
    compat: ['iPhone 16', 'iPhone 16 Plus', 'iPhone 16 Pro', 'iPhone 16 Pro Max'],
    customTips: [
      'Locate your speaker openings: the bottom speaker grille is on the bottom edge next to the USB-C port, and the earpiece above the display also plays sound.',
      'Fresh water vs. salt water: Apple rates the iPhone 16 IP68 (up to 6 m for 30 minutes in fresh water, in lab tests). Apple advises cleaning it right away if it touches substances other than water, such as soap, lotion or sunscreen.',
      'Never insert SIM ejector tools or toothpicks into the speaker grilles or blast them with compressed air; a sharp point can tear the mesh, and Apple advises against compressed air.',
      'If the iOS liquid-detection alert appears, do not connect a charging cable. Apple suggests waiting at least 5 hours before charging with a cable after the iPhone gets wet, and says a Qi-certified wireless charger can be used once the back is dry.',
      'Run built-in iOS audio checks: test top vs. bottom speaker balance via Settings > Accessibility > Audio & Visual > Balance, or record a quick clip in Voice Memos and toggle speakerphone mode.',
    ],
    customFaqs: [
      {
        q: 'Where exactly are the speaker ports located on the iPhone 16?',
        a: 'The iPhone 16 has stereo speakers: one behind the grille on the bottom edge next to the USB-C port, and one in the earpiece at the top of the display.',
      },
      {
        q: 'How do I test if my iPhone 16 speakers are fully cleared after ejecting water?',
        a: 'Unlike Android devices, iOS does not have a secret dialer hardware code, but you can diagnose speaker clarity using three reliable methods: 1) Go to Settings > Accessibility > Audio & Visual and drag the Balance slider left and right to isolate the top earpiece from the bottom loudspeaker. 2) Record a voice note in the Voice Memos app and play it back toggling the speaker icon on and off. 3) Use our built-in browser Stereo Channel Test to verify high, mid, and low-frequency response on each channel.',
      },
      {
        q: 'What should I do if my iPhone 16 was dropped in salt water or a swimming pool?',
        a: 'Wipe it with a soft, lint-free cloth, and clean it right away if it touched soap, lotion, sunscreen or a similar substance, as Apple advises. Tap the phone gently against your palm with the ports facing down, run our 165 Hz water eject tone if the sound is muffled, and let it dry thoroughly before plugging into USB-C.',
      },
      {
        q: 'Can 165 Hz water eject damage the iPhone 16 speaker?',
        a: 'It is an ordinary audio tone played at the volume you set, like loud music. Keep the phone away from your ears, stop if you hear rattling or distortion, and do not run it on a speaker that was already damaged.',
      },
      {
        q: 'Why does my iPhone 16 say "Liquid Detected in USB-C Connector" after water ejection?',
        a: 'The alert is about the USB-C connector, not the speaker. The tone only plays through the speaker, so the connector still needs to dry. Leave the phone in a dry area with some airflow until the alert stops; Apple says a Qi-certified wireless charger can be used once the back is dry.',
      },
    ],
  },
  {
    slug: 'fix-iphone-16-plus-speaker',
    name: 'Apple iPhone 16 Plus',
    shortName: 'iPhone 16 Plus',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min)',
    compat: ['iPhone 16 Plus', 'iPhone 16', 'iPhone 16 Pro Max'],
  },
  {
    slug: 'fix-iphone-16-pro-speaker',
    name: 'Apple iPhone 16 Pro',
    shortName: 'iPhone 16 Pro',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Grade 5 Titanium frame, 6m up to 30 min)',
    compat: ['iPhone 16 Pro', 'iPhone 16 Pro Max', 'iPhone 16'],
  },
  {
    slug: 'fix-iphone-16-pro-max-speaker',
    name: 'Apple iPhone 16 Pro Max',
    shortName: 'iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min per IEC 60529)',
    grilleSpecs: 'Built-in stereo speakers (bottom-firing acoustic grille and upper earpiece in Dynamic Island)',
    compat: ['iPhone 16 Pro Max'],
  },
  {
    slug: 'fix-iphone-15-speaker',
    name: 'Apple iPhone 15',
    shortName: 'iPhone 15',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min per IEC 60529)',
    grilleSpecs: 'Built-in stereo speakers (bottom-firing acoustic grille and upper earpiece in Dynamic Island)',
    compat: ['iPhone 15'],
  },
  {
    slug: 'fix-iphone-15-plus-speaker',
    name: 'Apple iPhone 15 Plus',
    shortName: 'iPhone 15 Plus',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min)',
    compat: ['iPhone 15 Plus', 'iPhone 15', 'iPhone 15 Pro Max'],
  },
  {
    slug: 'fix-iphone-15-pro-speaker',
    name: 'Apple iPhone 15 Pro',
    shortName: 'iPhone 15 Pro',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Titanium chassis, 6m depth up to 30 min)',
    compat: ['iPhone 15 Pro', 'iPhone 15 Pro Max', 'iPhone 15'],
  },
  {
    slug: 'fix-iphone-15-pro-max-speaker',
    name: 'Apple iPhone 15 Pro Max',
    shortName: 'iPhone 15 Pro Max',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Titanium chassis, 6m depth up to 30 min)',
    compat: ['iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus'],
  },
  {
    slug: 'fix-iphone-14-speaker',
    name: 'Apple iPhone 14',
    shortName: 'iPhone 14',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min)',
    compat: ['iPhone 14', 'iPhone 14 Plus', 'iPhone 14 Pro', 'iPhone 14 Pro Max'],
  },
  {
    slug: 'fix-iphone-14-plus-speaker',
    name: 'Apple iPhone 14 Plus',
    shortName: 'iPhone 14 Plus',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min)',
    compat: ['iPhone 14 Plus', 'iPhone 14', 'iPhone 14 Pro Max'],
  },
  {
    slug: 'fix-iphone-14-pro-speaker',
    name: 'Apple iPhone 14 Pro',
    shortName: 'iPhone 14 Pro',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Stainless steel frame, 6m up to 30 min)',
    compat: ['iPhone 14 Pro', 'iPhone 14 Pro Max', 'iPhone 14'],
  },
  {
    slug: 'fix-iphone-14-pro-max-speaker',
    name: 'Apple iPhone 14 Pro Max',
    shortName: 'iPhone 14 Pro Max',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Stainless steel frame, 6m up to 30 min)',
    compat: ['iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14 Plus'],
  },
  {
    slug: 'fix-iphone-13-speaker',
    name: 'Apple iPhone 13',
    shortName: 'iPhone 13',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min)',
    compat: ['iPhone 13', 'iPhone 13 mini', 'iPhone 13 Pro', 'iPhone 13 Pro Max'],
  },
  {
    slug: 'fix-iphone-13-mini-speaker',
    name: 'Apple iPhone 13 mini',
    shortName: 'iPhone 13 mini',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min)',
    compat: ['iPhone 13 mini', 'iPhone 13', 'iPhone 12 mini'],
  },
  {
    slug: 'fix-iphone-13-pro-speaker',
    name: 'Apple iPhone 13 Pro',
    shortName: 'iPhone 13 Pro',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Stainless steel frame, 6m up to 30 min)',
    compat: ['iPhone 13 Pro', 'iPhone 13 Pro Max', 'iPhone 13'],
  },
  {
    slug: 'fix-iphone-13-pro-max-speaker',
    name: 'Apple iPhone 13 Pro Max',
    shortName: 'iPhone 13 Pro Max',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Stainless steel frame, 6m up to 30 min)',
    compat: ['iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13'],
  },
  {
    slug: 'fix-iphone-12-speaker',
    name: 'Apple iPhone 12',
    shortName: 'iPhone 12',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min)',
    compat: ['iPhone 12', 'iPhone 12 mini', 'iPhone 12 Pro', 'iPhone 12 Pro Max'],
  },
  {
    slug: 'fix-iphone-12-mini-speaker',
    name: 'Apple iPhone 12 mini',
    shortName: 'iPhone 12 mini',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (6m depth up to 30 min)',
    compat: ['iPhone 12 mini', 'iPhone 12', 'iPhone 13 mini'],
  },
  {
    slug: 'fix-iphone-12-pro-speaker',
    name: 'Apple iPhone 12 Pro',
    shortName: 'iPhone 12 Pro',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Stainless steel frame, 6m up to 30 min)',
    compat: ['iPhone 12 Pro', 'iPhone 12 Pro Max', 'iPhone 12'],
  },
  {
    slug: 'fix-iphone-12-pro-max-speaker',
    name: 'Apple iPhone 12 Pro Max',
    shortName: 'iPhone 12 Pro Max',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (Stainless steel frame, 6m up to 30 min)',
    compat: ['iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12'],
  },
  {
    slug: 'fix-iphone-11-speaker',
    name: 'Apple iPhone 11',
    shortName: 'iPhone 11',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (2m depth up to 30 min)',
    compat: ['iPhone 11', 'iPhone 11 Pro', 'iPhone 11 Pro Max', 'iPhone XR'],
  },
  {
    slug: 'fix-iphone-11-pro-speaker',
    name: 'Apple iPhone 11 Pro',
    shortName: 'iPhone 11 Pro',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (4m depth up to 30 min)',
    compat: ['iPhone 11 Pro', 'iPhone 11 Pro Max', 'iPhone 11'],
  },
  {
    slug: 'fix-iphone-11-pro-max-speaker',
    name: 'Apple iPhone 11 Pro Max',
    shortName: 'iPhone 11 Pro Max',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (4m depth up to 30 min)',
    compat: ['iPhone 11 Pro Max', 'iPhone 11 Pro', 'iPhone 11'],
  },
  {
    slug: 'fix-iphone-xr-speaker',
    name: 'Apple iPhone XR',
    shortName: 'iPhone XR',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP67 (1m depth up to 30 min)',
    compat: ['iPhone XR', 'iPhone 11', 'iPhone X'],
  },
  {
    slug: 'fix-iphone-xs-speaker',
    name: 'Apple iPhone XS & XS Max',
    shortName: 'iPhone XS',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP68 (2m depth up to 30 min)',
    compat: ['iPhone XS', 'iPhone XS Max', 'iPhone X'],
  },
  {
    slug: 'fix-iphone-x-speaker',
    name: 'Apple iPhone X',
    shortName: 'iPhone X',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP67 (1m depth up to 30 min)',
    compat: ['iPhone X', 'iPhone XS', 'iPhone 8 Plus'],
  },
  {
    slug: 'fix-iphone-se-speaker',
    name: 'Apple iPhone SE (2nd & 3rd Gen)',
    shortName: 'iPhone SE',
    brand: 'Apple',
    category: 'smartphone',
    ipRating: 'IP67 (1m depth up to 30 min)',
    compat: ['iPhone SE 3rd Gen (2022)', 'iPhone SE 2nd Gen (2020)', 'iPhone 8'],
  },

  // ==========================================
  // 2. APPLE AIRPODS & AUDIO
  // ==========================================
  {
    slug: 'clean-airpods-pro-2-speaker',
    name: 'Apple AirPods Pro 2 (USB-C & Lightning)',
    shortName: 'AirPods Pro 2',
    brand: 'Apple',
    category: 'earbuds',
    ipRating: 'IP54 (Dust, sweat and water resistance)',
    compat: ['AirPods Pro 2 (USB-C)', 'AirPods Pro 2 (Lightning)', 'AirPods Pro 1'],
    customTips: [
      'Know your acoustic ports: sound outputs through the black driver mesh behind the removable silicone ear tip, while bass equalization and ANC venting occur through the elongated black mesh on the outer shell and the microphone vents on the stem.',
      'Remember the charging case: the AirPods Pro 2 case has a speaker for Find My and alerts, so wipe the case dry before you plug it in.',
      'IP54 rating limitations: AirPods Pro 2 and their case are rated IP54 for sweat and splash resistance, NOT waterproof. Never submerge them in water or run them under a tap.',
      'Salt water and sweat care: If exposed to heavy sweat or sea spray, wipe down with a microfiber cloth dampened with fresh water (never wet the acoustic meshes directly), remove the silicone tips, and dry with a lint-free swab.',
      'Run the Ear Tip Fit Test: in iOS Settings > AirPods Pro 2 > Ear Tip Fit Test, run the acoustic sweep. A failure ("Yellow" result) often indicates moisture or debris blocking the internal feedback microphone.',
    ],
    customFaqs: [
      {
        q: 'Where are the speaker and vent ports on AirPods Pro 2 and their charging case?',
        a: 'Each AirPod Pro 2 earbud has three main acoustic zones: 1) The primary speaker driver mesh, visible when you snap off the silicone ear tip. 2) The elongated rear acoustic vent on the curved exterior shell, which equalizes air pressure and provides deep bass. 3) Inward and outward-facing ANC microphone grilles along the contour and bottom stem. Additionally, the AirPods Pro 2 charging case has 4 dedicated speaker holes on the bottom edge for Find My chime alerts.',
      },
      {
        q: 'Are AirPods Pro 2 waterproof against swimming and showers?',
        a: 'No. AirPods Pro 2 (both USB-C and Lightning versions) feature an IP54 / IPX4 rating, meaning they are resistant to sweat and light splashes of water, but they are NOT waterproof. They should never be worn while swimming, showering, or submerged in liquid. If liquid gets inside, sound will become muffled, crackly, or trigger a high-pitched whistling feedback from the ANC microphones.',
      },
      {
        q: 'How do I safely clean and eject liquid from AirPods Pro 2 after sweat or salt water exposure?',
        a: 'Never rinse AirPods Pro 2 under a running faucet. If exposed to sweat or salt water, wipe the exterior plastic with a soft cloth lightly moistened with fresh water (ensuring no moisture enters openings). Pull off the silicone tips and rinse the tips separately in fresh water. For the earbuds, hold the mesh openings facing down onto a lint-free cloth, play our 165 Hz water eject tone at high volume to dislodge trapped droplets, and let them dry completely before placing them back into the charging case.',
      },
      {
        q: 'How can I test if moisture is trapped inside my AirPods Pro 2?',
        a: 'Use two Apple diagnostic methods: 1) Put both AirPods in your ears and run the Ear Tip Fit Test in Settings > AirPods Pro. If moisture is clogging the inward acoustic microphone, the test will fail with an "Adjust or Try a Different Ear Tip" warning. 2) Toggle between Transparency and Noise Cancellation modes. If you hear a high-pitched screech or squeal, liquid is obstructing the external feedback vents. Run the water eject cycle until the audio clears.',
      },
      {
        q: 'Can placing wet AirPods Pro 2 in the charging case cause permanent damage?',
        a: 'Apple says to let AirPods dry completely, for at least two hours, before you put them in the charging case or use them. Wait until both the earbuds and the case are dry.',
      },
    ],
  },
  {
    slug: 'clean-airpods-pro-speaker',
    name: 'Apple AirPods Pro (1st Generation)',
    shortName: 'AirPods Pro',
    brand: 'Apple',
    category: 'earbuds',
    ipRating: 'IPX4 (Sweat and water resistance)',
    compat: ['AirPods Pro 1st Gen', 'AirPods Pro 2'],
  },
  {
    slug: 'clean-airpods-4-speaker',
    name: 'Apple AirPods 4 (ANC & Standard)',
    shortName: 'AirPods 4',
    brand: 'Apple',
    category: 'earbuds',
    ipRating: 'IP54 (Dust, sweat and water resistance)',
    compat: ['AirPods 4 ANC', 'AirPods 4 Standard', 'AirPods 3'],
  },
  {
    slug: 'clean-airpods-3-speaker',
    name: 'Apple AirPods 3',
    shortName: 'AirPods 3',
    brand: 'Apple',
    category: 'earbuds',
    ipRating: 'IPX4 (Sweat and water resistance)',
    compat: ['AirPods 3rd Gen', 'AirPods 4', 'AirPods 2'],
  },
  {
    slug: 'clean-airpods-2-speaker',
    name: 'Apple AirPods 2 & AirPods 1',
    shortName: 'AirPods 2',
    brand: 'Apple',
    category: 'earbuds',
    ipRating: 'Non-rated (Splash sensitive acoustic mesh)',
    compat: ['AirPods 2nd Gen', 'AirPods 1st Gen', 'AirPods 3'],
  },
  {
    slug: 'clean-airpods-max-speaker',
    name: 'Apple AirPods Max (USB-C & Lightning)',
    shortName: 'AirPods Max',
    brand: 'Apple',
    category: 'earbuds',
    ipRating: 'Non-rated (Breathable knit mesh canopy and earcups)',
    compat: ['AirPods Max (USB-C)', 'AirPods Max (Lightning)'],
  },

  // ==========================================
  // 3. APPLE WATCH
  // ==========================================
  {
    slug: 'eject-water-apple-watch-ultra-2',
    name: 'Apple Watch Ultra 2',
    shortName: 'Watch Ultra 2',
    brand: 'Apple',
    category: 'smartwatch',
    ipRating: 'WR100 (100m depth, EN13319 dive rated, IP6X dust)',
    compat: ['Apple Watch Ultra 2 (49mm)', 'Apple Watch Ultra (49mm)'],
  },
  {
    slug: 'eject-water-apple-watch-ultra',
    name: 'Apple Watch Ultra',
    shortName: 'Watch Ultra',
    brand: 'Apple',
    category: 'smartwatch',
    ipRating: 'WR100 (100m water resistance, 86dB siren dual speakers)',
    compat: ['Apple Watch Ultra', 'Apple Watch Ultra 2'],
  },
  {
    slug: 'eject-water-apple-watch-series-10',
    name: 'Apple Watch Series 10',
    shortName: 'Watch Series 10',
    brand: 'Apple',
    category: 'smartwatch',
    ipRating: 'WR50 (50m water resistance, wide-angle acoustic slot)',
    compat: ['Apple Watch Series 10 (46mm & 42mm)', 'Apple Watch Series 9'],
  },
  {
    slug: 'eject-water-apple-watch-series-9',
    name: 'Apple Watch Series 9',
    shortName: 'Watch Series 9',
    brand: 'Apple',
    category: 'smartwatch',
    ipRating: 'WR50 (50m water resistance, IP6X dust)',
    compat: ['Apple Watch Series 9 (45mm & 41mm)', 'Apple Watch Series 8'],
  },
  {
    slug: 'eject-water-apple-watch-series-8',
    name: 'Apple Watch Series 8',
    shortName: 'Watch Series 8',
    brand: 'Apple',
    category: 'smartwatch',
    ipRating: 'WR50 (50m water resistance)',
    compat: ['Apple Watch Series 8', 'Apple Watch Series 7', 'Apple Watch SE'],
  },
  {
    slug: 'eject-water-apple-watch-series-7',
    name: 'Apple Watch Series 7',
    shortName: 'Watch Series 7',
    brand: 'Apple',
    category: 'smartwatch',
    ipRating: 'WR50 (50m water resistance, IP6X dust)',
    compat: ['Apple Watch Series 7', 'Apple Watch Series 6'],
  },
  {
    slug: 'eject-water-apple-watch-series-6',
    name: 'Apple Watch Series 6 & 5',
    shortName: 'Watch Series 6',
    brand: 'Apple',
    category: 'smartwatch',
    ipRating: 'WR50 (50m water resistance)',
    compat: ['Apple Watch Series 6', 'Apple Watch Series 5', 'Apple Watch Series 4'],
  },
  {
    slug: 'eject-water-apple-watch-se',
    name: 'Apple Watch SE (1st & 2nd Gen)',
    shortName: 'Apple Watch SE',
    brand: 'Apple',
    category: 'smartwatch',
    ipRating: 'WR50 (50m water resistance)',
    compat: ['Apple Watch SE 2nd Gen', 'Apple Watch SE 1st Gen'],
  },

  // ==========================================
  // 4. APPLE IPAD & MACBOOK
  // ==========================================
  {
    slug: 'fix-ipad-pro-speaker',
    name: 'Apple iPad Pro (M4 & M2 Series)',
    shortName: 'iPad Pro',
    brand: 'Apple',
    category: 'tablet',
    ipRating: 'Non-rated (Quad-speaker audio system)',
    compat: ['iPad Pro 13-inch (M4)', 'iPad Pro 11-inch (M4)', 'iPad Pro 12.9-inch (M2/M1)'],
  },
  {
    slug: 'fix-ipad-air-speaker',
    name: 'Apple iPad Air (M2 & M1)',
    shortName: 'iPad Air',
    brand: 'Apple',
    category: 'tablet',
    ipRating: 'Non-rated (Landscape stereo speakers)',
    compat: ['iPad Air 13-inch (M2)', 'iPad Air 11-inch (M2)', 'iPad Air 5th Gen'],
  },
  {
    slug: 'fix-ipad-mini-speaker',
    name: 'Apple iPad mini (A17 Pro & 6th Gen)',
    shortName: 'iPad mini',
    brand: 'Apple',
    category: 'tablet',
    ipRating: 'Non-rated (Stereo speakers landscape)',
    compat: ['iPad mini 7 (A17 Pro)', 'iPad mini 6'],
  },
  {
    slug: 'fix-ipad-speaker',
    name: 'Apple iPad (10th & 9th Gen)',
    shortName: 'iPad',
    brand: 'Apple',
    category: 'tablet',
    ipRating: 'Non-rated (Landscape stereo speaker array)',
    compat: ['iPad 10th Gen', 'iPad 9th Gen'],
  },
  {
    slug: 'fix-macbook-pro-speaker',
    name: 'Apple MacBook Pro (14-inch & 16-inch M3/M2/M1)',
    shortName: 'MacBook Pro',
    brand: 'Apple',
    category: 'laptop',
    ipRating: 'Not water resistant (six-speaker sound system)',
    compat: ['MacBook Pro 16-inch (M3/M2/M1)', 'MacBook Pro 14-inch (M3/M2/M1)'],
  },
  {
    slug: 'fix-macbook-air-speaker',
    name: 'Apple MacBook Air (13-inch & 15-inch M3/M2)',
    shortName: 'MacBook Air',
    brand: 'Apple',
    category: 'laptop',
    ipRating: 'Non-rated (Four-speaker sound system with Spatial Audio)',
    compat: ['MacBook Air 15-inch (M3/M2)', 'MacBook Air 13-inch (M3/M2/M1)'],
  },

  // ==========================================
  // 5. SAMSUNG GALAXY S-SERIES
  // ==========================================
  {
    slug: 'eject-water-samsung-galaxy-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra',
    shortName: 'Galaxy S25 Ultra',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m fresh water up to 30 min)',
    compat: ['Galaxy S25 Ultra', 'Galaxy S25+', 'Galaxy S25'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s25-plus',
    name: 'Samsung Galaxy S25+',
    shortName: 'Galaxy S25+',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S25+', 'Galaxy S25', 'Galaxy S25 Ultra'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s25',
    name: 'Samsung Galaxy S25',
    shortName: 'Galaxy S25',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m fresh water up to 30 min per IEC 60529)',
    grilleSpecs: 'Stereo speakers (bottom speaker port and upper earpiece slit)',
    compat: ['Galaxy S25'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    shortName: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m fresh water up to 30 min per IEC 60529)',
    grilleSpecs: 'Dual stereo speakers (bottom speaker between USB-C and S Pen, upper earpiece slit)',
    compat: ['Galaxy S24 Ultra'],
    customTips: [
      'If the One UI water drop icon appears, do not plug in the USB-C cable. Samsung says the port normally dries in about one to two hours, and suggests wireless charging as an alternative if cable charging still fails.',
    ],
    customFaqs: [
      {
        q: 'What does the "Moisture detected in charger/USB port" water drop icon mean?',
        a: 'The phone checks the USB-C port for moisture and stops cable charging when it finds water, which Samsung describes as a safety measure against damage and corrosion. High humidity can also trigger it. Let the port dry; Samsung suggests wireless charging as an alternative in the meantime.',
      },
    ],
  },
  {
    slug: 'eject-water-samsung-galaxy-s24-plus',
    name: 'Samsung Galaxy S24+',
    shortName: 'Galaxy S24+',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S24+', 'Galaxy S24', 'Galaxy S24 Ultra'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s24',
    name: 'Samsung Galaxy S24',
    shortName: 'Galaxy S24',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68',
    compat: ['Galaxy S24', 'Galaxy S24+', 'Galaxy S23'],
    customTips: [
      'If Samsung’s water drop warning appears, do not try to force a cable charge. Let the port dry (Samsung says this normally takes about one to two hours) or use a wireless charger.',
    ],
    customFaqs: [
      {
        q: 'My Galaxy S24 fell into salt water or a chlorinated pool. What is the correct procedure?',
        a: 'Samsung says a Galaxy phone exposed to salt water should be washed with fresh water and then dried thoroughly with a clean, soft cloth, because salt left behind can build up and block the microphone, earpiece or speaker. Then hold the phone with the speaker facing down, run our 165 Hz water eject tone if the sound is muffled, and let it dry completely before connecting a charging cable.',
      },
      {
        q: 'How does 165 Hz sound clear the Galaxy S24 speaker slot?',
        a: 'Water entering the Galaxy S24 bottom speaker slot can collect across the protective mesh, muffling sound output. The tool plays a low 165 Hz tone; with the slot facing down, the speaker\'s movement can help shake loose droplets. Results vary, and it does not dry the inside of the phone.',
      },
      {
        q: 'What should I do if the Galaxy S24 shows a "Moisture detected in USB port" alert?',
        a: 'Samsung phones stop cable charging when they detect water in the USB-C port, which Samsung describes as protection against damage and corrosion. Do not blow hot air into the port. Wipe the port with a dry cloth or gently shake the phone with the port facing down, let it dry in a well-ventilated room, or charge wirelessly while you wait.',
      },
    ],
  },
  {
    slug: 'eject-water-samsung-galaxy-s24-fe',
    name: 'Samsung Galaxy S24 FE',
    shortName: 'Galaxy S24 FE',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S24 FE', 'Galaxy S23 FE', 'Galaxy S24'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s23-ultra',
    name: 'Samsung Galaxy S23 Ultra',
    shortName: 'Galaxy S23 Ultra',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S23 Ultra', 'Galaxy S23+', 'Galaxy S23'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s23-plus',
    name: 'Samsung Galaxy S23+',
    shortName: 'Galaxy S23+',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S23+', 'Galaxy S23', 'Galaxy S23 Ultra'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s23',
    name: 'Samsung Galaxy S23',
    shortName: 'Galaxy S23',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S23', 'Galaxy S23+', 'Galaxy S22'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s23-fe',
    name: 'Samsung Galaxy S23 FE',
    shortName: 'Galaxy S23 FE',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S23 FE', 'Galaxy S21 FE', 'Galaxy S23'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s22-ultra',
    name: 'Samsung Galaxy S22 Ultra',
    shortName: 'Galaxy S22 Ultra',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m fresh water up to 30 min per IEC 60529)',
    grilleSpecs: 'Stereo speakers (bottom speaker slot next to USB-C port, upper earpiece slit)',
    compat: ['Galaxy S22 Ultra'],
    customTips: [
      'If exposed to salt water, Samsung says to wash the phone with fresh water and dry it thoroughly with a clean, soft cloth, so salt does not build up in the speaker or microphone openings.',
    ],
    customFaqs: [
      {
        q: 'Does older age affect the S22 Ultra IP68 water resistance seals?',
        a: 'It can. Samsung says water resistance is not permanent and may diminish over time because of normal wear and tear, and that chips and cracks can reduce it a lot. If your S22 Ultra gets wet, dry it promptly rather than relying on the rating.',
      },
      {
        q: 'What should I do if the Samsung "Moisture detected" notification won\'t turn off?',
        a: 'Make sure the USB-C port is thoroughly dry. Wipe the port with a dry cloth or gently shake the phone with the port facing down, then let it dry in a well-ventilated area or near a fan. Do not use hair dryers, cotton buds, or rubbing alcohol inside the port. Samsung suggests wireless charging as an alternative while you wait.',
      },
    ],
  },
  {
    slug: 'eject-water-samsung-galaxy-s22-plus',
    name: 'Samsung Galaxy S22+',
    shortName: 'Galaxy S22+',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S22+', 'Galaxy S22', 'Galaxy S22 Ultra'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s22',
    name: 'Samsung Galaxy S22',
    shortName: 'Galaxy S22',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S22', 'Galaxy S22+', 'Galaxy S21'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s21-ultra',
    name: 'Samsung Galaxy S21 Ultra',
    shortName: 'Galaxy S21 Ultra',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S21 Ultra', 'Galaxy S21+', 'Galaxy S21'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s21',
    name: 'Samsung Galaxy S21 & S21+',
    shortName: 'Galaxy S21',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S21', 'Galaxy S21+', 'Galaxy S21 FE'],
  },
  {
    slug: 'eject-water-samsung-galaxy-s20',
    name: 'Samsung Galaxy S20 & S20 Ultra',
    shortName: 'Galaxy S20',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Galaxy S20 Ultra', 'Galaxy S20+', 'Galaxy S20', 'Galaxy S20 FE'],
  },

  // ==========================================
  // 6. SAMSUNG GALAXY Z-SERIES FOLDABLES
  // ==========================================
  {
    slug: 'fix-samsung-galaxy-z-fold-6-speaker',
    name: 'Samsung Galaxy Z Fold 6',
    shortName: 'Galaxy Z Fold 6',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP48 (1.5m fresh water up to 30 min per IEC 60529)',
    grilleSpecs: 'Dual stereo speakers located on top and bottom frame perimeter',
    compat: ['Galaxy Z Fold 6'],
  },
  {
    slug: 'fix-samsung-galaxy-z-fold-5-speaker',
    name: 'Samsung Galaxy Z Fold 5',
    shortName: 'Galaxy Z Fold 5',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IPX8 (Water resistance up to 1.5m for 30 min)',
    compat: ['Galaxy Z Fold 5', 'Galaxy Z Fold 4', 'Galaxy Z Fold 6'],
  },
  {
    slug: 'fix-samsung-galaxy-z-fold-4-speaker',
    name: 'Samsung Galaxy Z Fold 4',
    shortName: 'Galaxy Z Fold 4',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IPX8 (1.5m up to 30 min)',
    compat: ['Galaxy Z Fold 4', 'Galaxy Z Fold 3'],
  },
  {
    slug: 'fix-samsung-galaxy-z-flip-6-speaker',
    name: 'Samsung Galaxy Z Flip 6',
    shortName: 'Galaxy Z Flip 6',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP48 (Water resistance up to 1.5m for 30 min)',
    compat: ['Galaxy Z Flip 6', 'Galaxy Z Flip 5', 'Galaxy Z Flip 4'],
  },
  {
    slug: 'fix-samsung-galaxy-z-flip-5-speaker',
    name: 'Samsung Galaxy Z Flip 5',
    shortName: 'Galaxy Z Flip 5',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IPX8 (Water resistance up to 1.5m for 30 min)',
    compat: ['Galaxy Z Flip 5', 'Galaxy Z Flip 4', 'Galaxy Z Flip 6'],
  },
  {
    slug: 'fix-samsung-galaxy-z-flip-4-speaker',
    name: 'Samsung Galaxy Z Flip 4',
    shortName: 'Galaxy Z Flip 4',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IPX8 (1.5m up to 30 min)',
    compat: ['Galaxy Z Flip 4', 'Galaxy Z Flip 3'],
  },

  // ==========================================
  // 7. SAMSUNG GALAXY A & M SERIES
  // ==========================================
  {
    slug: 'fix-samsung-galaxy-a55-speaker',
    name: 'Samsung Galaxy A55 5G',
    shortName: 'Galaxy A55',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP67 (1m water depth up to 30 min)',
    compat: ['Galaxy A55 5G', 'Galaxy A54 5G', 'Galaxy A35 5G'],
  },
  {
    slug: 'fix-samsung-galaxy-a54-speaker',
    name: 'Samsung Galaxy A54 5G',
    shortName: 'Galaxy A54',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP67 (1m depth up to 30 min)',
    compat: ['Galaxy A54 5G', 'Galaxy A53 5G', 'Galaxy A55 5G'],
  },
  {
    slug: 'fix-samsung-galaxy-a35-speaker',
    name: 'Samsung Galaxy A35 5G',
    shortName: 'Galaxy A35',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP67 (1m depth up to 30 min)',
    compat: ['Galaxy A35 5G', 'Galaxy A34 5G', 'Galaxy A55 5G'],
  },
  {
    slug: 'fix-samsung-galaxy-a34-speaker',
    name: 'Samsung Galaxy A34 5G',
    shortName: 'Galaxy A34',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'IP67 (1m depth up to 30 min)',
    compat: ['Galaxy A34 5G', 'Galaxy A33 5G', 'Galaxy A35 5G'],
  },
  {
    slug: 'fix-samsung-galaxy-a25-speaker',
    name: 'Samsung Galaxy A25 5G',
    shortName: 'Galaxy A25',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'Standard splash resistant acoustic grille',
    compat: ['Galaxy A25 5G', 'Galaxy A24', 'Galaxy A15 5G'],
    customTips: [
      'Locate your speaker ports: the primary loudspeaker is behind the 5-hole grille on the bottom edge beside the USB-C port and 3.5mm headphone jack. The secondary stereo earpiece speaker is integrated into the slim slit above the Infinity-U camera notch.',
      'Important water protection notice: unlike Samsung Galaxy A35/A55 models, the Galaxy A25 5G does NOT carry an official IP67 or IP68 waterproof rating. It features basic splash resistance only — never submerge it in water or wash it under running water.',
      'Check the 3.5mm headphone jack: water entering the bottom 3.5mm audio jack can short the headphone detection pins, tricking One UI into believing wired headphones are plugged in and muting the loudspeaker. Shake droplets out of the jack with the bottom facing down.',
      'If the phone gets wet from rain, spills, or splashes, immediately turn off the device, blot the exterior dry with a towel, and run 165 Hz sound with the speaker openings angled downward onto an absorbent cloth.',
      'Run Samsung hardware diagnostics: open the Samsung Phone dialer and enter *#0*#, then tap "SPEAKER" to test audio clarity across both the bottom loudspeaker and top earpiece.',
    ],
    customFaqs: [
      {
        q: 'Where are the speakers located on the Samsung Galaxy A25 5G?',
        a: 'The Galaxy A25 5G features stereo speakers. The main loudspeaker is located on the bottom edge behind a 5-hole grille positioned between the USB-C port and the outer frame, right next to the 3.5mm headphone jack. The secondary stereo earpiece speaker is housed in the slim horizontal slit directly above the front camera notch at the top bezel.',
      },
      {
        q: 'Is the Samsung Galaxy A25 5G waterproof?',
        a: 'No. The Galaxy A25 5G does not have an IP67 or IP68 water rating, so it is not made for submersion in water, sinks, or pools. If it gets wet, turn it off, wipe it dry, and let it dry fully before charging.',
      },
      {
        q: 'How do I test the speakers on Galaxy A25 using the Samsung diagnostic menu?',
        a: 'Open the default Samsung Phone dialer and enter *#0*#. In the diagnostic grid, tap "SPEAKER". The phone will play a test melody through the bottom loudspeaker, and tapping again or pressing the screen will cycle audio to the top earpiece, allowing you to verify that both drivers produce clean, unmuffled sound.',
      },
      {
        q: 'Why is sound muted or playing through headphones on my Galaxy A25 after water exposure?',
        a: 'The Galaxy A25 has a 3.5 mm headphone jack on the bottom edge. If water gets into it, the phone may act as if headphones are connected and send sound away from the speaker. Tap the bottom of the phone gently against your palm and let the socket air-dry.',
      },
      {
        q: 'How does 165 Hz water eject protect non-submersible phones like the Galaxy A25?',
        a: 'It cannot protect the phone. The 165 Hz tone only plays through the speaker, and with the grille facing down it may help shake loose droplets sitting in the opening. On a phone without an IP rating, drying it promptly matters more than any sound.',
      },
    ],
  },
  {
    slug: 'fix-samsung-galaxy-a15-speaker',
    name: 'Samsung Galaxy A15 (5G & 4G)',
    shortName: 'Galaxy A15',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'Standard splash resistant acoustic grille',
    compat: ['Galaxy A15 5G', 'Galaxy A15 4G', 'Galaxy A14'],
  },
  {
    slug: 'fix-samsung-galaxy-a14-speaker',
    name: 'Samsung Galaxy A14 5G',
    shortName: 'Galaxy A14',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'Standard splash resistant acoustic grille',
    compat: ['Galaxy A14 5G', 'Galaxy A14 4G', 'Galaxy A13'],
  },
  {
    slug: 'fix-samsung-galaxy-m54-speaker',
    name: 'Samsung Galaxy M54 5G',
    shortName: 'Galaxy M54',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'Standard water repellent coating',
    compat: ['Galaxy M54 5G', 'Galaxy M53 5G', 'Galaxy M34 5G'],
  },
  {
    slug: 'fix-samsung-galaxy-m34-speaker',
    name: 'Samsung Galaxy M34 5G',
    shortName: 'Galaxy M34',
    brand: 'Samsung',
    category: 'smartphone',
    ipRating: 'Standard water repellent coating',
    compat: ['Galaxy M34 5G', 'Galaxy M33 5G', 'Galaxy M14 5G'],
  },

  // ==========================================
  // 8. SAMSUNG WEARABLES & BUDS
  // ==========================================
  {
    slug: 'clean-galaxy-buds-3-pro-speaker',
    name: 'Samsung Galaxy Buds 3 Pro',
    shortName: 'Galaxy Buds 3 Pro',
    brand: 'Samsung',
    category: 'earbuds',
    ipRating: 'IP57 (Water and dust resistance up to 1m for 30 min)',
    compat: ['Galaxy Buds 3 Pro', 'Galaxy Buds 3', 'Galaxy Buds 2 Pro'],
  },
  {
    slug: 'clean-galaxy-buds-2-pro-speaker',
    name: 'Samsung Galaxy Buds 2 Pro',
    shortName: 'Galaxy Buds 2 Pro',
    brand: 'Samsung',
    category: 'earbuds',
    ipRating: 'IPX7 (Water resistance up to 1m for 30 min)',
    compat: ['Galaxy Buds 2 Pro', 'Galaxy Buds 2', 'Galaxy Buds Pro'],
  },
  {
    slug: 'clean-galaxy-buds-fe-speaker',
    name: 'Samsung Galaxy Buds FE',
    shortName: 'Galaxy Buds FE',
    brand: 'Samsung',
    category: 'earbuds',
    ipRating: 'IPX2 (Splash and sweat resistant)',
    compat: ['Galaxy Buds FE', 'Galaxy Buds 2', 'Galaxy Buds+'],
  },
  {
    slug: 'eject-water-galaxy-watch-ultra',
    name: 'Samsung Galaxy Watch Ultra',
    shortName: 'Galaxy Watch Ultra',
    brand: 'Samsung',
    category: 'smartwatch',
    ipRating: '10ATM / IP68 / MIL-STD-810H (100m depth rating)',
    compat: ['Galaxy Watch Ultra (47mm)', 'Galaxy Watch 7'],
  },
  {
    slug: 'eject-water-galaxy-watch-7',
    name: 'Samsung Galaxy Watch 7',
    shortName: 'Galaxy Watch 7',
    brand: 'Samsung',
    category: 'smartwatch',
    ipRating: '5ATM + IP68 (50m depth rating, MIL-STD-810H)',
    compat: ['Galaxy Watch 7 (44mm & 40mm)', 'Galaxy Watch 6'],
  },
  {
    slug: 'eject-water-galaxy-watch-6',
    name: 'Samsung Galaxy Watch 6 & Classic',
    shortName: 'Galaxy Watch 6',
    brand: 'Samsung',
    category: 'smartwatch',
    ipRating: '5ATM + IP68 (50m water resistance)',
    compat: ['Galaxy Watch 6 Classic', 'Galaxy Watch 6', 'Galaxy Watch 5 Pro'],
  },

  // ==========================================
  // 9. GOOGLE PIXEL
  // ==========================================
  {
    slug: 'fix-pixel-9-pro-fold-speaker',
    name: 'Google Pixel 9 Pro Fold',
    shortName: 'Pixel 9 Pro Fold',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IPX8 (Submersible up to 1.5m for 30 min)',
    compat: ['Pixel 9 Pro Fold', 'Pixel Fold', 'Pixel 9 Pro XL'],
  },
  {
    slug: 'fix-pixel-9-pro-xl-speaker',
    name: 'Google Pixel 9 Pro XL',
    shortName: 'Pixel 9 Pro XL',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP68 (Submersible up to 1.5m for 30 min)',
    compat: ['Pixel 9 Pro XL', 'Pixel 9 Pro', 'Pixel 9'],
  },
  {
    slug: 'fix-pixel-9-pro-speaker',
    name: 'Google Pixel 9 Pro',
    shortName: 'Pixel 9 Pro',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Pixel 9 Pro', 'Pixel 9 Pro XL', 'Pixel 9'],
  },
  {
    slug: 'fix-pixel-9-speaker',
    name: 'Google Pixel 9',
    shortName: 'Pixel 9',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Pixel 9', 'Pixel 9 Pro', 'Pixel 8'],
  },
  {
    slug: 'fix-pixel-8-pro-speaker',
    name: 'Google Pixel 8 Pro',
    shortName: 'Pixel 8 Pro',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP68 (IEC 60529)',
    grilleSpecs: 'Stereo speakers (bottom speaker to right of USB-C port, top earpiece speaker)',
    compat: ['Pixel 8 Pro'],
    customTips: [
      'If the Android notification "Liquid or debris in USB port" appears, do not connect a USB-C charger until the port has dried completely.',
      'Never insert SIM ejector keys or paperclips into the microphone or speaker openings on the bottom frame, or blast them with compressed air.',
    ],
    customFaqs: [
      {
        q: 'What should I do if my Pixel 8 Pro falls into ocean water or a chlorinated pool?',
        a: 'Google’s advice for a wet Pixel is to lift it out of the water, turn it off, dry it with a soft cloth and let it finish drying on a flat surface at room temperature. If the sound is muffled, run the 165 Hz water eject tone with the speakers pointed downward, and let it dry thoroughly before charging.',
      },
      {
        q: 'What does the 165 Hz tone do for the Pixel 8 Pro speakers?',
        a: 'It plays a low tone through the speakers at the volume you set. With the bottom grille facing down, the speaker\'s movement can help shake loose droplets sitting in the opening. It will not dry the phone inside or fix a speaker that is damaged.',
      },
      {
        q: 'What does the "Liquid or debris in USB port" notification mean on Pixel 8 Pro?',
        a: 'The notification is about the USB-C port, not the speaker. The tone only plays through the speaker openings, so the port still needs to air-dry before you charge with a cable.',
      },
    ],
  },
  {
    slug: 'fix-pixel-8-speaker',
    name: 'Google Pixel 8',
    shortName: 'Pixel 8',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Pixel 8', 'Pixel 8 Pro', 'Pixel 8a'],
  },
  {
    slug: 'fix-pixel-8a-speaker',
    name: 'Google Pixel 8a',
    shortName: 'Pixel 8a',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP67 (1m depth up to 30 min)',
    compat: ['Pixel 8a', 'Pixel 7a', 'Pixel 8'],
  },
  {
    slug: 'fix-pixel-7-pro-speaker',
    name: 'Google Pixel 7 Pro',
    shortName: 'Pixel 7 Pro',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Pixel 7 Pro', 'Pixel 7', 'Pixel 6 Pro'],
  },
  {
    slug: 'fix-pixel-7-speaker',
    name: 'Google Pixel 7',
    shortName: 'Pixel 7',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP68 (IEC 60529)',
    grilleSpecs: 'Stereo speakers (bottom speaker to right of USB-C port, top earpiece speaker)',
    compat: ['Pixel 7'],
  },
  {
    slug: 'fix-pixel-7a-speaker',
    name: 'Google Pixel 7a',
    shortName: 'Pixel 7a',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP67 (1m depth up to 30 min per IEC 60529)',
    grilleSpecs: 'Stereo speakers (bottom-firing speaker port and top earpiece speaker)',
    compat: ['Pixel 7a'],
  },
  {
    slug: 'fix-pixel-6-pro-speaker',
    name: 'Google Pixel 6 Pro',
    shortName: 'Pixel 6 Pro',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Pixel 6 Pro', 'Pixel 6', 'Pixel 7 Pro'],
  },
  {
    slug: 'fix-pixel-6-speaker',
    name: 'Google Pixel 6',
    shortName: 'Pixel 6',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m up to 30 min)',
    compat: ['Pixel 6', 'Pixel 6 Pro', 'Pixel 6a'],
  },
  {
    slug: 'fix-pixel-6a-speaker',
    name: 'Google Pixel 6a',
    shortName: 'Pixel 6a',
    brand: 'Google',
    category: 'smartphone',
    ipRating: 'IP67 (1m depth up to 30 min)',
    compat: ['Pixel 6a', 'Pixel 7a', 'Pixel 6'],
  },
  {
    slug: 'clean-pixel-buds-pro-2-speaker',
    name: 'Google Pixel Buds Pro 2',
    shortName: 'Pixel Buds Pro 2',
    brand: 'Google',
    category: 'earbuds',
    ipRating: 'IP54 (Earbuds) / IPX4 (Case) under IEC 60529',
    grilleSpecs: '11 mm dynamic speaker driver with acoustic mesh opening',
    compat: ['Pixel Buds Pro 2'],
  },
  {
    slug: 'clean-pixel-buds-pro-speaker',
    name: 'Google Pixel Buds Pro',
    shortName: 'Pixel Buds Pro',
    brand: 'Google',
    category: 'earbuds',
    ipRating: 'IPX4 (Sweat and water resistant)',
    compat: ['Pixel Buds Pro', 'Pixel Buds A-Series'],
  },
  {
    slug: 'eject-water-pixel-watch-3',
    name: 'Google Pixel Watch 3',
    shortName: 'Pixel Watch 3',
    brand: 'Google',
    category: 'smartwatch',
    ipRating: '5ATM / IP68 (50m water resistance rating)',
    compat: ['Pixel Watch 3 (45mm & 41mm)', 'Pixel Watch 2'],
  },
  {
    slug: 'eject-water-pixel-watch-2',
    name: 'Google Pixel Watch 2',
    shortName: 'Pixel Watch 2',
    brand: 'Google',
    category: 'smartwatch',
    ipRating: '5ATM / IP68 (50m water resistance)',
    compat: ['Pixel Watch 2', 'Pixel Watch 1st Gen'],
  },

  // ==========================================
  // 10. XIAOMI, REDMI & POCO
  // ==========================================
  {
    slug: 'fix-xiaomi-14-ultra-speaker',
    name: 'Xiaomi 14 Ultra',
    shortName: 'Xiaomi 14 Ultra',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m depth up to 30 min)',
    compat: ['Xiaomi 14 Ultra', 'Xiaomi 14 Pro', 'Xiaomi 14'],
  },
  {
    slug: 'fix-xiaomi-14-speaker',
    name: 'Xiaomi 14 & 14 Pro',
    shortName: 'Xiaomi 14',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m depth up to 30 min)',
    compat: ['Xiaomi 14', 'Xiaomi 14 Pro', 'Xiaomi 13'],
  },
  {
    slug: 'fix-xiaomi-13-ultra-speaker',
    name: 'Xiaomi 13 Ultra',
    shortName: 'Xiaomi 13 Ultra',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m depth up to 30 min)',
    compat: ['Xiaomi 13 Ultra', 'Xiaomi 13 Pro', 'Xiaomi 14 Ultra'],
  },
  {
    slug: 'fix-xiaomi-13-pro-speaker',
    name: 'Xiaomi 13 Pro',
    shortName: 'Xiaomi 13 Pro',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m depth up to 30 min)',
    compat: ['Xiaomi 13 Pro', 'Xiaomi 13', 'Xiaomi 12 Pro'],
  },
  {
    slug: 'fix-xiaomi-13t-pro-speaker',
    name: 'Xiaomi 13T & 13T Pro',
    shortName: 'Xiaomi 13T Pro',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m depth up to 30 min)',
    compat: ['Xiaomi 13T Pro', 'Xiaomi 13T', 'Xiaomi 14T Pro'],
  },
  {
    slug: 'fix-xiaomi-12-pro-speaker',
    name: 'Xiaomi 12 & 12 Pro',
    shortName: 'Xiaomi 12 Pro',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'Standard splash resistant acoustic chamber',
    compat: ['Xiaomi 12 Pro', 'Xiaomi 12', 'Xiaomi 12T Pro'],
  },
  {
    slug: 'fix-redmi-note-13-pro-plus-speaker',
    name: 'Redmi Note 13 Pro+',
    shortName: 'Redmi Note 13 Pro+',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m depth up to 30 min)',
    compat: ['Redmi Note 13 Pro+', 'Redmi Note 13 Pro', 'Redmi Note 13'],
  },
  {
    slug: 'fix-redmi-note-13-pro-speaker',
    name: 'Redmi Note 13 Pro (5G & 4G)',
    shortName: 'Redmi Note 13 Pro',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP54 (Dust and splash resistance)',
    compat: ['Redmi Note 13 Pro 5G', 'Redmi Note 13 Pro 4G', 'Redmi Note 12 Pro'],
  },
  {
    slug: 'fix-redmi-note-13-speaker',
    name: 'Redmi Note 13',
    shortName: 'Redmi Note 13',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP54 (Splash and dust resistance per Xiaomi specs)',
    grilleSpecs: 'Dual speakers with Dolby Atmos (bottom speaker and top speaker)',
    compat: ['Redmi Note 13'],
    customTips: [
      'Important IP54 water resistance notice: Redmi Note 13 is IP54 splash-resistant only — it is NOT waterproof and cannot survive immersion. Never submerge the device in water or hold it under a running faucet. Blot liquid off immediately with a dry cloth.',
      'Check for headphone mode: if water gets into the top 3.5 mm headphone jack, the phone may act as if headphones are connected and mute the speakers. Tap the phone gently against your palm with the top edge facing down and let the jack dry.',
    ],
    customFaqs: [
      {
        q: 'Why does my Redmi Note 13 show a headphone icon and mute the speaker after getting wet?',
        a: 'The 3.5mm audio jack on the top frame has mechanical and electrical sensing leaves. When moisture enters the jack, liquid bridges the contacts and signals the audio chip that wired headphones are connected, muting external loudspeaker audio. Shake water out of the 3.5mm jack, gently absorb surface moisture with the tip of a paper towel, and let it air-dry.',
      },
      {
        q: 'Is the Redmi Note 13 waterproof enough to survive submersion?',
        a: 'No. The Redmi Note 13 is rated IP54, which covers light splashes, rain, and dust, not submersion. If it gets wet, wipe it dry and let the openings dry fully at room temperature before charging. The tone only plays through the speakers; it does not dry anything inside.',
      },
    ],
  },
  {
    slug: 'fix-redmi-note-12-pro-speaker',
    name: 'Redmi Note 12 Pro & Pro+',
    shortName: 'Redmi Note 12 Pro',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP53 (Dust and splash protection)',
    compat: ['Redmi Note 12 Pro+', 'Redmi Note 12 Pro', 'Redmi Note 12'],
  },
  {
    slug: 'fix-redmi-note-12-speaker',
    name: 'Redmi Note 12',
    shortName: 'Redmi Note 12',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP53 (Dust and splash protection)',
    compat: ['Redmi Note 12 4G', 'Redmi Note 12 5G', 'Redmi 12'],
  },
  {
    slug: 'fix-redmi-13c-speaker',
    name: 'Redmi 13C',
    shortName: 'Redmi 13C',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP52 (Xiaomi FAQ)',
    grilleSpecs: 'Speaker grille (layout not published by Xiaomi)',
    compat: ['Redmi 13C'],
  },
  {
    slug: 'fix-poco-f6-pro-speaker',
    name: 'Poco F6 Pro',
    shortName: 'Poco F6 Pro',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP54 (Dust and splash resistance)',
    compat: ['Poco F6 Pro', 'Poco F6', 'Poco F5 Pro'],
  },
  {
    slug: 'fix-poco-f6-speaker',
    name: 'Poco F6',
    shortName: 'Poco F6',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP64 (Dust-tight and water splash resistant)',
    compat: ['Poco F6', 'Poco F6 Pro', 'Poco F5'],
  },
  {
    slug: 'fix-poco-x6-pro-speaker',
    name: 'Poco X6 Pro',
    shortName: 'Poco X6 Pro',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP54 (Dust and splash resistance)',
    compat: ['Poco X6 Pro 5G', 'Poco X6 5G', 'Poco X5 Pro'],
  },
  {
    slug: 'fix-poco-x6-speaker',
    name: 'Poco X6',
    shortName: 'Poco X6',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP54 (Dust and splash resistance)',
    compat: ['Poco X6 5G', 'Poco X6 Pro 5G', 'Poco X5'],
  },
  {
    slug: 'fix-poco-m6-pro-speaker',
    name: 'Poco M6 Pro & M6 5G',
    shortName: 'Poco M6 Pro',
    brand: 'Xiaomi',
    category: 'smartphone',
    ipRating: 'IP54 (Dust and splash protection)',
    compat: ['Poco M6 Pro', 'Poco M6 5G', 'Poco M5'],
  },

  // ==========================================
  // 11. ONEPLUS
  // ==========================================
  {
    slug: 'fix-oneplus-13-speaker',
    name: 'OnePlus 13',
    shortName: 'OnePlus 13',
    brand: 'OnePlus',
    category: 'smartphone',
    ipRating: 'IP68 / IP69 (High-pressure water jet and submersion rating)',
    compat: ['OnePlus 13', 'OnePlus 12', 'OnePlus 13R'],
  },
  {
    slug: 'fix-oneplus-12-speaker',
    name: 'OnePlus 12',
    shortName: 'OnePlus 12',
    brand: 'OnePlus',
    category: 'smartphone',
    ipRating: 'IP65 (Water jet and dust protection with Aqua Touch)',
    compat: ['OnePlus 12', 'OnePlus 12R', 'OnePlus 11'],
  },
  {
    slug: 'fix-oneplus-12r-speaker',
    name: 'OnePlus 12R',
    shortName: 'OnePlus 12R',
    brand: 'OnePlus',
    category: 'smartphone',
    ipRating: 'IP64 (Dust-tight and splash resistant)',
    compat: ['OnePlus 12R', 'OnePlus 12', 'OnePlus 11R'],
  },
  {
    slug: 'fix-oneplus-11-speaker',
    name: 'OnePlus 11 5G',
    shortName: 'OnePlus 11',
    brand: 'OnePlus',
    category: 'smartphone',
    ipRating: 'IP64 (Dust and splash resistant)',
    compat: ['OnePlus 11 5G', 'OnePlus 11R', 'OnePlus 10 Pro'],
  },
  {
    slug: 'fix-oneplus-10-pro-speaker',
    name: 'OnePlus 10 Pro',
    shortName: 'OnePlus 10 Pro',
    brand: 'OnePlus',
    category: 'smartphone',
    ipRating: 'IP68 (Water resistant up to 1.5m for 30 min)',
    compat: ['OnePlus 10 Pro', 'OnePlus 10T', 'OnePlus 9 Pro'],
  },
  {
    slug: 'fix-oneplus-open-speaker',
    name: 'OnePlus Open',
    shortName: 'OnePlus Open',
    brand: 'OnePlus',
    category: 'smartphone',
    ipRating: 'IPX4 (Splash and sweat resistance)',
    compat: ['OnePlus Open', 'Oppo Find N3'],
  },
  {
    slug: 'fix-oneplus-nord-4-speaker',
    name: 'OnePlus Nord 4',
    shortName: 'OnePlus Nord 4',
    brand: 'OnePlus',
    category: 'smartphone',
    ipRating: 'IP65 (All-metal unibody with water jet protection)',
    compat: ['OnePlus Nord 4', 'OnePlus Nord 3', 'OnePlus Nord CE 4'],
  },
  {
    slug: 'fix-oneplus-nord-ce-4-speaker',
    name: 'OnePlus Nord CE 4 & CE 4 Lite',
    shortName: 'OnePlus Nord CE 4',
    brand: 'OnePlus',
    category: 'smartphone',
    ipRating: 'IP54 (Dust and splash resistance)',
    compat: ['OnePlus Nord CE 4', 'OnePlus Nord CE 4 Lite', 'OnePlus Nord CE 3'],
  },
  {
    slug: 'clean-oneplus-buds-pro-3-speaker',
    name: 'OnePlus Buds Pro 3 & Buds Pro 2',
    shortName: 'OnePlus Buds Pro 3',
    brand: 'OnePlus',
    category: 'earbuds',
    ipRating: 'IP55 (Dust and water resistant)',
    compat: ['OnePlus Buds Pro 3', 'OnePlus Buds Pro 2', 'OnePlus Buds 3'],
  },
  {
    slug: 'eject-water-oneplus-watch-2',
    name: 'OnePlus Watch 2 & Watch 2R',
    shortName: 'OnePlus Watch 2',
    brand: 'OnePlus',
    category: 'smartwatch',
    ipRating: '5ATM + IP68 / MIL-STD-810H (50m water resistance)',
    compat: ['OnePlus Watch 2', 'OnePlus Watch 2R'],
  },

  // ==========================================
  // 12. VIVO, OPPO & REALME
  // ==========================================
  {
    slug: 'fix-vivo-x100-pro-speaker',
    name: 'Vivo X100 Pro',
    shortName: 'Vivo X100 Pro',
    brand: 'Vivo',
    category: 'smartphone',
    ipRating: 'IP68 / IP69 (Submersible and high-pressure water jet resistance)',
    compat: ['Vivo X100 Pro', 'Vivo X100 Ultra', 'Vivo X100'],
  },
  {
    slug: 'fix-vivo-x100-ultra-speaker',
    name: 'Vivo X100 Ultra',
    shortName: 'Vivo X100 Ultra',
    brand: 'Vivo',
    category: 'smartphone',
    ipRating: 'IP68 / IP69 (1.5m depth up to 30 min)',
    compat: ['Vivo X100 Ultra', 'Vivo X100 Pro', 'Vivo X90 Pro+'],
  },
  {
    slug: 'fix-vivo-v30-pro-speaker',
    name: 'Vivo V30 Pro',
    shortName: 'Vivo V30 Pro',
    brand: 'Vivo',
    category: 'smartphone',
    ipRating: 'IP54 (Dust and splash resistance)',
    compat: ['Vivo V30 Pro', 'Vivo V30', 'Vivo V29 Pro'],
  },
  {
    slug: 'fix-vivo-v30-speaker',
    name: 'Vivo V30',
    shortName: 'Vivo V30',
    brand: 'Vivo',
    category: 'smartphone',
    ipRating: 'IP54 (Dust and splash resistance)',
    compat: ['Vivo V30', 'Vivo V30e', 'Vivo V30 Lite'],
  },
  {
    slug: 'fix-vivo-y200-speaker',
    name: 'Vivo Y200 & Y100',
    shortName: 'Vivo Y200',
    brand: 'Vivo',
    category: 'smartphone',
    ipRating: 'IP54 (Dust and splash resistance)',
    compat: ['Vivo Y200 5G', 'Vivo Y200e', 'Vivo Y100 5G'],
  },
  {
    slug: 'fix-oppo-find-x7-ultra-speaker',
    name: 'Oppo Find X7 Ultra',
    shortName: 'Oppo Find X7 Ultra',
    brand: 'Oppo',
    category: 'smartphone',
    ipRating: 'IP68 (Submersible up to 1.5m for 30 min)',
    compat: ['Oppo Find X7 Ultra', 'Oppo Find X7', 'Oppo Find X6 Pro'],
  },
  {
    slug: 'fix-oppo-find-x7-speaker',
    name: 'Oppo Find X7',
    shortName: 'Oppo Find X7',
    brand: 'Oppo',
    category: 'smartphone',
    ipRating: 'IP65 (Dust-tight and water jet protection)',
    compat: ['Oppo Find X7', 'Oppo Find X7 Ultra', 'Oppo Find X6'],
  },
  {
    slug: 'fix-oppo-find-n3-speaker',
    name: 'Oppo Find N3 & Find N3 Flip',
    shortName: 'Oppo Find N3',
    brand: 'Oppo',
    category: 'smartphone',
    ipRating: 'IPX4 (Splash resistant foldable)',
    compat: ['Oppo Find N3', 'Oppo Find N3 Flip', 'OnePlus Open'],
  },
  {
    slug: 'fix-oppo-reno-12-pro-speaker',
    name: 'Oppo Reno 12 Pro',
    shortName: 'Oppo Reno 12 Pro',
    brand: 'Oppo',
    category: 'smartphone',
    ipRating: 'IP65 (Dust and water jet resistant with Splash Touch)',
    compat: ['Oppo Reno 12 Pro', 'Oppo Reno 12', 'Oppo Reno 11 Pro'],
  },
  {
    slug: 'fix-oppo-reno-11-pro-speaker',
    name: 'Oppo Reno 11 Pro & Reno 11',
    shortName: 'Oppo Reno 11 Pro',
    brand: 'Oppo',
    category: 'smartphone',
    ipRating: 'Standard splash resistant acoustic grille',
    compat: ['Oppo Reno 11 Pro', 'Oppo Reno 11', 'Oppo Reno 10 Pro'],
  },
  {
    slug: 'fix-realme-gt-6-speaker',
    name: 'Realme GT 6',
    shortName: 'Realme GT 6',
    brand: 'Realme',
    category: 'smartphone',
    ipRating: 'IP65 (Dust-tight and water jet resistant)',
    compat: ['Realme GT 6', 'Realme GT 6T', 'Realme GT Neo 6'],
  },
  {
    slug: 'fix-realme-gt-neo-6-speaker',
    name: 'Realme GT Neo 6 & Neo 6 SE',
    shortName: 'Realme GT Neo 6',
    brand: 'Realme',
    category: 'smartphone',
    ipRating: 'IP65 (Dust and water jet resistant)',
    compat: ['Realme GT Neo 6', 'Realme GT Neo 6 SE', 'Realme GT 5'],
  },
  {
    slug: 'fix-realme-12-pro-plus-speaker',
    name: 'Realme 12 Pro+',
    shortName: 'Realme 12 Pro+',
    brand: 'Realme',
    category: 'smartphone',
    ipRating: 'IP65 (Dust and water jet protection per realme specs)',
    grilleSpecs: 'Dual stereo speakers with Dolby Atmos (bottom-firing grille and upper earpiece)',
    compat: ['Realme 12 Pro+ 5G'],
  },
  {
    slug: 'fix-realme-12-pro-speaker',
    name: 'Realme 12 Pro & 12 5G',
    shortName: 'Realme 12 Pro',
    brand: 'Realme',
    category: 'smartphone',
    ipRating: 'IP65 (Dust and water jet protection)',
    compat: ['Realme 12 Pro', 'Realme 12 5G', 'Realme 12+'],
  },
  {
    slug: 'fix-realme-c67-speaker',
    name: 'Realme C67 & C55',
    shortName: 'Realme C67',
    brand: 'Realme',
    category: 'smartphone',
    ipRating: 'IP54 (Dust and splash resistance)',
    compat: ['Realme C67 5G', 'Realme C67 4G', 'Realme C55'],
  },

  // ==========================================
  // 13. MOTOROLA
  // ==========================================
  {
    slug: 'fix-motorola-edge-50-ultra-speaker',
    name: 'Motorola Edge 50 Ultra',
    shortName: 'Moto Edge 50 Ultra',
    brand: 'Motorola',
    category: 'smartphone',
    ipRating: 'IP68 (1.5m fresh water up to 30 min per Motorola specs)',
    grilleSpecs: 'Dual stereo speakers with Dolby Atmos (bottom speaker port and upper earpiece)',
    compat: ['Motorola Edge 50 Ultra'],
    customTips: [
      'Fresh water vs. pool and ocean water: if the phone was in salt water or a pool, follow Motorola’s cleaning advice and let it dry fully before you play the 165 Hz water eject tone.',
    ],
    customFaqs: [
      {
        q: 'Is 165 Hz water ejection safe for Motorola Dolby Atmos speakers?',
        a: 'It is an ordinary audio tone played at the volume you set, like loud music. Keep it away from your ears, stop if you hear rattling or distortion, and do not run it on a speaker that was already damaged.',
      },
    ],
  },
  {
    slug: 'fix-motorola-edge-50-pro-speaker',
    name: 'Motorola Edge 50 Pro',
    shortName: 'Moto Edge 50 Pro',
    brand: 'Motorola',
    category: 'smartphone',
    ipRating: 'IP68 (Submersible up to 1.5m for 30 min)',
    compat: ['Motorola Edge 50 Pro', 'Motorola Edge 50 Fusion', 'Motorola Edge 40 Pro'],
  },
  {
    slug: 'fix-motorola-edge-50-fusion-speaker',
    name: 'Motorola Edge 50 Fusion',
    shortName: 'Moto Edge 50 Fusion',
    brand: 'Motorola',
    category: 'smartphone',
    ipRating: 'IP68 (Submersible up to 1.5m for 30 min)',
    compat: ['Motorola Edge 50 Fusion', 'Motorola Edge 50 Pro', 'Motorola Edge 40 Neo'],
  },
  {
    slug: 'fix-motorola-razr-50-ultra-speaker',
    name: 'Motorola Razr 50 Ultra (Razr+ 2024)',
    shortName: 'Moto Razr 50 Ultra',
    brand: 'Motorola',
    category: 'smartphone',
    ipRating: 'IPX8 (Submersible foldable water protection up to 1.5m)',
    compat: ['Motorola Razr 50 Ultra', 'Motorola Razr 50', 'Motorola Razr 40 Ultra'],
  },
  {
    slug: 'fix-moto-g84-speaker',
    name: 'Motorola Moto G84',
    shortName: 'Moto G84',
    brand: 'Motorola',
    category: 'smartphone',
    ipRating: 'Water-repellent design (protects against spills, splashes, light rain)',
    grilleSpecs: 'Stereo speakers with Dolby Atmos (bottom speaker port and upper earpiece)',
    compat: ['Moto G84 5G'],
    customTips: [
      'Check the 3.5 mm audio jack on the top edge: if water got into it and the phone behaves as if headphones are connected, tap the phone gently against your palm with the top edge down and let the jack dry.',
    ],
    customFaqs: [
      {
        q: 'What should I do if water gets into the Moto G84 3.5mm headphone jack?',
        a: 'Moisture in the 3.5mm headphone jack can short the detection circuit, causing the phone to think headphones are plugged in and muting the loudspeakers. Turn the phone upside down, tap it gently against your hand to shake out loose droplets, and allow it to air-dry. Do not insert cotton swabs or metal pins into the jack.',
      },
      {
        q: 'How does 165 Hz sound clear muffled audio on the Moto G84?',
        a: 'When water enters the Moto G84 speaker openings, moisture can collect across the mesh, muffling sound. Playing the low 165 Hz tone with the grille facing down can help shake some of those droplets loose. If the sound stays muffled after the phone is fully dry, the speaker may need a repair.',
      },
    ],
  },
];

// -------------------------------------------------------------
// Core Hub Pages (Preserved for backwards compatibility & cluster indexing)
// -------------------------------------------------------------
const coreHubs: Record<string, DeviceData> = {
  'fix-iphone-speaker': {
    slug: 'fix-iphone-speaker',
    name: 'Apple iPhone (All Models)',
    shortName: 'iPhone',
    brand: 'Apple',
    category: 'hub',
    metaTitle: 'Fix iPhone Speaker: Water Eject Sound & Muffled Audio Fix',
    metaDescription:
      'Play a 165 Hz water eject tone through iPhone 17, 16, 15, 14, 13 & 12 speakers. With the speaker facing down, it can help shake loose droplets that muffle the sound.',
    eyebrow: 'Apple iPhone Water Eject & Diagnostics',
    heroHeading: 'Fix iPhone Speaker & Eject Trapped Water',
    heroSubtitle: ENGLISH_INTROS['fix-iphone-speaker'],
    badge: '165 Hz iPhone Water Eject',
    ipRating: 'IP68 / IP67 (Varies by model; 6m on iPhone 12 and later per IEC 60529)',
    grilleSpecs: 'Bottom-firing speaker grille and top earpiece receiver micro-mesh',
    acousticFreq: '165 Hz tone (Water Eject) + 2.4–14.5 kHz sweep (Dust Cleaner)',
    recommendedDuration: '60–120 seconds (1–2 cycles)',
    compatibilityList: [
      'iPhone 16 Pro Max',
      'iPhone 15',
      'iPhone 14',
      'iPhone 13',
      'iPhone 12',
      'iPhone 11',
    ],
    overview: [
      'Modern iPhones feature water resistance, but water can collect inside the bottom speaker grilles and top earpiece receiver mesh. This creates a muffled or quiet audio output until the grilles dry.',
      'Unlike the Apple Watch, iOS does not provide a native built-in water eject button in the Control Center. Fix The Speaker plays a low 165 Hz tone in Safari or Chrome; with the bottom grille facing down, the speaker\'s movement can help shake loose droplets.',
    ],
    steps: [
      {
        name: 'Disconnect Accessories & Cables',
        text: 'Unplug any Lightning or USB-C charging cables and disconnect Bluetooth headphones or AirPods so audio plays through the iPhone built-in speakers.',
      },
      {
        name: 'Set Master Volume to 100%',
        text: 'Turn your iPhone media volume to maximum using the side volume buttons.',
      },
      {
        name: 'Orient iPhone Vertically Facing Down',
        text: 'Hold your iPhone upright with the bottom speaker and charging port facing downward over a clean, dry microfiber cloth or paper towel.',
      },
      {
        name: 'Start the 165 Hz Water Eject Cycle',
        text: 'Tap the Start Ejection button and let the 165 Hz low tone run for the full 60-second cycle. Gently tap the device downward against your palm as water droplets emerge.',
      },
      {
        name: 'Wipe Exterior & Test Stereo Balance',
        text: 'Wipe away any water with a lint-free cloth, then switch to the Speaker Test mode to hear the left and right channels.',
      },
    ],
    technicalTips: [
      'Never insert cotton swabs, toothpicks, or metal pins into the iPhone speaker holes; Apple advises against pushing foreign objects into the connector, and a sharp point can tear the speaker mesh.',
      'Do not dry the iPhone with compressed air or a hair dryer; Apple advises against compressed air and external heat sources.',
      'If your iPhone displays a "Liquid Detected in Lightning/USB-C Connector" alert, allow the port to air dry completely before connecting any charging cable.',
    ],
    faqs: [
      {
        q: 'Does iPhone have a built-in water eject feature like Apple Watch?',
        a: 'No. While Apple Watch has a built-in Water Lock ejection sound in watchOS, iOS does not include a native button in Control Center. Fix The Speaker provides a similar 165 Hz acoustic pulse directly in your browser without requiring Siri Shortcuts or app store downloads.',
      },
      {
        q: 'Is it OK to play this tone at full volume on an iPhone?',
        a: 'It is an ordinary audio tone played at the volume you set, like music. Keep the phone away from your ears, stop if you hear rattling or distortion, and do not run it on a speaker that was already damaged.',
      },
      {
        q: 'Why does my iPhone earpiece speaker sound quiet after getting wet?',
        a: 'The top earpiece speaker has a fine protective mesh where water droplets can collect. Run the 165 Hz tone while tilting the top edge of your iPhone downward to help clear the earpiece grille.',
      },
      {
        q: 'How many cycles should I run on an iPhone?',
        a: 'Start with one 60-second cycle. If the sound is still muffled, wipe the grille and run another, then let the iPhone dry. If it stays muffled once fully dry, the problem may not be water.',
      },
    ],
    relatedSlugs: ['fix-iphone-17-pro-max-speaker'],
  },

  'eject-water-samsung-galaxy': {
    slug: 'eject-water-samsung-galaxy',
    name: 'Samsung Galaxy (All Models)',
    shortName: 'Samsung Galaxy',
    brand: 'Samsung',
    category: 'hub',
    metaTitle: 'Water Eject Samsung: Free Instant Tool, All Galaxy Phones',
    metaDescription:
      'Free water eject sound for Samsung Galaxy phones: S, Z Fold, Z Flip, A series. Starts in your browser, no app. Can help clear water that muffles the speaker.',
    eyebrow: 'Samsung Galaxy Acoustic Water Eject',
    heroHeading: 'Eject Water from Samsung Galaxy Speakers',
    heroSubtitle: ENGLISH_INTROS['eject-water-samsung-galaxy'],
    badge: 'Samsung Galaxy Water Eject',
    ipRating: 'IP68 / IP67 (Varies by model; see model guide)',
    grilleSpecs: 'Bottom speaker port and upper earpiece receiver slit',
    acousticFreq: '165 Hz tone (Water Eject) + 2.4–14.5 kHz sweep (Dust Cleaner)',
    recommendedDuration: '60–120 seconds',
    compatibilityList: [
      'Galaxy S25',
      'Galaxy S24 Ultra',
      'Galaxy S22 Ultra',
      'Galaxy Z Fold 6',
    ],
    overview: [
      'Samsung Galaxy devices feature stereo speaker systems. When exposed to water during workouts, rain, or splashes, moisture can collect across the bottom speaker port and upper earpiece slit, muffling sound output.',
      'Fix The Speaker plays a low 165 Hz tone that can help shake loose droplets from the bottom speaker port and earpiece when they face down.',
    ],
    steps: [
      {
        name: 'Disconnect Charger & Galaxy Buds',
        text: 'Remove the USB-C cable and disconnect Galaxy Buds or Bluetooth audio devices so the sound outputs through the built-in stereo speakers.',
      },
      {
        name: 'Max Out Media Volume',
        text: 'Use the volume rocker to raise Media Volume to 100%.',
      },
      {
        name: 'Position the Phone Facing Downward',
        text: 'Hold your Galaxy phone vertically with the bottom USB-C and speaker grille pointed toward a dry cloth or paper towel.',
      },
      {
        name: 'Trigger the 165 Hz Water Ejection Sound',
        text: 'Tap Start Ejection. Allow the full 60-second tone to play while giving the phone gentle downward taps against your palm.',
      },
      {
        name: 'Dry Exterior and Test Both Channels',
        text: 'Wipe all moisture off the phone frame, then run the Speaker Test mode to confirm clear stereo separation from both the top and bottom drivers.',
      },
    ],
    technicalTips: [
      'If One UI displays a "Moisture detected in your charger/USB port" notification, do not charge the phone via cable until the icon disappears; use wireless charging if urgent.',
      'Galaxy Z Fold and Z Flip foldables have unique hinge clearances; avoid running high pressure water along the hinge line.',
      'Do not put rubbing alcohol or any other liquid into the speaker grille.',
    ],
    faqs: [
      {
        q: 'Why does my Samsung Galaxy sound quiet and distorted after water exposure?',
        a: 'Water droplets can collect across the protective mesh behind the bottom speaker slot and the top earpiece slit, muffling audio until the moisture is cleared.',
      },
      {
        q: 'Does this work on both Galaxy S Ultra and Galaxy A series phones?',
        a: 'It runs on any Galaxy phone with a current browser such as Samsung Internet, Chrome or Firefox. Results depend on how much water is trapped and where, so some phones need a second cycle and time to air dry.',
      },
      {
        q: 'What should I do if Samsung displays a moisture alert?',
        a: 'The warning means Samsung has detected water in the USB-C port and stopped cable charging, which Samsung describes as protection against damage and corrosion. Run the water eject tone with the phone facing downward if the speaker is muffled, wipe the port with a dry cloth, and let it rest in a well-ventilated room.',
      },
      {
        q: 'Can I use this on Galaxy Z Fold or Z Flip?',
        a: 'Yes, unfold the device fully and run the 165 Hz tone while orienting the primary speaker edge downward.',
      },
    ],
    relatedSlugs: ['eject-water-samsung-galaxy-s25', 'eject-water-samsung-galaxy-s24-ultra', 'eject-water-samsung-galaxy-s22-ultra', 'fix-samsung-galaxy-z-fold-6-speaker'],
  },

  'clean-airpods-speaker': {
    slug: 'clean-airpods-speaker',
    name: 'Apple AirPods & AirPods Pro (All Generations)',
    shortName: 'AirPods',
    brand: 'Apple',
    category: 'hub',
    metaTitle: 'Clean AirPods Speaker Mesh: Water Eject & Earwax Sound Cleaner',
    metaDescription:
      'Water, sweat and earwax on AirPods Pro and AirPods 2, 3 & 4: play a 165 Hz tone or a high-frequency sweep with the AirPods out of your ears, then dry and brush the mesh.',
    eyebrow: 'AirPods Speaker Cleaning & Water Eject',
    heroHeading: 'Clean AirPods Speaker Mesh & Eject Water',
    heroSubtitle: ENGLISH_INTROS['clean-airpods-speaker'],
    badge: 'AirPods Mesh Cleaner & Water Eject',
    ipRating: 'IP54 / IPX4 (Varies by model; AirPods 1/2 and Max not water resistant)',
    grilleSpecs: 'Acoustic speaker mesh and side air vents on each earbud',
    acousticFreq: '165 Hz tone (Water Eject) + 2.4–14.5 kHz sweep (Dust Cleaner)',
    recommendedDuration: '60 seconds per mode',
    compatibilityList: [
      'AirPods Pro 2',
      'AirPods 4',
      'AirPods 3',
      'AirPods Pro',
    ],
    overview: [
      'AirPods and AirPods Pro frequently suffer from muffled volume, quiet output on one side, or weak bass response due to sweat, water droplets, or earwax build-up blocking the fine acoustic mesh grilles.',
      'With your AirPods out of your ears and audio routed through them, Fix The Speaker can play a 165 Hz low tone that may help shake loose water in the mesh, and a high-frequency sweep that may loosen a little light debris. Sticky earwax needs a soft, dry brush.',
    ],
    steps: [
      {
        name: 'CRITICAL: Remove AirPods from Your Ears',
        text: 'Always take both AirPods out of your ears before starting. High-volume frequency sweeps can cause hearing discomfort if worn in the ear canal.',
      },
      {
        name: 'Remove Silicone Ear Tips (AirPods Pro)',
        text: 'Pull off the silicone ear tips to expose the primary black acoustic speaker mesh directly.',
      },
      {
        name: 'Point the Speaker Mesh Downward on a Tissue',
        text: 'Place both AirPods with their main acoustic openings facing down on a clean dry tissue or microfiber cloth.',
      },
      {
        name: 'Set Volume to Maximum & Run Water Eject',
        text: 'Ensure audio is playing through the connected AirPods, turn volume to 100%, and run the 60-second Water Eject mode.',
      },
      {
        name: 'Run Dust Cleaner & Gently Brush Mesh',
        text: 'Gently brush the mesh with a clean, dry, soft-bristled toothbrush. Dust Cleaner mode is an optional extra first, but sound will not remove sticky earwax.',
      },
    ],
    technicalTips: [
      'NEVER submerge AirPods in water or rinse them under running taps; only the outer chassis of certain models is water-resistant, not waterproof.',
      'Do not use sharp metal objects (like needles or safety pins) to scrape the mesh, as this will puncture the delicate transducer driver inside.',
      'Ensure the AirPods charging case is completely dry before placing cleaned AirPods back inside.',
    ],
    faqs: [
      {
        q: 'Why is one of my AirPods significantly quieter than the other?',
        a: 'Earwax or dirt on the mesh of the quieter AirPod is a common cause. Gently brushing the mesh with a dry, soft brush often helps. If one side stays quiet, Apple Support can check it.',
      },
      {
        q: 'Is it safe to play high volume tones through AirPods?',
        a: 'Only with the AirPods out of your ears. Never play the tones while wearing them. Rest them on a flat surface with the speaker mesh facing down, and stop if you hear distortion.',
      },
      {
        q: 'What should I do if my AirPods fell in water or the washing machine?',
        a: 'Dry the outside with a soft, lint-free cloth, remove the silicone tips, and lay them with the speaker mesh facing down on a towel. You can run the 165 Hz Water Eject tone with them out of your ears. Apple says to let AirPods dry for at least two hours before you put them in the case or use them.',
      },
      {
        q: 'Can this remove earwax from AirPods mesh?',
        a: 'Only a little, if at all. The Dust Cleaner tone may loosen a little light debris, but dried wax mainly comes off with a dry, soft brush. Never use liquids or sharp objects on the mesh.',
      },
    ],
    relatedSlugs: ['fix-iphone-speaker', 'fix-iphone-16-pro-max-speaker', 'fix-apple-watch-speaker'],
  },

  'fix-apple-watch-speaker': {
    slug: 'fix-apple-watch-speaker',
    name: 'Apple Watch (All Series, SE & Ultra)',
    shortName: 'Apple Watch',
    brand: 'Apple',
    category: 'hub',
    metaTitle: 'Fix Apple Watch Speaker: Clear Water with Water Lock',
    metaDescription:
      'How to clear water from an Apple Watch speaker with the built-in Water Lock, what to do when it still sounds muffled, and how to clear your iPhone speaker too.',
    eyebrow: 'Apple Watch Water Lock Guide',
    heroHeading: 'Fix Apple Watch Speaker & Clear Trapped Water',
    heroSubtitle: ENGLISH_INTROS['fix-apple-watch-speaker'],
    badge: 'Apple Watch Water Lock',
    ipRating: 'WR50 (50m water resistance) / Ultra: WR100 (100m, EN13319)',
    grilleSpecs: 'Side speaker slots + microphone ports',
    acousticFreq: 'Use the watch’s built-in Water Lock; this site’s tone plays on the device you open it on',
    recommendedDuration: 'One Water Lock cycle; repeat if still muffled',
    compatibilityList: [
      'Apple Watch Ultra 2 & Ultra (49mm)',
      'Apple Watch Series 10, Series 9, Series 8',
      'Apple Watch Series 7, Series 6, Series 5, Series 4',
      'Apple Watch SE (1st & 2nd Generation)',
    ],
    overview: [
      'Apple Watch is built for swimming, but after you leave the water, droplets can sit in the side speaker slots and make alarms, calls and Siri sound faint or muffled.',
      'A web page cannot play sound through the Apple Watch speaker, so the tone on this page will not clear the watch itself. The watch has its own tool for that: Water Lock, which plays a sound from the watch speaker to clear water from it. Use Water Lock for the watch, and use the tool above if the iPhone you were carrying also got wet.',
    ],
    steps: [
      {
        name: 'Turn On Water Lock Before Water Activities',
        text: 'Open Control Center on the watch and tap the water drop icon. Water Lock stops accidental taps while the screen is wet.',
      },
      {
        name: 'Turn Off Water Lock to Eject Water',
        text: 'When you are out of the water, turn off Water Lock as your watch model prompts you (turning or pressing the Digital Crown). The watch plays a sound through its speaker to clear water from it.',
      },
      {
        name: 'Hold the Speaker Side Down',
        text: 'Keep the speaker slots on the left side of the case facing down over a dry towel while the sound plays, so droplets fall away.',
      },
      {
        name: 'Repeat If Sound Is Still Muffled',
        text: 'If alarms or calls still sound quiet, turn Water Lock on and off again, then let the watch air dry at room temperature.',
      },
      {
        name: 'Clear Your iPhone Speaker Too',
        text: 'If your iPhone also got wet, open this page on the iPhone and run the Water Eject tool above with the bottom speaker facing down.',
      },
    ],
    technicalTips: [
      'After salt water or chlorinated pool water, rinse the watch under fresh running tap water and dry it with a lint-free cloth, as Apple recommends.',
      'Never insert paperclips or pins into the microphone hole or speaker slot; a sharp point can tear the mesh.',
      'Do not use heat, such as a hair dryer, to dry the watch.',
    ],
    faqs: [
      {
        q: 'Can this website play the water eject sound through my Apple Watch?',
        a: 'No. Web pages cannot route sound to the Apple Watch speaker, and the watch is not a Bluetooth speaker for your phone. To clear water from the watch, use its built-in Water Lock, which plays the ejection sound from the watch itself.',
      },
      {
        q: 'Why does my Apple Watch sound muffled after swimming?',
        a: 'Water can stay in the speaker slots and on the internal mesh, which dampens the sound. Running Water Lock again and letting the watch air dry usually brings the volume back. If it stays muffled for more than a day, contact Apple Support.',
      },
      {
        q: 'Can I use Water Lock after swimming in the ocean?',
        a: 'Yes. Rinse the watch under fresh tap water first to remove salt, dry it with a lint-free cloth, then use Water Lock to clear the rinse water from the speaker.',
      },
      {
        q: 'What does the tool on this page do, then?',
        a: 'It plays a low tone through the speaker of the phone, tablet or computer you open it on. That helps when the iPhone or Android phone you were carrying also got wet.',
      },
    ],
    relatedSlugs: ['fix-iphone-speaker', 'clean-airpods-speaker'],
  },

  'fix-android-speaker': {
    slug: 'fix-android-speaker',
    name: 'Universal Android Phones',
    shortName: 'Android',
    brand: 'Universal',
    category: 'hub',
    metaTitle: 'Fix Android Speaker: Free Instant Water Eject Sound, No App',
    metaDescription:
      'Free water eject sound for Android phones: Pixel, Samsung, Xiaomi, OnePlus, Motorola. Runs in your browser, no app. Can help clear water that muffles the speaker.',
    eyebrow: 'Universal Android Speaker Cleaner & Water Eject',
    heroHeading: 'Fix Android Phone Speaker & Eject Water',
    heroSubtitle: ENGLISH_INTROS['fix-android-speaker'],
    badge: 'Universal Android Water Eject',
    ipRating: 'Varies by model (see manufacturer specifications)',
    grilleSpecs: 'Bottom-firing speaker port and top earpiece receiver (stereo on most models)',
    acousticFreq: '165 Hz tone (Water Eject) + 2.4–14.5 kHz sweep (Dust Cleaner)',
    recommendedDuration: '60–120 seconds',
    compatibilityList: [
      'Galaxy S25',
      'Pixel 8 Pro',
      'Pixel 7',
      'Redmi Note 13',
      'Motorola Edge 50 Ultra',
      'Moto G84 5G',
      'Realme 12 Pro+',
    ],
    overview: [
      'When water enters smartphone speaker ports, it can cause muffled, low, or crackly sound.',
      'Fix The Speaker plays a low 165 Hz tone in your Android browser that can help shake loose droplets from the speaker openings.',
    ],
    steps: [
      {
        name: 'Unplug USB-C Cable & Disconnect Headphones',
        text: 'Disconnect any wired or Bluetooth audio devices so playback routes through the Android phone built-in speaker system.',
      },
      {
        name: 'Increase Media Volume to 100%',
        text: 'Press the Volume Up button and ensure Media Volume (not Call or Notification volume) is set to maximum.',
      },
      {
        name: 'Hold Android Device Speaker-Down',
        text: 'Hold the phone vertically with the bottom speaker grille pointing downward over a clean towel or tissue.',
      },
      {
        name: 'Play the 165 Hz Water Eject Frequency',
        text: 'Tap Start Ejection to begin the 60-second acoustic pulse. Gently tap the phone frame against your palm to help droplets escape.',
      },
      {
        name: 'Run Dust Cleaner & Perform Stereo Test',
        text: 'Switch to Dust Cleaner mode to loosen any dried residue, then run the Speaker Test to verify balanced left and right channel output.',
      },
    ],
    technicalTips: [
      'If your Android device displays a "Liquid or debris in USB port" system notification, do not charge via cable until the port is completely dry.',
      'Do not dry the phone with a hair dryer or heat gun; let it dry at room temperature.',
      'Never poke needles, SIM ejector tools, or toothpicks into the speaker holes; a sharp point can tear the mesh.',
    ],
    faqs: [
      {
        q: 'Does this water eject sound work on all Android phone brands?',
        a: 'The tool runs in any current mobile browser (Chrome, Samsung Internet, Firefox, Brave, Opera), so it plays on Pixel, Xiaomi, OnePlus, Motorola, Sony, Oppo, Vivo, Realme and other Android phones. How well it clears water depends on the phone and how much water got in.',
      },
      {
        q: 'Why does my Android speaker sound crackly after getting wet?',
        a: 'Water sitting in the speaker grille is a common cause and usually fades as the phone dries. Playing the 165 Hz tone with the speaker facing down may help shake loose droplets; if crackling continues after the phone has dried, the speaker may be damaged.',
      },
      {
        q: 'How long should I play the sound to eject water from an Android phone?',
        a: 'Run one 60-second cycle. If sound is still slightly muffled, wipe the grille with a microfiber cloth and run a second cycle.',
      },
      {
        q: 'Can this fix a blown or torn speaker on Android?',
        a: 'No. The tool only plays sounds through the speaker. If the speaker itself is damaged, for example after a drop, it needs a repair technician.',
      },
    ],
    relatedSlugs: ['fix-pixel-8-pro-speaker', 'eject-water-samsung-galaxy', 'fix-motorola-edge-50-ultra-speaker', 'fix-redmi-13c-speaker'],
  },
};

// -------------------------------------------------------------
// Build the Master Dictionary
// -------------------------------------------------------------
const allBuiltDevices: Record<string, DeviceData> = { ...coreHubs };

for (const raw of rawCatalog) {
  allBuiltDevices[raw.slug] = buildDeviceData(raw);
}

// Automatically link related devices if none were explicitly set
for (const slug of Object.keys(allBuiltDevices)) {
  const item = allBuiltDevices[slug];
  if (!item.relatedSlugs || item.relatedSlugs.length === 0) {
    // Pick other devices from the same brand or category
    const brandPeers = Object.values(allBuiltDevices)
      .filter((d) => d.slug !== slug && (d.brand === item.brand || d.category === item.category))
      .slice(0, 4)
      .map((d) => d.slug);

    item.relatedSlugs = brandPeers.length > 0 ? brandPeers : ['fix-iphone-speaker', 'eject-water-samsung-galaxy', 'clean-airpods-speaker', 'fix-android-speaker'];
  }
}

export const devices: Record<string, DeviceData> = allBuiltDevices;
export const deviceList: DeviceData[] = Object.values(devices);
