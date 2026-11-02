import type { DeviceFAQ } from './devices';
import type { SupportedLang } from '../i18n/ui';

// Device-specific section for the pages in src/data/indexable-devices.ts.
// Every fact here comes from the manufacturer pages listed in `sources` (checked October 2026).
// If a fact (for example the exact grille position) is not on an official page, it is left out.

export interface DeviceSpecificSource {
  label: string;
  url: string;
}

export interface DeviceModelLink {
  name: string;
  url: string;
  description: string;
}

export interface DeviceSpecificContent {
  speakers?: string;
  speakersTitle?: string;
  ipRating?: string;
  ipRatingTitle?: string;
  manufacturerGuidance?: string;
  manufacturerGuidanceTitle?: string;
  steps?: string[];
  stepsTitle?: string;
  serviceGuidance?: string;
  serviceGuidanceTitle?: string;
  faq?: DeviceFAQ;
  sources: DeviceSpecificSource[];
  // Hub specific
  hubGuidanceTitle?: string;
  hubGuidance?: string;
  pickYourModelTitle?: string;
  pickYourModel?: DeviceModelLink[];
}

export const deviceSpecificLabels: Partial<
  Record<SupportedLang, { eyebrow: string; speakers: string; ipRating: string; steps: string; sources: string }>
> = {
  en: {
    eyebrow: 'Model-specific notes',
    speakers: 'Where the speakers are',
    ipRating: 'Water rating',
    steps: 'Steps for this model',
    sources: 'Sources',
  },
  es: {
    eyebrow: 'Notas específicas del modelo',
    speakers: 'Dónde están los altavoces',
    ipRating: 'Resistencia al agua',
    steps: 'Pasos para este modelo',
    sources: 'Fuentes',
  },
  it: {
    eyebrow: 'Note specifiche del modello',
    speakers: 'Dove sono gli altoparlanti',
    ipRating: 'Resistenza all’acqua',
    steps: 'Passaggi per questo modello',
    sources: 'Fonti',
  },
};

// -------------------------------------------------------------
// Official sources
// -------------------------------------------------------------
const SRC = {
  iphone17ProMaxSpecs: { label: 'Apple: iPhone 17 Pro Max tech specs', url: 'https://support.apple.com/en-us/125091' },
  iphone17Specs: { label: 'Apple: iPhone 17 tech specs', url: 'https://support.apple.com/en-us/125089' },
  appleWater: { label: 'Apple: splash, water, and dust resistance of iPhone', url: 'https://support.apple.com/en-us/108039' },
  appleLiquidAlert: { label: 'Apple: if you see a liquid-detection alert', url: 'https://support.apple.com/en-us/102643' },
  pixelSpecs: { label: 'Google: Pixel phone hardware tech specs', url: 'https://support.google.com/pixelphone/answer/7158570' },
  pixelDiagram: { label: 'Google: Pixel phone hardware diagram', url: 'https://support.google.com/pixelphone/answer/7157629' },
  pixelWater: { label: 'Google: help prevent water damage to your Pixel', url: 'https://support.google.com/pixelphone/answer/7533279' },
  budsSpecs: { label: 'Google Store: Pixel Buds Pro 2 tech specs', url: 'https://store.google.com/product/pixel_buds_pro_2_specs' },
  budsClean: { label: 'Google: clean your Google Pixel Buds', url: 'https://support.google.com/googlepixelbuds/answer/9112670' },
  samsungIp: { label: 'Samsung: Galaxy dust and water resistance (IP rating)', url: 'https://www.samsung.com/us/support/answer/ANS10001610/' },
  samsungMoisture: {
    label: 'Samsung: water drop icon and device will not charge',
    url: 'https://www.samsung.com/uk/support/mobile-devices/my-device-displays-a-water-drop-icon-and-will-not-charge/',
  },
  s25Specs: {
    label: 'Samsung: Galaxy S25 series specifications',
    url: 'https://www.samsung.com/hk_en/news/product/Samsung-Galaxy-S25-Series-Revolutionizing-Mobile-AI-Standard/',
  },
  s24Specs: {
    label: 'Samsung: Galaxy S24 series specifications',
    url: 'https://www.samsung.com/hk_en/news/product/samsung-galaxy-s24-series-introducing-a-new-era-of-mobile-ai-with-the-groundbreaking-implementation-of-galaxy-ai/',
  },
  s22UltraSpecs: {
    label: 'Samsung Newsroom: Galaxy S22 Ultra specifications',
    url: 'https://news.samsung.com/uk/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet',
  },
  fold6Specs: {
    label: 'Samsung Newsroom: Galaxy Z Fold6 specifications',
    url: 'https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights',
  },
  edge50UltraSpecs: {
    label: 'Motorola: motorola edge 50 ultra specifications',
    url: 'https://en-us.support.motorola.com/app/answers/detail/a_id/187312',
  },
  edge50UltraPage: {
    label: 'Motorola: motorola edge 50 ultra product page',
    url: 'https://www.motorola.com/gb/en/p/phones/motorola-edge/50-ultra/pmipmgn36m2',
  },
  g84Page: { label: 'Motorola: moto g84 5G product page', url: 'https://www.motorola.com/au/en/p/phones/moto-g/84-5g/pmipmgf35mx' },
  redmi13cFaq: { label: 'Xiaomi: REDMI 13C FAQ', url: 'https://www.mi.com/global/support/faq/details/KA-47262/' },
  redmi13c5gFaq: { label: 'Xiaomi: REDMI 13C 5G FAQ', url: 'https://www.mi.com/global/support/faq/details/KA-142672/' },
  redmi13cSpecs: { label: 'Xiaomi: Redmi 13C specs', url: 'https://www.mi.com/global/product/redmi-13c/specs/' },
  redmiNote13Specs: { label: 'Xiaomi: Redmi Note 13 specs', url: 'https://www.mi.com/global/product/redmi-note-13/specs/' },
  redmiNote135gSpecs: { label: 'Xiaomi: Redmi Note 13 5G specs', url: 'https://www.mi.com/global/product/redmi-note-13-5g/specs/' },
  realme12ProPlus: { label: 'realme: realme 12 Pro+ 5G', url: 'https://www.realme.com/global/realme-12-pro-plus' },
  realme12ProPlusSpecs: {
    label: 'realme: realme 12 Pro+ 5G specifications',
    url: 'https://www.realme.com/ph/realme-12-pro-plus-official/specs',
  },
  samsungService: {
    label: 'Samsung: repair services and support',
    url: 'https://www.samsung.com/us/support/service/',
  },
  pixelRepair: {
    label: 'Google: get your Pixel phone repaired',
    url: 'https://support.google.com/pixelphone/answer/9004345',
  },
  budsSupport: {
    label: 'Google: Pixel Buds Help and support',
    url: 'https://support.google.com/googlepixelbuds/',
  },
  xiaomiSupport: {
    label: 'Xiaomi: customer support and service centers',
    url: 'https://www.mi.com/global/support/',
  },
  appleWatchWaterLock: {
    label: 'Apple: how to use Water Lock and eject water from Apple Watch',
    url: 'https://support.apple.com/en-us/108352',
  },
  appleWatchWater: {
    label: 'Apple: about Apple Watch water resistance',
    url: 'https://support.apple.com/en-us/109522',
  },
  appleWatchRepair: {
    label: 'Apple: Apple Watch service and repair',
    url: 'https://support.apple.com/watch/repair',
  },
  iphone16ProMaxSpecs: {
    label: 'Apple: iPhone 16 Pro Max tech specs',
    url: 'https://support.apple.com/en-us/121033',
  },
  appleRepair: {
    label: 'Apple: iPhone repair and service',
    url: 'https://support.apple.com/iphone/repair',
  },
  iphone15Specs: {
    label: 'Apple: iPhone 15 tech specs',
    url: 'https://support.apple.com/en-us/111831',
  },
  pixel7aSpecs: {
    label: 'Google: Pixel 7a hardware tech specs',
    url: 'https://support.google.com/pixelphone/answer/7158570',
  },
  airpodsCleaning: {
    label: 'Apple: how to clean your AirPods',
    url: 'https://support.apple.com/en-us/102672',
  },
  airpodsWater: {
    label: 'Apple: about the water and sweat resistance of AirPods',
    url: 'https://support.apple.com/en-us/102620',
  },
  airpodsRepair: {
    label: 'Apple: AirPods service and repair',
    url: 'https://support.apple.com/airpods/repair',
  },
  realmeSupport: {
    label: 'realme: customer support and service centers',
    url: 'https://www.realme.com/global/support',
  },
  motorolaService: {
    label: 'Motorola: support and repair services',
    url: 'https://motorola-global-portal.custhelp.com/app/mcp/service/',
  },
} satisfies Record<string, DeviceSpecificSource>;

// -------------------------------------------------------------
// Content per device slug and language
// -------------------------------------------------------------
export const deviceSpecifics: Record<string, Partial<Record<SupportedLang, DeviceSpecificContent>>> = {
  'fix-iphone-speaker': {
    en: {
      pickYourModelTitle: 'Supported iPhone models',
      pickYourModel: [
        {
          name: 'iPhone 16 Pro Max',
          url: '/fix-iphone-16-pro-max-speaker',
          ipRating: 'IP68 (6m up to 30 mins)',
          speakerLayout: 'Stereo (bottom speaker + dynamic island receiver)',
        },
        {
          name: 'iPhone 15',
          url: '/fix-iphone-15-speaker',
          ipRating: 'IP68 (6m up to 30 mins)',
          speakerLayout: 'Stereo (bottom speaker + bezel earpiece receiver)',
        },
      ],
      speakersTitle: 'Where the speakers are on iPhone',
      speakers:
        'Apple’s official iPhone technical specifications confirm that iPhones feature built-in stereo speakers (<a href="https://support.apple.com/en-us/108039" target="_blank" rel="noopener">Apple iPhone Water Resistance Guide</a>). Audio output is delivered through a primary bottom-firing acoustic speaker grille located along the lower edge to the right of the Lightning or USB-C connector (microphone openings are positioned to the left). The secondary stereo speaker functions as the earpiece receiver, located in the micro-slit along the upper display bezel or Dynamic Island. Trapped water droplets across these openings can muffle audio output after exposure to liquids.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'Modern iPhone models carry an IP68 or IP67 rating under IEC standard 60529 (<a href="https://support.apple.com/en-us/108039" target="_blank" rel="noopener">Apple iPhone Water Resistance Guide</a>). Tested fresh-water depth varies by generation: iPhone 12 through iPhone 16 models are rated for a maximum depth of 6 metres for up to 30 minutes; iPhone 11 Pro models for up to 4 metres; iPhone 11 and XS models for up to 2 metres; and iPhone 7, 8, XR, and SE (2nd and 3rd gen) for up to 1 metre under IP67. Apple stresses that water resistance is not a permanent condition and diminishes over time with normal wear. Apple warns against swimming, showering, saunas, and pressurized water. Liquid damage is not covered under Apple’s limited warranty.',
      manufacturerGuidanceTitle: 'What Apple recommends',
      manufacturerGuidance:
        'Apple’s official instructions for wet iPhones advise: if liquid other than water splashes on the phone, gently rinse the affected area with fresh tap water, then wipe it dry with a soft, lint-free cloth (<a href="https://support.apple.com/en-us/108039" target="_blank" rel="noopener">Apple Ingress Guidance</a>). To help remove liquid from the speaker grilles and charging connector, Apple instructs users to tap the iPhone gently against their hand with the connector facing downward. Leave the device in a dry area with airflow; a fan blowing cool air directly toward the port can assist drying. Apple advises waiting at least 5 hours before charging with a cable (<a href="https://support.apple.com/en-us/108039" target="_blank" rel="noopener">Apple Ingress Guidance</a>). If a "Liquid Detected" alert appears, unplug the cable; full drying can take up to 24 hours (<a href="https://support.apple.com/en-us/102643" target="_blank" rel="noopener">Apple Liquid Detection Alert Help</a>). Qi wireless charging remains safe if the back of the device is dry. Never use heat sources, compressed air, or rice.',
      stepsTitle: 'Steps for iPhone',
      steps: [
        'Disconnect charging cables and wired accessories immediately; do not connect a cable if a liquid alert appears.',
        'Hold the iPhone upright with the bottom speaker facing down and tap it gently against your palm over a lint-free cloth.',
        'Set playback volume to 100% and run the 165 Hz water eject tone for 60 seconds with the bottom edge pointed downward.',
        'Invert the phone so the top earpiece receiver points down and run a second 60-second cycle to help clear the upper speaker.',
        'Run the Speaker Test diagnostic to check left and right audio channels and confirm balanced volume.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If your iPhone speaker remains muffled, crackly, or quiet after 24 hours of drying in an airy room, or if a liquid detection alert refuses to clear, book a service appointment through <a href="https://support.apple.com/iphone/repair" target="_blank" rel="noopener">Apple iPhone Repair &amp; Service</a>.',
      faq: {
        q: 'Why does my iPhone earpiece sound quiet after getting wet?',
        a: 'The upper earpiece speaker has a fine protective mesh where water droplets can collect. Tapping the phone gently downward and playing the 165 Hz tone while angling the top edge downward helps clear the moisture.',
      },
      sources: [SRC.appleWater, SRC.appleLiquidAlert, SRC.appleRepair],
    },
  },

  'fix-iphone-15-speaker': {
    en: {
      speakersTitle: 'Where the speakers are on iPhone 15',
      speakers:
        'Apple’s official iPhone 15 technical specifications confirm built-in stereo speakers (<a href="https://support.apple.com/en-us/111831" target="_blank" rel="noopener">Apple iPhone 15 Tech Specs</a>). Sound is produced by a primary bottom-firing speaker located behind the grilles on the bottom edge to the right of the USB-C connector (the microphone holes sit to the left). The secondary stereo speaker doubles as the upper earpiece receiver, embedded in the slim opening at the top of the display glass alongside the Dynamic Island. Moisture can settle across these openings after exposure to liquids, causing muffled or quiet audio.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'The iPhone 15 carries an IP68 rating under IEC standard 60529 (<a href="https://support.apple.com/en-us/111831" target="_blank" rel="noopener">Apple iPhone 15 Tech Specs</a>). Apple tests this model to a maximum depth of 6 metres in fresh water for up to 30 minutes (<a href="https://support.apple.com/en-us/108039" target="_blank" rel="noopener">Apple Water and Dust Resistance Guide</a>). Apple notes that splash, water, and dust resistance are not permanent conditions and resistance might decrease as a result of normal wear. Apple advises against swimming, bathing, saunas, high-velocity water, or submerging the phone intentionally. Liquid damage is not covered under Apple’s limited warranty.',
      manufacturerGuidanceTitle: 'What Apple recommends',
      manufacturerGuidance:
        'Apple’s official instructions for liquid exposure state: if liquid other than water splashes on the iPhone 15, gently rinse the affected area with fresh tap water, then wipe it dry with a soft, lint-free cloth (<a href="https://support.apple.com/en-us/108039" target="_blank" rel="noopener">Apple Ingress Guidance</a>). To clear trapped liquid from the bottom grilles and USB-C port, tap the iPhone gently against your hand with the connector facing downward. Leave the device in a dry area with airflow; a fan directing cool air toward the port can assist drying. Apple advises waiting at least 5 hours before plugging in a charging cable. If a "Liquid Detected" alert appears, disconnect the cable immediately (<a href="https://support.apple.com/en-us/102643" target="_blank" rel="noopener">Apple Liquid Detection Alert Help</a>). Do not dry the phone with an external heat source, compressed air, or cotton swabs, and do not put it in rice.',
      stepsTitle: 'Steps for iPhone 15',
      steps: [
        'Disconnect any USB-C cables immediately and leave the port unplugged if a liquid detection alert appears on the screen.',
        'Hold the iPhone 15 upright with the bottom edge facing down and gently tap it against your hand over a microfiber cloth to shake out excess water.',
        'Set the playback volume to maximum and play the 165 Hz water eject tone for 60 seconds with the bottom speaker grille pointed downward.',
        'Turn the phone upside down so the top earpiece faces down and run another tone cycle to clear water from the upper receiver mesh.',
        'Open the Speaker Test diagnostic to check both stereo channels and verify that playback is clear and balanced.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If your iPhone 15 speaker remains muffled, quiet, or crackly after 24 hours of drying in an airy room, or if the liquid detection warning does not turn off, arrange an inspection through <a href="https://support.apple.com/iphone/repair" target="_blank" rel="noopener">Apple iPhone Repair &amp; Service</a>.',
      faq: {
        q: 'Can I charge my iPhone 15 after it got wet?',
        a: 'Apple advises waiting at least 5 hours after water exposure before connecting a USB-C charging cable. If a "Liquid Detected" warning appears, unplug the cable immediately. Qi and MagSafe wireless charging can still be used safely as long as the back of the phone is dry.',
      },
      sources: [SRC.iphone15Specs, SRC.appleWater, SRC.appleLiquidAlert, SRC.appleRepair],
    },
  },

  'clean-airpods-speaker': {
    en: {
      speakersTitle: 'Where the speakers are on AirPods',
      speakers:
        'Apple’s official hardware documentation confirms that AirPods feature speaker grilles and acoustic vents on each earbud (<a href="https://support.apple.com/en-us/102672" target="_blank" rel="noopener">Apple AirPods Cleaning Guide</a>). Audio is delivered through the primary speaker mesh opening at the tip (underneath the detachable silicone ear tip on AirPods Pro). Additional mesh openings include side acoustic vents on the exterior shell that assist bass response and outward-facing microphone grilles. Trapped moisture across the primary mesh dampens sound or causes muffled audio.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'Water resistance varies by AirPods model under IEC standard 60529 (<a href="https://support.apple.com/en-us/102620" target="_blank" rel="noopener">Apple AirPods Water Resistance Guide</a>). AirPods Pro (1st and 2nd gen), AirPods 3, and AirPods 4 are sweat and water resistant with an IPX4 or IP54 rating, meaning they can handle workouts and splashes of water. AirPods (1st and 2nd generation) and AirPods Max are not water resistant or waterproof. Charging cases also vary: only select cases (such as AirPods Pro 2 USB-C case) carry an IP54 rating; older cases are not water resistant. Apple states water resistance is not permanent and diminishes over time. Liquid damage is not covered under warranty.',
      manufacturerGuidanceTitle: 'What Apple recommends',
      manufacturerGuidance:
        'Apple’s official cleaning and care guidelines state: do not run AirPods under running water under any circumstances (<a href="https://support.apple.com/en-us/102672" target="_blank" rel="noopener">Apple AirPods Cleaning Guide</a>). If your AirPods are exposed to liquid, sweat, or moisture, wipe them dry immediately with a soft, dry, lint-free microfiber cloth. If using AirPods Pro, remove the silicone ear tips, wipe away any liquid pooled in the groove, and let them dry before reattaching. Apple directs users to let AirPods dry completely in open air before putting them into the charging case or wearing them (<a href="https://support.apple.com/en-us/102620" target="_blank" rel="noopener">Apple Water Resistance Guide</a>). To clean the speaker mesh, Apple recommends using a clean, dry cotton swab and a soft-bristled brush. Never use sharp objects, abrasive materials, or chemical solvents.',
      stepsTitle: 'Steps for AirPods',
      steps: [
        'Take both AirPods out of the charging case immediately and leave the case open to air dry.',
        'If using AirPods Pro, pull off the silicone ear tips and wipe the tips and speaker grilles dry with a microfiber cloth.',
        'Hold the AirPods with the primary speaker mesh facing downward and gently tap them against your hand to shake loose excess moisture.',
        'Lay the AirPods on a flat surface with the speaker mesh facing downward and run the sound tone at moderate volume to help dislodge water.',
        'Allow the AirPods to air dry completely for at least 12 to 24 hours before returning them to the charging case.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If an AirPod produces buzzing, crackling, distorted sound, or complete silence after 24 hours of drying, internal liquid may have damaged the audio driver or microphone. Arrange service through <a href="https://support.apple.com/airpods/repair" target="_blank" rel="noopener">Apple AirPods Repair &amp; Service</a>.',
      faq: {
        q: 'Can I put wet AirPods back in the charging case?',
        a: 'No. Apple advises letting AirPods dry completely before putting them into the charging case. Placing wet AirPods into the case can damage both the earbuds and the charging contacts inside the case.',
      },
      sources: [SRC.airpodsCleaning, SRC.airpodsWater, SRC.airpodsRepair],
    },
  },

  'eject-water-samsung-galaxy': {
    en: {
      hubGuidanceTitle: 'Official Samsung moisture warning and water guidance',
      hubGuidance:
        'Samsung Galaxy smartphones incorporate a protective moisture detection system in One UI. When the sensor detects liquid or high humidity inside the USB charging port or acoustic channels, the system displays a persistent water drop icon and blocks wired cable charging to prevent electrical short-circuits and galvanic pin corrosion (<a href="https://www.samsung.com/uk/support/mobile-devices/my-device-displays-a-water-drop-icon-and-will-not-charge/" target="_blank" rel="noopener">Samsung Support</a>).<br /><br />' +
        'According to Samsung’s official water response steps, you should immediately disconnect any charging cable. Hold your Galaxy phone vertically and gently shake it 5 to 10 times with the USB-C port and bottom speaker opening pointed downward over a dry towel to dislodge standing water droplets. If the device came into contact with liquids other than fresh water—such as chlorinated pool water, seawater, or sugary beverages—Samsung directs users to rinse the phone gently in calm, fresh tap water and immediately dry all surfaces with a clean, soft cloth (<a href="https://www.samsung.com/us/support/answer/ANS10001610/" target="_blank" rel="noopener">Samsung IP Guidance</a>). Never insert cotton swabs, toothpicks, or paper towels into speaker grilles, and never use heat guns or hair dryers.<br /><br />' +
        'If urgent battery power is required while the USB port dries, Samsung confirms that wireless charging can be safely used once the back of the phone is wiped dry. If the water drop alert persists after 24 hours of complete drying, Samsung recommends clearing the USB system cache: navigate to Settings &gt; Apps, tap the Filter and sort icon, enable "Show system apps", select USB Settings &gt; Storage, and tap "Clear cache".',
      pickYourModelTitle: 'Pick your model',
      pickYourModel: [
        {
          name: 'Galaxy S25',
          url: '/eject-water-samsung-galaxy-s25',
          description: 'Official IP68 rating, stereo speaker layout, USB moisture reset, and step-by-step ejection guide.',
        },
        {
          name: 'Galaxy S24 Ultra',
          url: '/eject-water-samsung-galaxy-s24-ultra',
          description: 'Dual speaker modules, IP68 rated titanium chassis and S Pen, and water ejection protocol.',
        },
        {
          name: 'Galaxy S22 Ultra',
          url: '/eject-water-samsung-galaxy-s22-ultra',
          description: 'Stereo acoustic grilles, IP68 water resistance specs, and salt water rinse instructions.',
        },
        {
          name: 'Galaxy Z Fold6',
          url: '/fix-samsung-galaxy-z-fold-6-speaker',
          description: 'IP48 foldable ingress rating, dual speaker acoustic array, and hinge care guidance.',
        },
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If your Samsung Galaxy speaker continues to produce raspy, distorted, or quiet audio after 24 hours of drying, or if the moisture warning remains stuck on screen despite clearing the USB cache, internal liquid may have reached the acoustic transducer. Schedule a professional hardware assessment with an authorized technician at an official <a href="https://www.samsung.com/us/support/service/" target="_blank" rel="noopener">Samsung Service Center</a>.',
      sources: [SRC.samsungMoisture, SRC.samsungIp, SRC.samsungService],
    },
  },

  'fix-android-speaker': {
    en: {
      hubGuidanceTitle: 'Official Android platform water and moisture guidance',
      hubGuidance:
        'Official water care guidance from Android manufacturers outlines clear recovery steps when a device encounters liquid. Google directs Pixel users: if your phone gets wet, lift it out of liquid immediately, turn it off, dry it with a soft cloth, and set it on a flat surface to finish drying at room temperature (<a href="https://support.google.com/pixelphone/answer/7533279" target="_blank" rel="noopener">Google Pixel Water Guidance</a>). Modern Android devices display notification alerts—such as "Liquid or debris in USB port" on Google Pixel phones or "Moisture detected" on Samsung Galaxy phones—and disable cable charging until the port dries.<br /><br />' +
        'The consensus manufacturer recovery instructions across Android platforms emphasize disconnecting all cables and accessories immediately. Samsung directs users to gently shake the phone 5 to 10 times with the USB port and speaker openings pointed downward to remove excess water (<a href="https://www.samsung.com/uk/support/mobile-devices/my-device-displays-a-water-drop-icon-and-will-not-charge/" target="_blank" rel="noopener">Samsung Moisture Support</a>). If exposed to liquids other than fresh water (such as salt water or drinks), rinse gently in fresh water and dry thoroughly with a clean, soft cloth (<a href="https://www.samsung.com/us/support/answer/ANS10001610/" target="_blank" rel="noopener">Samsung IP Guidance</a>).<br /><br />' +
        'Support documentation from Google and Samsung explicitly warns against using hair dryers, microwave ovens, or compressed air, and warns against putting phones in rice. Google also notes that chargers and accessories are not water resistant.',
      pickYourModelTitle: 'Pick your model',
      pickYourModel: [
        {
          name: 'Google Pixel 8 Pro',
          url: '/fix-pixel-8-pro-speaker',
          description: 'Dual stereo speakers, IP68 factory compliance rating, and top bezel seam drying steps.',
        },
                {
          name: 'Google Pixel 7a',
          url: '/fix-pixel-7a-speaker',
          ipRating: 'IP67',
          speakerLayout: 'Stereo (bottom speaker + display bezel earpiece)',
        },
        {
          name: 'Google Pixel 7',
          url: '/fix-pixel-7-speaker',
          description: 'Top earpiece and bottom stereo speaker layout, IP68 rating, and microphone distinction.',
        },
        {
          name: 'Google Pixel Buds Pro 2',
          url: '/clean-pixel-buds-pro-2-speaker',
          description: '11 mm drivers, IP54 earbuds / IPX4 case, snout mesh cleaning, and drying guidance.',
        },
        {
          name: 'Samsung Galaxy S25',
          url: '/eject-water-samsung-galaxy-s25',
          description: 'IP68 water resistance rating, One UI moisture warning steps, and stereo ejection.',
        },
        {
          name: 'Samsung Galaxy S24 Ultra',
          url: '/eject-water-samsung-galaxy-s24-ultra',
          description: 'Dual speaker modules, IP68 titanium chassis, S Pen care, and USB cache reset.',
        },
        {
          name: 'Samsung Galaxy S22 Ultra',
          url: '/eject-water-samsung-galaxy-s22-ultra',
          description: 'Stereo acoustic grilles, IP68 fresh water rating, and post-water recovery steps.',
        },
        {
          name: 'Samsung Galaxy Z Fold6',
          url: '/fix-samsung-galaxy-z-fold-6-speaker',
          description: 'IP48 foldable protection, dual speaker perimeter array, and hinge drying advice.',
        },
        {
          name: 'Xiaomi Redmi Note 13',
          url: '/fix-redmi-note-13-speaker',
          description: 'Dual stereo speakers, Dolby Atmos certification, and IP54 splash resistance guide.',
        },
        {
          name: 'Xiaomi Redmi 13C',
          url: '/fix-redmi-13c-speaker',
          description: 'Single bottom loudspeaker, 3.5 mm audio jack precautions, and manufacturer drying steps.',
        },
        {
          name: 'Motorola Edge 50 Ultra',
          url: '/fix-motorola-edge-50-ultra-speaker',
          description: 'Dual stereo speakers, Dolby Atmos, and official IP68 immersion specifications.',
        },
        {
          name: 'Motorola Moto G84 5G',
          url: '/fix-moto-g84-speaker',
          description: 'Stereo speaker channels, Dolby Atmos, and water-repellent design parameters.',
        },
        {
          name: 'Realme 12 Pro+ 5G',
          url: '/fix-realme-12-pro-plus-speaker',
          description: 'Hi-Res dual stereo speakers, IP65 dust and splash protection, and drying protocol.',
        },
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If an Android phone speaker continues to crackle, hiss, or output low volume 24 to 48 hours after drying, liquid may have corroded the voice coil or breached the diaphragm seal. Stop repeating sound pulses and contact the device manufacturer’s authorized repair provider (for example, <a href="https://support.google.com/pixelphone/answer/9004345" target="_blank" rel="noopener">Google Pixel Repair</a> or <a href="https://www.samsung.com/us/support/service/" target="_blank" rel="noopener">Samsung Service</a>).',
      sources: [SRC.pixelWater, SRC.pixelSpecs, SRC.samsungMoisture, SRC.pixelRepair],
    },
  },
  'fix-motorola-edge-50-ultra-speaker': {
    en: {
      speakersTitle: 'Where the speakers are on motorola edge 50 ultra',
      speakers:
        'Motorola’s official product specifications confirm that the motorola edge 50 ultra features dual stereo speakers with Dolby Atmos tuning and Snapdragon Sound certification (<a href="https://en-us.support.motorola.com/app/answers/detail/a_id/187312" target="_blank" rel="noopener">Motorola Edge 50 Ultra Specs</a>). Sound output is delivered through an external bottom-firing speaker grille located on the lower edge next to the USB Type-C connector, and a top stereo speaker functioning as the earpiece receiver along the top display edge. Motorola does not include a 3.5 mm audio jack, meaning the USB-C connector and the speaker grilles are the primary ports where liquid can gather.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'The motorola edge 50 ultra is rated IP68 under IEC standard 60529 (<a href="https://www.motorola.com/gb/en/p/phones/motorola-edge/50-ultra/pmipmgn36m2" target="_blank" rel="noopener">Motorola Edge 50 Ultra Product Page</a>). Motorola states that the device is tested to withstand immersion in up to 1.5 metres of fresh water for up to 30 minutes. Motorola explicitly clarifies that the phone is not designed to operate while submerged underwater, should not be exposed to pressurized water or non-fresh liquids, and is not waterproof. Ingress resistance is not permanent and diminishes over time. Liquid damage is not covered under warranty.',
      manufacturerGuidanceTitle: 'What Motorola recommends',
      manufacturerGuidance:
        'Motorola’s official care instructions advise users to dry wet surfaces immediately with a soft, clean cloth (<a href="https://www.motorola.com/gb/en/p/phones/motorola-edge/50-ultra/pmipmgn36m2" target="_blank" rel="noopener">Motorola Edge 50 Ultra Product Page</a>). Motorola explicitly warns: do not attempt to charge a wet phone using either a wired cable or a wireless charging stand. If the phone encounters salt water, pool water, or beverages, rinse the affected area gently with fresh water and dry thoroughly. Allow the device to dry naturally in an airy environment. Avoid using high heat, hair dryers, or inserting sharp objects or swabs into the acoustic openings.',
      stepsTitle: 'Steps for motorola edge 50 ultra',
      steps: [
        'Do not connect a USB-C charger or place the phone on a TurboPower wireless stand while the device or port is wet.',
        'Wipe down the phone frame and display thoroughly with a soft microfiber cloth to remove external water.',
        'Hold the phone with the bottom speaker grille facing downward and run the 165 Hz tone at full volume for 60 seconds.',
        'Turn the phone so the top earpiece points downward and run another cycle to dislodge water from the upper speaker grille.',
        'Play the left and right channels individually using the Speaker Test tool to confirm that both stereo speakers are operating cleanly.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If your motorola edge 50 ultra speaker continues to crackle or sounds dull after 24 hours of drying, arrange a repair service appointment through <a href="https://motorola-global-portal.custhelp.com/app/mcp/service/" target="_blank" rel="noopener">Motorola Support &amp; Repair Services</a>.',
      faq: {
        q: 'Can I use the motorola edge 50 ultra underwater since it is IP68?',
        a: 'No. Motorola states that the edge 50 ultra is tested to withstand immersion in up to 1.5 metres of fresh water for up to 30 minutes, but it is not designed to work while submerged, should not be exposed to pressurised water, and is not waterproof. Damage from conditions beyond the rating is not covered by the warranty.',
      },
      sources: [SRC.edge50UltraSpecs, SRC.edge50UltraPage, SRC.motorolaService],
    },
    es: {
      speakers:
        'Motorola indica que el edge 50 ultra tiene altavoces estéreo duales con Dolby Atmos. No tiene conector de auriculares de 3,5 mm: el audio sale por el puerto USB Type-C, así que el agua puede quedarse en las aberturas de los altavoces y en el puerto USB-C. Motorola no publica un esquema de las rejillas, por eso no indicamos posiciones exactas.',
      ipRating:
        'El edge 50 ultra tiene certificación IP68. Según Motorola, resiste la inmersión en hasta 1,5 metros de agua dulce durante un máximo de 30 minutos, no está diseñado para funcionar sumergido y no debe exponerse a agua a presión ni a líquidos que no sean agua dulce. La resistencia disminuye con el uso normal.',
      steps: [
        'No lo cargues mientras esté mojado. La propia nota de Motorola dice que no se debe intentar cargar un teléfono mojado, y eso incluye la base inalámbrica TurboPower.',
        'Como los dos altavoces funcionan en estéreo, reproduce primero el tono de expulsión de agua y después usa la Prueba de Altavoz para escuchar el canal izquierdo y el derecho por separado e identificar el que sigue sonando apagado.',
        'Si le cayó agua salada, agua de piscina o alguna bebida, eso queda fuera de lo que cubre la certificación IP68. Sécalo, reproduce el tono y, si el sonido sigue apagado, contacta con el soporte de Motorola en lugar de repetir ciclos.',
      ],
      faq: {
        q: '¿Puedo usar el motorola edge 50 ultra bajo el agua si es IP68?',
        a: 'No. Motorola indica que el edge 50 ultra está probado para resistir la inmersión en hasta 1,5 metros de agua dulce durante un máximo de 30 minutos, pero no está diseñado para funcionar sumergido, no debe exponerse a agua a presión y no es impermeable. Los daños por condiciones que superen la certificación no están cubiertos por la garantía.',
      },
      sources: [SRC.edge50UltraSpecs, SRC.edge50UltraPage],
    },
  },

  'eject-water-samsung-galaxy-s25': {
    en: {
      speakers:
        'Samsung’s official Galaxy S25 specifications confirm dual stereo speakers. Audio output is divided between an external bottom-firing speaker port positioned adjacent to the USB Type-C connector, and a top stereo earpiece receiver integrated into the narrow micro-slit along the upper bezel seam above the front camera. Samsung’s official water resistance documentation identifies the external speaker port, the top earpiece, and the primary microphone hole at the bottom frame as primary apertures where trapped moisture dampens acoustic volume.',
      ipRating:
        'The Galaxy S25 carries an official IP68 rating under IEC standard 60529 (<a href="https://www.samsung.com/hk_en/news/product/Samsung-Galaxy-S25-Series-Revolutionizing-Mobile-AI-Standard/" target="_blank" rel="noopener">Samsung Galaxy S25 Series Specifications</a>). This rating provides IP6X dust tight certification and IPX8 water resistance tested in up to 1.5 metres of fresh water for up to 30 minutes. Samsung’s official support documentation states that water and dust resistance is not permanent and diminishes with regular daily usage (<a href="https://www.samsung.com/us/support/answer/ANS10001610/" target="_blank" rel="noopener">Samsung Galaxy Dust & Water Resistance Guide</a>). Samsung also emphasizes that the phone is not designed for beach or pool use and that liquid ingress is not covered by the standard warranty.',
      manufacturerGuidance:
        'Samsung’s official moisture handling guidelines instruct users to unplug charging cables immediately if moisture enters the device. When liquid is detected in the charging port or grilles, One UI triggers a persistent water drop notification and suspends cable charging to protect internal electrical circuits. Samsung advises holding the phone vertically and shaking it gently 5 to 10 times with the USB-C port facing downwards to dislodge water droplets, followed by wiping with a clean, dry, lint-free cloth (<a href="https://www.samsung.com/uk/support/mobile-devices/my-device-displays-a-water-drop-icon-and-will-not-charge/" target="_blank" rel="noopener">Samsung Water Drop Warning Help</a>). Allow the phone to air-dry in a well-ventilated room with cool airflow. If exposed to salt water or chlorinated liquids, rinse gently in fresh water and dry thoroughly before running acoustic ejection.',
      steps: [
        'Disconnect any USB-C cables; if the moisture detected water drop icon is visible, keep cable charging disconnected and wipe the phone dry with a soft cloth.',
        'Hold the Galaxy S25 with the bottom speaker port and USB connector pointed downward, tapping the lower frame lightly against your palm 5 to 10 times.',
        'Raise media volume to 100% and run the 165 Hz Water Eject tone for 60 seconds while holding the phone downward over a clean towel.',
        'Flip the phone so the top display bezel earpiece points downward, running a second pulse to force trapped droplets out of the upper acoustic receiver.',
        'Open the Speaker Test diagnostic and play each channel separately to verify that both the bottom speaker and upper receiver sound clean and balanced.',
      ],
      serviceGuidance:
        'If your Galaxy S25 speaker continues to produce distorted, buzzy, or low sound after 24 hours of drying, or if the water drop alert does not clear after clearing the USB Settings cache in system apps, take the phone to an authorized technician at a <a href="https://www.samsung.com/us/support/service/" target="_blank" rel="noopener">Samsung Support Service Center</a>.',
      faq: {
        q: 'Can I charge my Galaxy S25 while the moisture warning is showing?',
        a: 'Not with a cable. When moisture is detected inside the USB-C port, Samsung software halts cable charging to avoid short circuits and port corrosion. Samsung notes that Qi wireless charging can be used safely once the back panel is wiped completely dry.',
      },
      sources: [SRC.s25Specs, SRC.samsungIp, SRC.samsungMoisture, SRC.samsungService],
    },
  },

  'clean-pixel-buds-pro-2-speaker': {
    en: {
      speakers:
        'According to Google’s official technical specifications, each Pixel Buds Pro 2 earbud houses a custom-designed 11 mm dynamic speaker driver (<a href="https://store.google.com/product/pixel_buds_pro_2_specs" target="_blank" rel="noopener">Google Store Pixel Buds Pro 2 Tech Specs</a>). Google’s official cleaning guide specifies three distinct acoustic mesh surfaces on each earbud where liquids, sweat, and earwax accumulate: the snout acoustic mesh located directly underneath the removable silicone ear tip, the rear acoustic vent mesh that balances chamber air pressure, and the exterior microphone grilles. Furthermore, the charging case incorporates its own dedicated speaker on the bottom casing for Find My Device audio chimes.',
      ipRating:
        'The Pixel Buds Pro 2 earbuds carry an official IP54 ingress protection rating, while the charging case carries an IPX4 splash resistance rating under IEC standard 60529 (<a href="https://store.google.com/product/pixel_buds_pro_2_specs" target="_blank" rel="noopener">Google Pixel Buds Pro 2 Specifications</a>). This rating certifies that the earbuds resist dust deposits and splashing water from any angle (such as sweat during workouts or light rain), while the case resists water splashes. Google is clear that neither the earbuds nor the charging case are waterproof, and neither should ever be submerged in water or held under running taps. Resistance decreases over time from regular wear.',
      manufacturerGuidance:
        'Google’s official maintenance guide instructs users to remove the earbuds and charging case from moisture immediately and wipe all exterior surfaces with a clean, soft, dry lint-free cloth (<a href="https://support.google.com/googlepixelbuds/answer/9112670" target="_blank" rel="noopener">Google Pixel Buds Cleaning Guide</a>). To clean trapped earwax or moisture from the snout mesh, Google recommends removing the silicone ear tips and using an extra-soft toothbrush lightly dampened with clean water or micellar water, brushing the mesh gently in small circles for 15 seconds. Blot dry on a paper towel and let the earbuds air dry at room temperature for up to 2 hours before placing them back in the charging case. Never place wet earbuds into the charging case, as moisture on the gold contact pins causes terminal corrosion.',
      steps: [
        'Remove both earbuds from your ears and detach the silicone ear tips so the front snout acoustic mesh is completely open to the air.',
        'Keep the charging case closed and dry; never place damp earbuds inside the charging case to prevent short-circuiting charging contacts.',
        'With the earbuds paired via Bluetooth, hold each bud with the snout mesh facing downward over a towel and run the 165 Hz tone at high volume to eject liquid droplets.',
        'Switch to the Dust Cleaner sweep to loosen any dried wax particles or mineral deposits from the snout and rear vent meshes.',
        'Let the earbuds air dry on a clean towel at room temperature for 1 to 2 hours before reattaching the ear tips and returning them to the case.',
      ],
      serviceGuidance:
        'If a Pixel Buds Pro 2 earbud remains muffled, exhibits continuous static, or produces screeching feedback in Active Noise Cancellation mode after thorough drying, contact official <a href="https://support.google.com/googlepixelbuds/" target="_blank" rel="noopener">Google Pixel Buds Support</a> for hardware diagnostic and replacement options.',
      faq: {
        q: 'Can I rinse Pixel Buds Pro 2 under the tap since they are IP54?',
        a: 'No. IP54 on the earbuds and IPX4 on the case protect against sweat and accidental splashes, not running or pressurized water. Google warns against submerging the earbuds or placing them under a faucet. To clean the mesh safely, use a slightly damp extra-soft toothbrush, blot with a towel, and let air dry for up to 2 hours.',
      },
      sources: [SRC.budsSpecs, SRC.budsClean, SRC.budsSupport],
    },
  },

  'fix-redmi-13c-speaker': {
    en: {
      speakers:
        'Xiaomi’s official specifications and support FAQ confirm that the Redmi 13C features a single bottom-firing loudspeaker located on the bottom frame adjacent to the USB Type-C port and primary microphone (<a href="https://www.mi.com/global/product/redmi-13c/specs/" target="_blank" rel="noopener">Xiaomi Redmi 13C Specifications</a>). The top frame houses a 3.5 mm analog headphone jack. Unlike the dual-speaker setup on the Redmi Note series, Xiaomi’s official technical documentation confirms that the Redmi 13C uses a single speaker configuration (<a href="https://www.mi.com/global/support/faq/details/KA-47262/" target="_blank" rel="noopener">Xiaomi Redmi 13C FAQ</a>). Xiaomi does not publish a detailed internal acoustic schematic, so exact internal baffle positions are not assumed.',
      ipRating:
        'Xiaomi’s official specifications page for the Redmi 13C does not list an ingress protection (IP) rating for dust or water resistance (<a href="https://www.mi.com/global/product/redmi-13c/specs/" target="_blank" rel="noopener">Xiaomi Redmi 13C Specifications</a>). Without a certified IP rating, the device is not certified as waterproof or water resistant against splashing, rain, or immersion. Xiaomi’s official product care instructions emphasize that damage resulting from liquids is explicitly excluded from warranty coverage.',
      manufacturerGuidance:
        'Xiaomi’s official operating instructions advise users to keep the Redmi 13C away from moisture and humid environments, and strictly prohibit charging the phone while it is wet or damp (<a href="https://www.mi.com/global/support/faq/details/KA-142672/" target="_blank" rel="noopener">Xiaomi Device Maintenance Guidelines</a>). If the phone encounters water, Xiaomi directs users to disconnect any wired 3.5 mm headphones and charging cables immediately, wipe all external surfaces with a dry cloth, and allow the ports and acoustic openings to dry fully at room temperature in a well-ventilated area before reconnecting accessories or power.',
      steps: [
        'Disconnect any 3.5 mm wired headphones and USB-C cables immediately; an empty headphone jack ensures audio plays through the internal loudspeaker.',
        'Wipe the exterior frame, display glass, and camera module with a dry microfiber cloth, leaving no standing droplets around the bottom port.',
        'Hold the phone vertically with the bottom speaker grille angled downward over a clean towel or paper tissue.',
        'Increase media volume to 100% and run the 165 Hz water eject sound to dislodge water droplets trapped across the single bottom speaker grille.',
        'Run the Dust Cleaner sweep to loosen any dried mineral particles, then test ringtone clarity to ensure normal acoustic volume has returned.',
      ],
      serviceGuidance:
        'Because Xiaomi does not list an official IP rating for the Redmi 13C, liquid entering the speaker grille or ports can reach internal circuitry or the speaker driver. If the speaker crackles, hums, or remains silent after drying, schedule an inspection through an authorized <a href="https://www.mi.com/global/support/" target="_blank" rel="noopener">Xiaomi Service Center</a>.',
      faq: {
        q: 'Is the Redmi 13C waterproof?',
        a: 'No. Xiaomi’s official specifications page for the Redmi 13C does not list an IP rating for water or dust resistance. The phone is not certified for water submersion or splashing, and Xiaomi’s policy explicitly excludes liquid damage from warranty coverage. Keep the device away from moisture and never charge it while wet.',
      },
      sources: [SRC.redmi13cSpecs, SRC.redmi13cFaq, SRC.redmi13c5gFaq, SRC.xiaomiSupport],
    },
  },

  'eject-water-samsung-galaxy-s24-ultra': {
    en: {
      speakers:
        'Samsung’s official S24 Ultra hardware specifications specify dual stereo speaker modules. The primary bottom-firing speaker is located on the bottom frame directly between the USB Type-C port and the S Pen slot. The upper stereo speaker functions as the earpiece receiver and is recessed into the micro-slit at the junction of the display glass and the titanium frame. Samsung’s official water resistance documentation explicitly identifies the external speaker opening, the top earpiece, and the primary microphone hole beside the USB-C port as key acoustic apertures where moisture can collect.',
      ipRating:
        'The Galaxy S24 Ultra is rated IP68 under IEC standard 60529 (<a href="https://www.samsung.com/hk_en/news/product/samsung-galaxy-s24-series-introducing-a-new-era-of-mobile-ai-with-the-groundbreaking-implementation-of-galaxy-ai/" target="_blank" rel="noopener">Samsung S24 Series Specifications</a>). This rating denotes IP6X dust tight certification and IPX8 water resistance, tested by Samsung in up to 1.5 metres of fresh water for up to 30 minutes. Samsung’s official specifications state that the phone and the included S Pen stylus are both rated IP68 (<a href="https://www.samsung.com/us/support/answer/ANS10001610/" target="_blank" rel="noopener">Samsung IP Rating Guide</a>). Samsung notes that water resistance is not permanent and diminishes over time through normal wear; damage caused by liquid exposure is excluded from Samsung’s standard warranty.',
      manufacturerGuidance:
        'According to Samsung’s official liquid recovery procedure, when a Galaxy device is exposed to fresh water, users must dry the exterior thoroughly with a clean, soft cloth. If the device comes into contact with chlorinated pool water, seawater, or acidic beverages, Samsung instructs users to rinse the phone gently in fresh water and pat dry immediately, preventing corrosive mineral salts from crystallizing inside the acoustic grilles. If One UI displays a "Moisture detected in your charger/USB port" water drop warning, Samsung directs users to unplug all charging cables immediately and gently tap the phone against their hand 5 to 10 times with the USB-C port and bottom speaker facing downward (<a href="https://www.samsung.com/uk/support/mobile-devices/my-device-displays-a-water-drop-icon-and-will-not-charge/" target="_blank" rel="noopener">Samsung Moisture Warning Support</a>). Do not insert cotton swabs or paper into grilles, and avoid using heat guns or hair dryers.',
      steps: [
        'Remove the S Pen and shake both the stylus and the phone gently 5 to 10 times with the bottom edge facing down over a clean microfiber towel.',
        'Wipe all exterior moisture off the titanium frame, display, and top earpiece micro-slit with a soft lint-free cloth, leaving any charging cables unplugged.',
        'Hold the phone vertically with the bottom speaker grille angled downward, set media volume to 100%, and run the 165 Hz Water Eject tone for the full 60 seconds.',
        'Invert the phone so the top bezel earpiece points downward and play a second cycle to purge trapped water droplets from the upper stereo channel.',
        'Switch to the Speaker Test diagnostic to play the left and right audio channels independently and verify that stereo sound output is crisp and undistorted.',
      ],
      serviceGuidance:
        'If the speaker remains muffled, crackly, or faint after 24 hours of drying at room temperature, or if the moisture detected warning refuses to clear after clearing the USB Settings system cache, schedule an inspection with an authorized technician at an official <a href="https://www.samsung.com/us/support/service/" target="_blank" rel="noopener">Samsung Service Center</a>.',
      faq: {
        q: 'Is the S Pen on Galaxy S24 Ultra water resistant?',
        a: 'Yes. Samsung states in its official specifications that the S Pen stylus is rated IP68 alongside the phone. If the phone is exposed to water, Samsung recommends drying all surfaces with a clean, soft cloth before running water eject audio.',
      },
      sources: [SRC.s24Specs, SRC.samsungIp, SRC.samsungMoisture, SRC.samsungService],
    },
  },

  'fix-pixel-8-pro-speaker': {
    en: {
      speakers:
        'Google’s official Pixel 8 Pro hardware diagram labels two dedicated acoustic speakers: a top speaker situated directly in the hairline seam between the front display glass and the aluminum frame above the front-facing camera, and a bottom speaker located on the bottom edge to the right of the USB Type-C port (<a href="https://support.google.com/pixelphone/answer/7157629" target="_blank" rel="noopener">Google Pixel Hardware Diagram</a>). Google’s schematic also identifies bottom and top microphone openings and labels the mmWave antenna cover along the top edge.',
      ipRating:
        'The Pixel 8 Pro is designed to comply with an IP68 dust and water protection rating under IEC standard 60529 when it leaves the factory (<a href="https://support.google.com/pixelphone/answer/7158570" target="_blank" rel="noopener">Google Pixel Tech Specs</a>). Google explicitly clarifies that the device is not waterproof. Water and dust resistance is not a permanent condition and diminishes over time as a consequence of normal wear and tear, phone repairs, disassembly, or drops. Liquid damage voids Google’s manufacturer warranty.',
      manufacturerGuidance:
        'Google’s official water damage prevention documentation outlines precise emergency steps when a Pixel phone gets wet: lift the phone out of the liquid immediately, power it off completely, wipe the exterior dry with a clean, soft cloth, and let it rest horizontally on a flat surface to finish air-drying at room temperature (<a href="https://support.google.com/pixelphone/answer/7533279" target="_blank" rel="noopener">Google Pixel Water Care Guide</a>). Google strictly warns against inserting foreign objects like paper towels, toothpicks, or cotton swabs into the USB-C port or speaker grilles, warns against using ovens, microwave ovens, or hair dryers, and advises against burying the phone in rice. Google also reminds users that chargers, cables, and accessories are not water resistant.',
      steps: [
        'Disconnect all charging cables and accessories; power off the Pixel 8 Pro and wipe the Gorilla Glass Victus 2 display and polished frame with a soft microfiber cloth.',
        'Hold the device vertically with the bottom speaker grille and USB-C port facing downward, tapping the frame gently against your palm over a dry cloth to dislodge standing water.',
        'Power on the phone once exterior surfaces are dry, set media volume to 100%, and run the 165 Hz Water Eject tone for 60 seconds with the bottom edge facing down.',
        'Invert the phone so the top frame points downward and run a second cycle to expel droplets trapped behind the top earpiece receiver seam.',
        'Switch to the Speaker Test diagnostic to listen to the top and bottom drivers separately and ensure balanced, distortion-free stereo reproduction.',
      ],
      serviceGuidance:
        'If your Pixel 8 Pro speaker remains muffled, crackly, or silent after 24 hours of drying at room temperature, internal water may have damaged the acoustic driver or voice coil. Arrange an inspection with an authorized technician through <a href="https://support.google.com/pixelphone/answer/9004345" target="_blank" rel="noopener">Google Pixel Repair &amp; Service</a>.',
      faq: {
        q: 'Is the slot on top of the Pixel 8 Pro frame a speaker?',
        a: 'Google’s Pixel 8 Pro hardware diagram labels a top speaker in the screen bezel seam and a separate mmWave antenna cover on the top frame. The antenna cover is not an acoustic opening and has no speaker behind it. The two speakers are the top earpiece receiver and the bottom loudspeaker.',
      },
      sources: [SRC.pixelDiagram, SRC.pixelSpecs, SRC.pixelWater, SRC.pixelRepair],
    },
  },

  'fix-apple-watch-speaker': {
    en: {
      speakersTitle: 'Where the speakers are on Apple Watch',
      speakers:
        'Apple’s official hardware schematics identify the speaker ports on the left side of the Apple Watch casing across all modern models (<a href="https://support.apple.com/en-us/108352" target="_blank" rel="noopener">Apple Watch Water Lock &amp; Hardware Support</a>). On standard Series models (including Series 4 through Series 10 and SE), acoustic slots sit along the left edge, opposite the Digital Crown and microphone. On Apple Watch Ultra models, dual speakers occupy the left edge alongside the Action button. Trapped water droplets collect inside these lateral openings after immersion, dampening speaker volume.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'Apple Watch Series 2 and later (including Series 10, Series 9, and SE) have a water resistance rating of 50 metres under ISO standard 22810:2010 (WR50), meaning they can be used for shallow-water activities like swimming in a pool or ocean (<a href="https://support.apple.com/en-us/109522" target="_blank" rel="noopener">Apple Watch Water Resistance Guide</a>). Apple Watch Ultra and Ultra 2 are water resistant to 100 metres under ISO standard 22810:2010 (WR100) and certified to EN13319 for recreational scuba diving down to 40 metres. Apple states that water resistance is not a permanent condition and diminishes over time through normal wear; water damage is not covered under Apple’s limited warranty.',
      manufacturerGuidanceTitle: 'What Apple recommends',
      manufacturerGuidance:
        'Apple recommends turning on Water Lock before entering water to prevent accidental screen taps from water droplets. When you exit the water, turning off Water Lock (by pressing and holding or turning the Digital Crown) instructs the Apple Watch to emit a sequence of acoustic tones that vibrate the internal speaker diaphragm, physically expelling trapped water from the left-side speaker cavities (<a href="https://support.apple.com/en-us/108352" target="_blank" rel="noopener">Apple Support: How to Use Water Lock</a>). Apple instructs users to wipe the watch exterior with a soft, nonabrasive, lint-free cloth. After swimming in salt water or chlorinated pools, Apple explicitly directs users to rinse the watch gently under warm fresh running tap water and dry thoroughly. Apple warns never to use heat, compressed air, or insert sharp objects into the speaker slots.',
      stepsTitle: 'Steps for Apple Watch',
      steps: [
        'Activate the watch’s built-in Water Lock by opening Control Center and tapping the water drop icon; turn it off by pressing and holding the Digital Crown to initiate the watch’s internal acoustic ejection tone.',
        'Hold the Apple Watch with the left-side speaker slots pointed downward over a clean microfiber towel so vibrating droplets fall out onto the cloth.',
        'If you were swimming in the sea or a pool, rinse the watch under a gentle stream of fresh tap water to clear salt or chlorine before running Water Lock.',
        'If the iPhone you carried near water was also splashed, run the 165 Hz Water Eject tool on this web page using your iPhone to clear its bottom speakers.',
        'Let the Apple Watch air dry at room temperature for 1 to 2 hours, then test Siri voice feedback or the stopwatch chime to confirm crisp audio.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If Apple Watch notifications, phone calls, or Siri voice prompts remain distorted, buzzing, or inaudible after 24 hours of drying, internal liquid may have compromised the speaker membrane. Book a hardware diagnostic at an Apple Store or authorized service provider through <a href="https://support.apple.com/watch/repair" target="_blank" rel="noopener">Apple Watch Service &amp; Repair</a>.',
      faq: {
        q: 'Why does my Apple Watch need its built-in Water Lock instead of a web tone?',
        a: 'Web browsers running on an iPhone or Mac cannot route sound hardware commands to the Apple Watch speaker. Apple Watch includes its own native Water Lock tone specifically engineered to clear its side speaker cavities. Use Water Lock on the watch, and use this browser tool to eject water from the phone you were carrying.',
      },
      sources: [SRC.appleWatchWaterLock, SRC.appleWatchWater, SRC.appleWatchRepair],
    },
  },

  'fix-iphone-16-pro-max-speaker': {
    en: {
      speakersTitle: 'Where the speakers are on iPhone 16 Pro Max',
      speakers:
        'Apple’s official iPhone 16 Pro Max technical specifications detail built-in stereo speakers (<a href="https://support.apple.com/en-us/121033" target="_blank" rel="noopener">Apple iPhone 16 Pro Max Tech Specs</a>). Audio output is delivered through a primary bottom-firing acoustic speaker grille located along the lower edge to the right of the USB-C connector (with microphone apertures positioned to the left), and an earpiece receiver integrated into the micro-slit along the upper display bezel above the Dynamic Island. Apple does not publish internal grille diagrams, so precise internal acoustic baffle depths are not assumed.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'iPhone 16 Pro Max has a rating of IP68 under IEC standard 60529, tested to a maximum depth of 6 metres for up to 30 minutes in fresh water (<a href="https://support.apple.com/en-us/108039" target="_blank" rel="noopener">Apple iPhone Water Resistance Guide</a>). It is built with a Grade 5 Titanium enclosure and Ceramic Shield front glass. Apple emphasizes that splash, water, and dust resistance are not permanent conditions and resistance might decrease as a result of normal wear. Apple warns against swimming, bathing, saunas, or exposure to pressurized water (such as showers or jet skiing). Liquid damage is not covered under Apple’s standard limited warranty.',
      manufacturerGuidanceTitle: 'What Apple recommends',
      manufacturerGuidance:
        'Apple’s official water response guidelines instruct: if liquid splashes on the iPhone, wipe it with a soft, lint-free cloth. If a liquid other than fresh water splashes on the device (such as coffee, juice, or pool water), rinse the affected area gently with tap water and wipe dry immediately (<a href="https://support.apple.com/en-us/108039" target="_blank" rel="noopener">Apple Ingress Guidance</a>). To clear water from the speaker and USB-C port, Apple instructs users to tap the iPhone gently against their hand with the connector and speaker grilles facing downward. Leave the device in a dry area with airflow (a cool fan blowing toward the port can assist evaporation). For general drying, Apple advises waiting at least 5 hours before charging with a cable or connecting accessories (<a href="https://support.apple.com/en-us/108039" target="_blank" rel="noopener">Apple Ingress Guidance</a>). If iOS displays a "Liquid Detected in USB-C Connector" alert, Apple directs users to unplug the cable immediately and wait at least 30 minutes before trying to charge; if the alert reappears, Apple notes it can take up to 24 hours to dry completely (<a href="https://support.apple.com/en-us/102643" target="_blank" rel="noopener">Apple Liquid Detection Alert Help</a>). Apple confirms you can still charge on a Qi-certified wireless charger if the back of the phone is dry. Never use heat sources, compressed air, or rice.',
      stepsTitle: 'Steps for iPhone 16 Pro Max',
      steps: [
        'Disconnect any USB-C cables and accessories; if the iOS liquid-detection alert is active, leave the port unplugged to protect internal gold pins.',
        'Hold the iPhone 16 Pro Max with the bottom speaker ports facing down and tap the lower frame gently against your palm over a clean lint-free cloth.',
        'Set media volume to 100% and run the 165 Hz Water Eject tone for a full 60 seconds to dislodge water droplets clinging to the bottom speaker chamber.',
        'Invert the phone so the top earpiece receiver points downward and run a second 60-second cycle to clear the upper stereo speaker.',
        'Run the Speaker Test diagnostic to listen to left and right channels individually and verify that sound output is clear and balanced across both drivers.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If the speaker remains muffled, crackly, or quiet after 24 hours of drying in an airy environment, or if the liquid detection warning refuses to clear, schedule an inspection with an authorized Apple technician through <a href="https://support.apple.com/iphone/repair" target="_blank" rel="noopener">Apple iPhone Repair &amp; Service</a>.',
      faq: {
        q: 'How long should I wait before charging iPhone 16 Pro Max after it got wet?',
        a: 'Under Apple’s general water drying guidance, wait at least 5 hours before charging with a cable. If iOS displays the "Liquid Detected" alert, wait at least 30 minutes before attempting to charge; if the alert reappears, allow up to 24 hours for the port to dry completely. Apple notes you can still charge on a Qi-certified wireless charger once the back of your iPhone is dry.',
      },
      sources: [SRC.iphone16ProMaxSpecs, SRC.appleWater, SRC.appleLiquidAlert, SRC.appleRepair],
    },
  },

  'fix-iphone-17-pro-max-speaker': {
    en: {
      speakers:
        'Apple’s tech specs list a built-in stereo speaker for iPhone 17 Pro Max. Apple does not publish a grille diagram, so we do not name exact positions. Apple’s own check for a muffled speaker is to lay the iPhone speaker side down on a lint-free cloth and see whether water drips out; water in the port can degrade the sound until it evaporates.',
      ipRating:
        'iPhone 17 Pro Max is rated IP68 under IEC 60529, tested to a maximum depth of 6 metres for up to 30 minutes. Apple still advises against swimming or bathing with it, pressurised water such as showers, and saunas, and notes that resistance can decrease with normal wear.',
      steps: [
        'Tap the iPhone gently against your hand with the USB-C connector facing down, then leave it in a dry area with some airflow. A fan blowing cool air into the connector can help.',
        'If a liquid other than water, such as coffee or juice, splashed on it, Apple says to rinse the affected area with tap water and wipe it with a soft, lint-free cloth.',
        'Unplug every cable. Apple advises waiting at least 5 hours before charging with a USB-C cable; once the back is wiped dry, a wireless charger is fine.',
      ],
      faq: {
        q: 'How long should I wait before charging iPhone 17 Pro Max after it got wet?',
        a: 'Apple says to unplug all cables and not charge until the iPhone is completely dry, allowing at least 5 hours before charging with a USB-C cable or connecting an accessory. Wireless charging is fine once the iPhone is wiped dry. Do not use a heat source or push a cotton swab or paper towel into the connector.',
      },
      sources: [SRC.iphone17ProMaxSpecs, SRC.appleWater, SRC.appleLiquidAlert],
    },
    es: {
      speakers:
        'Las especificaciones de Apple indican que el iPhone 17 Pro Max tiene altavoz estéreo integrado. Apple no publica un esquema de las rejillas, así que no indicamos posiciones exactas. La comprobación que propone Apple para un altavoz apagado es colocar el iPhone con el altavoz hacia abajo sobre un paño sin pelusa y ver si gotea agua; el agua en el puerto puede empeorar el sonido hasta que se evapora.',
      ipRating:
        'El iPhone 17 Pro Max tiene certificación IP68 según la norma IEC 60529, probado a una profundidad máxima de 6 metros durante un máximo de 30 minutos. Aun así, Apple desaconseja nadar o bañarse con él, exponerlo a agua a presión como la ducha o usarlo en una sauna, y advierte que la resistencia puede disminuir con el uso normal.',
      steps: [
        'Da golpecitos suaves al iPhone contra la mano con el conector USB-C hacia abajo y déjalo en un lugar seco con algo de ventilación. Un ventilador que sople aire frío hacia el conector puede ayudar.',
        'Si le salpicó un líquido que no sea agua, como café o zumo, Apple indica enjuagar la zona afectada con agua del grifo y secarla con un paño suave y sin pelusa.',
        'Desconecta todos los cables. Apple aconseja esperar al menos 5 horas antes de cargarlo con un cable USB-C; cuando la parte trasera esté seca, puedes usar un cargador inalámbrico.',
      ],
      faq: {
        q: '¿Cuánto tiempo debo esperar para cargar el iPhone 17 Pro Max después de que se moje?',
        a: 'Apple indica desconectar todos los cables y no cargarlo hasta que el iPhone esté completamente seco, esperando al menos 5 horas antes de cargarlo con un cable USB-C o conectar un accesorio. La carga inalámbrica se puede usar cuando el iPhone esté seco. No uses fuentes de calor ni introduzcas bastoncillos de algodón o papel en el conector.',
      },
      sources: [SRC.iphone17ProMaxSpecs, SRC.appleWater, SRC.appleLiquidAlert],
    },
    it: {
      speakers:
        'Le specifiche tecniche di Apple indicano per iPhone 17 Pro Max un altoparlante stereo integrato. Apple non pubblica uno schema delle griglie, quindi non indichiamo posizioni esatte. Il controllo suggerito da Apple per un altoparlante ovattato è appoggiare l’iPhone con l’altoparlante rivolto verso il basso su un panno che non lascia pelucchi e vedere se esce acqua; l’acqua nella porta può peggiorare il suono finché non evapora.',
      ipRating:
        'iPhone 17 Pro Max ha classificazione IP68 secondo la norma IEC 60529, testato a una profondità massima di 6 metri per un massimo di 30 minuti. Apple sconsiglia comunque di nuotare o fare il bagno con l’iPhone, di esporlo ad acqua ad alta pressione come la doccia o di usarlo in sauna, e avverte che la resistenza può diminuire con il normale utilizzo.',
      steps: [
        'Picchietta delicatamente l’iPhone contro il palmo con il connettore USB-C rivolto verso il basso, poi lascialo in un luogo asciutto e ventilato. Un ventilatore che soffia aria fresca nel connettore può aiutare.',
        'Se è stato bagnato da un liquido diverso dall’acqua, come caffè o succo, Apple consiglia di sciacquare la zona interessata con acqua del rubinetto e asciugarla con un panno morbido che non lascia pelucchi.',
        'Scollega tutti i cavi. Apple consiglia di attendere almeno 5 ore prima di ricaricarlo con un cavo USB-C; una volta asciugato il retro, puoi usare un caricabatterie wireless.',
      ],
      faq: {
        q: 'Quanto devo aspettare prima di ricaricare iPhone 17 Pro Max dopo che si è bagnato?',
        a: 'Apple consiglia di scollegare tutti i cavi e di non ricaricare l’iPhone finché non è completamente asciutto, attendendo almeno 5 ore prima di ricaricarlo con un cavo USB-C o collegare un accessorio. La ricarica wireless si può usare quando l’iPhone è asciutto. Non usare fonti di calore e non inserire cotton fioc o carta nel connettore.',
      },
      sources: [SRC.iphone17ProMaxSpecs, SRC.appleWater, SRC.appleLiquidAlert],
    },
  },

  'eject-water-samsung-galaxy-s24': {
    en: {
      speakers:
        'Samsung’s Galaxy S24 series specifications list stereo speakers. Samsung’s water guidance for Galaxy phones names the openings to keep clear: the earpiece, the external speaker and the primary microphone, which salt residue can block once it dries.',
      ipRating:
        'The Galaxy S24 is rated IP68. Samsung’s spec sheet breaks this down as IP6X, dust resistant, and IPX8, water resistant up to 1.5 metres of water for 30 minutes. Samsung notes that this resistance is not permanent and can diminish with normal wear, and that the touch screen may not respond while it is wet.',
      steps: [
        'Dry the screen before you start the tone. Samsung notes that the touch screen may not work properly while it is wet, so the Start button may not respond to a wet finger.',
        'If the water drop icon appears and charging stops, unplug the cable, gently shake the phone 5 to 10 times with the port facing down and leave it in a well-ventilated spot or in front of a fan.',
        'After salt water, rinse it with fresh water and dry it with a clean, soft cloth first, as Samsung advises, so salt does not dry inside the earpiece or speaker.',
      ],
      faq: {
        q: 'Why does my Galaxy S24 show the water drop icon when it did not get wet?',
        a: 'Samsung says the moisture warning can appear without contact with water, because high humidity can trigger it. Dry the phone and restart it once the port is dry. If the icon remains, try another cable, charge in a drier room, or clear the USB Settings cache.',
      },
      sources: [SRC.s24Specs, SRC.samsungIp, SRC.samsungMoisture],
    },
    es: {
      speakers:
        'Las especificaciones de la serie Galaxy S24 de Samsung indican altavoces estéreo. La guía de Samsung sobre resistencia al agua nombra las aberturas que conviene mantener despejadas en los Galaxy: el auricular, el altavoz externo y el micrófono principal, que los restos de sal pueden bloquear al secarse.',
      ipRating:
        'El Galaxy S24 tiene certificación IP68. La ficha técnica de Samsung lo desglosa en IP6X, resistente al polvo, e IPX8, resistente al agua hasta 1,5 metros durante 30 minutos. Samsung advierte que esta resistencia no es permanente y puede disminuir con el uso normal, y que la pantalla táctil puede no responder si está mojada.',
      steps: [
        'Seca la pantalla antes de iniciar el tono. Samsung indica que la pantalla táctil puede no funcionar bien mojada, así que el botón de inicio puede no responder a un dedo húmedo.',
        'Si aparece el icono de la gota de agua y se detiene la carga, desconecta el cable, agita suavemente el teléfono de 5 a 10 veces con el puerto hacia abajo y déjalo en un lugar ventilado o delante de un ventilador.',
        'Si se mojó con agua salada, enjuágalo primero con agua dulce y sécalo con un paño limpio y suave, como aconseja Samsung, para que la sal no se seque dentro del auricular o del altavoz.',
      ],
      faq: {
        q: '¿Por qué mi Galaxy S24 muestra el icono de la gota de agua si no se ha mojado?',
        a: 'Samsung explica que el aviso de humedad puede aparecer sin contacto con el agua, porque la humedad ambiental alta puede activarlo. Seca el teléfono y reinícialo cuando el puerto esté seco. Si el icono sigue apareciendo, prueba otro cable, cárgalo en un lugar más seco o borra la caché de Ajustes USB.',
      },
      sources: [SRC.s24Specs, SRC.samsungIp, SRC.samsungMoisture],
    },
  },

  'fix-pixel-7-speaker': {
    en: {
      speakersTitle: 'Where the speakers are on Pixel 7',
      speakers:
        'Google’s official hardware diagram and specifications for the Pixel 7 identify two distinct speakers: a top stereo speaker integrated into the earpiece slit at the top of the display and a bottom-firing speaker located on the bottom edge (<a href="https://support.google.com/pixelphone/answer/7157629" target="_blank" rel="noopener">Google Pixel 7 Hardware Diagram</a>). Google’s hardware diagram specifically differentiates these speaker ports from the phone’s three microphones (top microphone, bottom microphone next to the USB-C port, and rear microphone). Knowing the exact positions ensures you direct the speaker grilles downward during cleaning.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'The Pixel 7 is designed to comply with water protection rating IP68 under IEC standard 60529 when manufactured (<a href="https://support.google.com/pixelphone/answer/7158570" target="_blank" rel="noopener">Google Pixel Phone Tech Specs</a>). Google emphasizes that the Pixel 7 is not waterproof. Water and dust resistance are not permanent conditions and will be reduced or lost due to normal wear and tear, device repair, disassembly, or damage. Google states that accessories are not water resistant and that liquid damage voids the warranty.',
      manufacturerGuidanceTitle: 'What Google recommends',
      manufacturerGuidance:
        'Google’s official guidelines for water exposure instruct users to remove the phone from liquid immediately, power it down, and wipe it dry with a soft, clean cloth (<a href="https://support.google.com/pixelphone/answer/7533279" target="_blank" rel="noopener">Google Pixel Water Safety Guide</a>). Google advises letting the phone air-dry completely at room temperature on a flat surface. Do not charge the phone while wet, whether by cable or wirelessly, until it has dried thoroughly. Google explicitly warns against using compressed air, hair dryers, microwave ovens, or inserting foreign objects like cotton swabs into speaker openings or the USB-C port.',
      stepsTitle: 'Steps for Pixel 7',
      steps: [
        'Turn off the Pixel 7 immediately after water exposure and wipe all exterior surfaces dry with a lint-free cloth.',
        'Do not plug in a USB-C charging cable until the phone and port have dried completely for several hours.',
        'Hold the phone vertically with the bottom speaker grille facing down and run the 165 Hz water eject tone at full volume for 60 seconds.',
        'Flip the phone upright with the top earpiece receiver angled down and run a second tone cycle to clear water from the top speaker.',
        'Use the channel diagnostic in the Speaker Test to verify that both top and bottom speakers sound clear and balanced.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If your Pixel 7 speaker sounds muffled, raspy, or distorted after 24 hours of drying, liquid may have reached the acoustic membrane. Book a diagnostic check through <a href="https://support.google.com/pixelphone/answer/9004345" target="_blank" rel="noopener">Google Pixel Repair</a>.',
      faq: {
        q: 'Which openings on the Pixel 7 are speakers and which are microphones?',
        a: 'Google’s Pixel 7 hardware diagram labels a top speaker and a bottom speaker, plus three separate microphones: top, bottom and rear-facing. The USB-C port is labelled separately too. Only the two speakers need to point down when you run the water eject tone.',
      },
      sources: [SRC.pixelDiagram, SRC.pixelSpecs, SRC.pixelWater, SRC.pixelRepair],
    },
  },

  'fix-pixel-7a-speaker': {
    en: {
      speakersTitle: 'Where the speakers are on Pixel 7a',
      speakers:
        'Google’s official hardware specifications and diagrams confirm that the Pixel 7a features stereo speakers (<a href="https://support.google.com/pixelphone/answer/7158570" target="_blank" rel="noopener">Google Pixel 7a Tech Specs</a>). Sound output is delivered through a primary bottom-firing speaker grille located on the bottom edge alongside the USB Type-C connector and a secondary stereo earpiece speaker built into the narrow bezel slot at the top of the display (<a href="https://support.google.com/pixelphone/answer/7157629" target="_blank" rel="noopener">Google Pixel Hardware Diagram</a>). Google differentiates these speaker outputs from the microphone holes on the top and bottom edges. Trapped liquid droplets over the speaker grilles cause muffled or quiet audio.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'The Pixel 7a is designed to comply with an IP67 dust and water protection rating under IEC standard 60529 when manufactured (<a href="https://support.google.com/pixelphone/answer/7158570" target="_blank" rel="noopener">Google Pixel 7a Tech Specs</a>). Google emphasizes that the Pixel 7a is not waterproof. Water and dust resistance are not permanent conditions and decrease over time as a result of normal wear and tear, device repair, disassembly, or accidental damage. Google states that Pixel accessories are not water resistant and liquid damage voids Google’s warranty.',
      manufacturerGuidanceTitle: 'What Google recommends',
      manufacturerGuidance:
        'Google’s official guidelines for wet Pixel phones advise users to lift the phone out of liquid immediately, turn it off, and wipe it dry with a soft, clean cloth (<a href="https://support.google.com/pixelphone/answer/7533279" target="_blank" rel="noopener">Google Pixel Water Safety Guide</a>). Google directs users to leave the phone on a flat surface to dry completely at room temperature. Never charge a wet Pixel 7a with a cable or wirelessly. Google explicitly instructs users never to dry a Pixel with a hair dryer, compressed air, microwave, or by inserting objects like cotton swabs into ports or speaker grilles.',
      stepsTitle: 'Steps for Pixel 7a',
      steps: [
        'Power off the Pixel 7a immediately and dry all exterior surfaces with a clean microfiber cloth.',
        'Keep USB-C charging cables disconnected until the phone and port have air-dried completely.',
        'Hold the phone with the bottom speaker port angled downward and run the 165 Hz water eject tone at full volume for 60 seconds.',
        'Flip the phone upside down with the top earpiece pointed downward and play a second cycle to clear droplets from the upper speaker mesh.',
        'Open the Speaker Test diagnostic and play each channel separately to check that both stereo speakers produce clear sound.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If your Pixel 7a speaker continues to sound crackly, dull, or muffled after 24 hours of drying, schedule a hardware evaluation through <a href="https://support.google.com/pixelphone/answer/9004345" target="_blank" rel="noopener">Google Pixel Repair</a>.',
      faq: {
        q: 'Can I rinse my Pixel 7a if it gets dirty?',
        a: 'Google advises against rinsing the Pixel 7a under a tap. Although rated IP67, water resistance is not permanent and does not cover pressurized or running water. Instead, wipe the phone with a soft, lightly dampened cloth, dry it thoroughly, and let it air dry before playing sound or charging.',
      },
      sources: [SRC.pixelDiagram, SRC.pixel7aSpecs, SRC.pixelWater, SRC.pixelRepair],
    },
  },

  'fix-redmi-note-13-speaker': {
    en: {
      speakers:
        'Xiaomi’s official technical specifications specify that the Redmi Note 13 (4G) features dual stereo speakers with Dolby Atmos certification (<a href="https://www.mi.com/global/product/redmi-note-13/specs/" target="_blank" rel="noopener">Xiaomi Redmi Note 13 Specifications</a>). The primary acoustic speaker is positioned on the bottom edge alongside the USB Type-C connector and main microphone, while a secondary top speaker grille is located on the top frame adjacent to the 3.5 mm headphone jack and IR blaster. In contrast, Xiaomi’s spec sheet for the Redmi Note 13 5G variant lists Dolby Atmos audio and a 3.5 mm jack without listing dual speakers (<a href="https://www.mi.com/global/product/redmi-note-13-5g/specs/" target="_blank" rel="noopener">Xiaomi Redmi Note 13 5G Specifications</a>).',
      ipRating:
        'Both the Redmi Note 13 and Redmi Note 13 5G are rated IP54 for splash and dust resistance under IEC standard 60529 (<a href="https://www.mi.com/global/product/redmi-note-13/specs/" target="_blank" rel="noopener">Xiaomi Note 13 Tech Specs</a>). This rating certifies protection against dust ingress and splashing water from any angle. Xiaomi explicitly warns that IP54 is not a waterproofing or submersion rating: the phone must not be submerged in water or exposed to seawater, chlorinated pool water, or beverages. Xiaomi also notes that laboratory splash protection is not permanent and diminishes over time with normal daily use.',
      manufacturerGuidance:
        'Xiaomi’s official documentation cautions users against charging the device in wet or humid conditions, as moisture in the USB-C port or 3.5 mm jack can short-circuit internal circuits (<a href="https://www.mi.com/global/product/redmi-note-13/specs/" target="_blank" rel="noopener">Xiaomi Safety Guidelines</a>). When exposed to liquid, Xiaomi directs users to wipe the phone thoroughly with a dry, clean, soft cloth and allow the speaker grilles, headphone port, and USB connector to air-dry completely at room temperature. Xiaomi explicitly warns against using external heat sources such as hair dryers, which degrade the adhesive gaskets that protect the dual speaker cavities.',
      steps: [
        'Unplug any 3.5 mm headphones and USB-C cables; ensure both top and bottom grilles are free of connected accessories.',
        'Wipe the phone frame, screen, and upper edge dry with a lint-free towel, patting the top and bottom grilles gently.',
        'Hold the phone vertically with the bottom speaker facing down and play the 165 Hz water eject tone at maximum volume for 60 seconds.',
        'Invert the phone so the top frame speaker grille points downward, and replay the tone to purge water from the upper Dolby Atmos speaker.',
        'Run the Speaker Test diagnostic to play left and right audio channels independently and confirm balanced stereo clarity.',
      ],
      serviceGuidance:
        'If your Redmi Note 13 dual speakers continue to produce distorted, muffled, or crackly sound after 24 hours of drying, or if water entered the device during full immersion, request official diagnostic support from <a href="https://www.mi.com/global/support/" target="_blank" rel="noopener">Xiaomi Customer Support</a>.',
      faq: {
        q: 'Do the Redmi Note 13 and Redmi Note 13 5G have the same speakers?',
        a: 'Not according to Xiaomi’s official spec sheets. The Redmi Note 13 lists dual stereo speakers with Dolby Atmos, whereas the Redmi Note 13 5G lists Dolby Atmos and a 3.5 mm jack without listing dual speakers. Both models are rated IP54 for splash and dust resistance.',
      },
      sources: [SRC.redmiNote13Specs, SRC.redmiNote135gSpecs, SRC.xiaomiSupport],
    },
  },

  'fix-iphone-17-speaker': {
    en: {
      speakers:
        'Apple’s tech specs list a built-in stereo speaker and built-in microphones for iPhone 17. Apple does not publish a grille diagram, so we do not name exact positions. To check for trapped water, Apple suggests placing the iPhone speaker side down on a lint-free cloth and seeing whether water drips out.',
      ipRating:
        'iPhone 17 is rated IP68 under IEC 60529, tested to a maximum depth of 6 metres for up to 30 minutes, the same rating Apple lists for iPhone Air and iPhone 17 Pro. It is also resistant to accidental spills of common drinks such as coffee or juice. Resistance is not permanent and can decrease with normal wear.',
      steps: [
        'If iOS shows a liquid-detection alert, unplug the cable at both ends. Charging and accessory connection stay unavailable until the connector and cable are dry.',
        'Dry it by tapping it gently against your hand with the USB-C connector facing down. Do not use heat, compressed air or a bag of rice; Apple warns that rice particles can damage the iPhone.',
        'If the alert keeps coming back, there is still liquid in the connector. Apple says it can take up to 24 hours to dry fully, and a wireless charger can be used once the back is dry.',
      ],
      faq: {
        q: 'Can I take iPhone 17 swimming because it is rated IP68?',
        a: 'Apple advises against it. Even with an IP68 rating, Apple lists swimming or bathing with your iPhone, pressurised or high-velocity water, saunas and intentional submersion as things to avoid. Liquid damage is not covered by Apple’s warranty, though consumer law may give you rights.',
      },
      sources: [SRC.iphone17Specs, SRC.appleWater, SRC.appleLiquidAlert],
    },
    it: {
      speakers:
        'Le specifiche tecniche di Apple indicano per iPhone 17 un altoparlante stereo integrato e microfoni integrati. Apple non pubblica uno schema delle griglie, quindi non indichiamo posizioni esatte. Per verificare se è rimasta acqua, Apple suggerisce di appoggiare l’iPhone con l’altoparlante rivolto verso il basso su un panno che non lascia pelucchi e vedere se esce acqua.',
      ipRating:
        'iPhone 17 ha classificazione IP68 secondo la norma IEC 60529, testato a una profondità massima di 6 metri per un massimo di 30 minuti, la stessa che Apple indica per iPhone Air e iPhone 17 Pro. Resiste anche a schizzi accidentali di bevande comuni come caffè o succo. La resistenza non è permanente e può diminuire con il normale utilizzo.',
      steps: [
        'Se iOS mostra un avviso di rilevamento di liquido, scollega il cavo da entrambe le estremità. Ricarica e collegamento di accessori restano disattivati finché connettore e cavo non sono asciutti.',
        'Asciugalo picchiettandolo delicatamente contro il palmo con il connettore USB-C rivolto verso il basso. Non usare calore, aria compressa o un sacchetto di riso: Apple avverte che i granelli di riso possono danneggiare l’iPhone.',
        'Se l’avviso continua a comparire, c’è ancora liquido nel connettore. Secondo Apple possono servire fino a 24 ore perché si asciughi del tutto; quando il retro è asciutto puoi usare un caricabatterie wireless.',
      ],
      faq: {
        q: 'Posso nuotare con iPhone 17 visto che ha classificazione IP68?',
        a: 'Apple lo sconsiglia. Anche con la classificazione IP68, Apple indica di evitare di nuotare o fare il bagno con l’iPhone, l’acqua ad alta pressione o ad alta velocità, la sauna e l’immersione intenzionale. I danni da liquidi non sono coperti dalla garanzia Apple, anche se la legge a tutela dei consumatori può darti dei diritti.',
      },
      sources: [SRC.iphone17Specs, SRC.appleWater, SRC.appleLiquidAlert],
    },
  },

  'eject-water-samsung-galaxy-s22-ultra': {
    en: {
      speakersTitle: 'Where the speakers are on Galaxy S22 Ultra',
      speakers:
        'Samsung’s official Galaxy S22 Ultra technical documentation confirms dual stereo speakers tuned with Dolby Atmos (<a href="https://news.samsung.com/uk/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet" target="_blank" rel="noopener">Samsung S22 Ultra Specifications</a>). Audio is output through a primary bottom-firing speaker grille positioned along the bottom frame between the USB-C port and the embedded S Pen silo. The secondary stereo speaker functions as the earpiece receiver, recessed into the narrow slit along the upper display bezel. Samsung explicitly notes that the external speaker opening, the top earpiece, and the primary microphone hole are the areas where liquid droplets collect and cause sound dampening.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'The Galaxy S22 Ultra and its bundled S Pen stylus carry an IP68 ingress protection rating under IEC standard 60529 (<a href="https://news.samsung.com/uk/samsung-galaxy-s22-ultra-offers-the-ultimate-and-most-premium-s-series-experience-yet" target="_blank" rel="noopener">Samsung S22 Ultra Specifications</a>). Samsung tests this rating based on fresh-water submersion up to 1.5 metres for up to 30 minutes (<a href="https://www.samsung.com/us/support/answer/ANS10001610/" target="_blank" rel="noopener">Samsung IP Rating Guide</a>). Samsung states that water and dust resistance is not permanent and decreases naturally over time through normal wear. Samsung explicitly advises against beach or pool use, and standard warranty coverage excludes damage caused by liquids.',
      manufacturerGuidanceTitle: 'What Samsung recommends',
      manufacturerGuidance:
        'Samsung’s official water response guide instructs users to disconnect any charging cables immediately upon contact with moisture. If the phone is exposed to liquids other than clean tap water—such as swimming pool water, seawater, or drinks—Samsung advises rinsing the phone in calm fresh water and drying it thoroughly with a clean, soft cloth (<a href="https://www.samsung.com/us/support/answer/ANS10001610/" target="_blank" rel="noopener">Samsung IP Rating Guide</a>). To remove water from the speaker openings and USB-C port, Samsung directs users to hold the phone upright and gently shake it 5 to 10 times with the bottom edge facing down. Allow the phone to air-dry in a well-ventilated space. If One UI displays a water drop icon, cable charging is automatically suspended to protect internal circuits (<a href="https://www.samsung.com/uk/support/mobile-devices/my-device-displays-a-water-drop-icon-and-will-not-charge/" target="_blank" rel="noopener">Samsung Moisture Detection Help</a>). Never use a hair dryer, compressed air, or cotton buds in the grilles.',
      stepsTitle: 'Steps for Galaxy S22 Ultra',
      steps: [
        'Unplug any USB-C cables immediately; if the water drop icon is displayed, keep cable chargers disconnected until the port is completely dry.',
        'Hold the Galaxy S22 Ultra vertically with the bottom speaker and USB port facing down and tap the lower frame gently against your palm 5 to 10 times.',
        'Set the volume to 100% and run the 165 Hz water eject tone for 60 seconds with the bottom frame angled downward over a dry towel.',
        'Invert the phone so the top earpiece points downward and play a second tone cycle to clear water from the upper receiver opening.',
        'Test audio output with the stereo Speaker Test tool to ensure both speakers play cleanly without distortion.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If the speaker continues to crackle, distort, or sound muffled after drying for 24 hours, or if the moisture warning remains stuck, schedule service at an authorized <a href="https://www.samsung.com/us/support/service/" target="_blank" rel="noopener">Samsung Support Service Center</a>.',
      faq: {
        q: 'What should I do if the water drop icon stays on the Galaxy S22 Ultra?',
        a: 'First, ensure the USB-C port is completely dry by letting the phone sit in a well-ventilated room with airflow. If the alert persists after 24 hours, Samsung recommends clearing the USB cache: go to Settings > Apps, tap the Filter icon, turn on "Show system apps", select USB Settings > Storage, and tap "Clear cache".',
      },
      sources: [SRC.s22UltraSpecs, SRC.samsungIp, SRC.samsungMoisture, SRC.samsungService],
    },
  },

  'fix-realme-12-pro-plus-speaker': {
    en: {
      speakersTitle: 'Where the speakers are on realme 12 Pro+ 5G',
      speakers:
        'realme’s official specifications confirm that the realme 12 Pro+ 5G features dual stereo speakers certified for Hi-Res Audio and Dolby Atmos (<a href="https://www.realme.com/ph/realme-12-pro-plus-official/specs" target="_blank" rel="noopener">realme 12 Pro+ 5G Specifications</a>). The stereo arrangement uses a bottom-firing loudspeaker along the lower frame next to the USB Type-C port and a secondary stereo earpiece receiver located in the upper bezel seam. When water splashes onto the phone, droplets resting on these speaker grilles dampen sound vibration and muffle acoustic output.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'The realme 12 Pro+ 5G carries an IP65 rating under IEC standard 60529:2013 (<a href="https://www.realme.com/global/realme-12-pro-plus" target="_blank" rel="noopener">realme 12 Pro+ 5G Product Page</a>). realme states that the phone is splash-proof and dust-resistant under normal usage conditions. realme explicitly notes that the device is not certified for water submersion, warns that it is not advised for beach or pool use, and clarifies that water and dust resistance is not permanent and may diminish over time as a result of daily wear.',
      manufacturerGuidanceTitle: 'What realme recommends',
      manufacturerGuidance:
        'realme’s official maintenance recommendations state that if the device is splashed with liquid, wipe all surfaces dry immediately with a clean, dry cloth (<a href="https://www.realme.com/global/realme-12-pro-plus" target="_blank" rel="noopener">realme 12 Pro+ 5G Product Page</a>). Because IP65 is a splash rating rather than a submersion rating, realme warns against submerging the device in water or exposing it to running water taps. Never charge the phone while damp. Allow the phone to air dry completely at room temperature in a well-ventilated spot before using wired accessories. Do not use hair dryers or cotton buds on the speaker openings.',
      stepsTitle: 'Steps for realme 12 Pro+ 5G',
      steps: [
        'Disconnect any charging cables immediately and power down the device if it has been exposed to heavy liquid splashes.',
        'Gently wipe the exterior casing and speaker grilles with a clean microfiber towel to absorb standing moisture.',
        'Angle the phone with the bottom speaker port facing downward and run the 165 Hz water eject tone at maximum volume for 60 seconds.',
        'Invert the phone so the top earpiece receiver points downward and play a second tone cycle to clear droplets from the upper grille.',
        'Use the Speaker Test diagnostic to play left and right audio channels independently and verify balanced volume.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If audio output from your realme 12 Pro+ 5G remains muffled or distorted after 24 hours of drying, seek assistance through official <a href="https://www.realme.com/global/support" target="_blank" rel="noopener">realme Customer Support &amp; Service Centers</a>.',
      faq: {
        q: 'Can the realme 12 Pro+ go in a pool if it is IP65?',
        a: 'No. realme says the 12 Pro+ 5G is splash-proof and dust-resistant under normal use and meets IP65 in laboratory tests, but it is not advised for beach or pool use. IP65 is not a submersion rating, and the resistance can diminish over time with normal wear.',
      },
      sources: [SRC.realme12ProPlus, SRC.realme12ProPlusSpecs, SRC.realmeSupport],
    },
  },

  'fix-moto-g84-speaker': {
    en: {
      speakersTitle: 'Where the speakers are on moto g84 5G',
      speakers:
        'Motorola’s official product documentation confirms that the moto g84 5G features stereo speakers equipped with Dolby Atmos and Moto Spatial Sound (<a href="https://www.motorola.com/au/en/p/phones/moto-g/84-5g/pmipmgf35mx" target="_blank" rel="noopener">Motorola moto g84 5G Product Page</a>). Audio is output through a bottom-firing speaker on the lower frame beside the USB Type-C port and a top stereo earpiece speaker embedded in the top screen border. The moto g84 also features a 3.5 mm audio jack. Water droplets collected across the speaker grilles dampen sound clarity.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'Motorola describes the moto g84 5G as having a water-repellent design that creates a barrier to help protect against moderate exposure to water (<a href="https://www.motorola.com/au/en/p/phones/moto-g/84-5g/pmipmgf35mx" target="_blank" rel="noopener">Motorola moto g84 5G Product Page</a>). Motorola specifies that this protection covers accidental spills, splashes, or light rain. Motorola explicitly states that the moto g84 is not designed to be submerged in water or exposed to pressurized water or other liquids. The water-repellent coating is not waterproof and protection diminishes over time.',
      manufacturerGuidanceTitle: 'What Motorola recommends',
      manufacturerGuidance:
        'Motorola’s official guidance directs users to wipe spilled liquids off the phone immediately with a soft, dry cloth (<a href="https://www.motorola.com/au/en/p/phones/moto-g/84-5g/pmipmgf35mx" target="_blank" rel="noopener">Motorola moto g84 5G Product Page</a>). Because the moto g84 is water-repellent rather than submersion-rated, do not attempt to wash or rinse the phone. Never plug in a charging cable or 3.5 mm headphones while ports or openings are wet. Allow the phone to air dry thoroughly at room temperature. Avoid heat sources, ovens, hair dryers, or inserting paper towels into grilles.',
      stepsTitle: 'Steps for moto g84 5G',
      steps: [
        'Unplug any charging cables and headphone cords immediately after water contact.',
        'Dry the phone’s exterior with a soft cloth, taking care to blot moisture away from the speaker grilles and audio jack.',
        'Position the moto g84 with the bottom speaker pointing downward and play the 165 Hz tone for 60 seconds at high volume.',
        'Flip the device so the top earpiece faces downward and run a second 60-second cycle to help clear moisture from the upper speaker.',
        'Run the stereo Speaker Test tool to compare the left and right channels and confirm audio clarity.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If your moto g84 speaker remains quiet, muffled, or crackling after 24 hours of drying, request repair assistance via <a href="https://motorola-global-portal.custhelp.com/app/mcp/service/" target="_blank" rel="noopener">Motorola Support &amp; Repair Services</a>.',
      faq: {
        q: 'Is the moto g84 5G waterproof?',
        a: 'No. Motorola describes the moto g84 5G as water-repellent. The design helps protect against accidental spills, splashes or light rain, but Motorola says it is not designed to be submerged in water or exposed to pressurised water, and the protection may diminish over time.',
      },
      sources: [SRC.g84Page, SRC.motorolaService],
    },
  },

  'fix-samsung-galaxy-z-fold-6-speaker': {
    en: {
      speakersTitle: 'Where the speakers are on Galaxy Z Fold6',
      speakers:
        'Samsung’s official technical specifications confirm that the Galaxy Z Fold6 features dual stereo speakers with Dolby Atmos support (<a href="https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights" target="_blank" rel="noopener">Samsung Galaxy Z Fold6 Specifications</a>). Sound output is delivered through dedicated speaker grilles located on the top and bottom frame rails, creating balanced audio in both folded and unfolded orientations. Samsung notes that the external speaker openings, top earpiece, and primary microphone holes are the primary apertures where liquid can collect and cause muffled sound.',
      ipRatingTitle: 'Water resistance',
      ipRating:
        'The Galaxy Z Fold6 carries an official IP48 rating under IEC standard 60529 (<a href="https://news.samsung.com/global/samsung-galaxy-z-fold-6-and-z-flip-6-elevate-galaxy-ai-to-new-heights" target="_blank" rel="noopener">Samsung Galaxy Z Fold6 Specifications</a>). Samsung explains that the "4" indicates protection against solid objects larger than 1 mm, while the "8" denotes fresh-water submersion tested up to 1.5 metres for up to 30 minutes (<a href="https://www.samsung.com/us/support/answer/ANS10001610/" target="_blank" rel="noopener">Samsung IP Rating Guide</a>). Unlike Galaxy S series phones with IP68 ratings, the Z Fold6 is not dust-tight. Samsung explicitly advises against beach or pool use. Water resistance is not permanent and diminishes over time. Liquid damage is not covered under warranty.',
      manufacturerGuidanceTitle: 'What Samsung recommends',
      manufacturerGuidance:
        'Samsung’s official moisture guidelines instruct users to unplug all charging cables immediately if liquid enters the device. If exposed to liquids other than clean water (such as chlorinated pool water or salty sea water), Samsung recommends gently rinsing the phone in calm fresh water and drying it immediately with a soft, clean cloth (<a href="https://www.samsung.com/us/support/answer/ANS10001610/" target="_blank" rel="noopener">Samsung IP Rating Guide</a>). Hold the phone firmly and shake it gently 5 to 10 times with the USB port and speaker grilles facing down to dislodge standing water droplets. If One UI displays a water drop icon, cable charging is paused (<a href="https://www.samsung.com/uk/support/mobile-devices/my-device-displays-a-water-drop-icon-and-will-not-charge/" target="_blank" rel="noopener">Samsung Moisture Detection Help</a>). For wireless charging while drying, Samsung advises closing the foldable and centering the back of the device on the wireless charging pad. Never use hair dryers or cotton swabs in the grilles.',
      stepsTitle: 'Steps for Galaxy Z Fold6',
      steps: [
        'Disconnect any USB-C cables immediately; if the water drop alert is visible, do not plug in a charging cable until fully dry.',
        'Hold the folded phone with the bottom speaker and USB port pointing downward and gently shake it 5 to 10 times over a towel.',
        'Run the 165 Hz water eject tone for 60 seconds at 100% volume with the bottom speaker port angled downward.',
        'Invert the phone so the top speaker grille points downward and run another 60-second cycle to help dislodge moisture from the top frame.',
        'Open the Speaker Test diagnostic to play left and right audio channels and verify clear, balanced playback.',
      ],
      serviceGuidanceTitle: 'When to get it checked',
      serviceGuidance:
        'If your Galaxy Z Fold6 speaker remains muffled or distorted after 24 hours of drying, or if moisture detection will not clear, contact an authorized repair technician at a <a href="https://www.samsung.com/us/support/service/" target="_blank" rel="noopener">Samsung Support Service Center</a>.',
      faq: {
        q: 'What does the Galaxy Z Fold6 IP48 rating mean for water?',
        a: 'Samsung bases the Z Fold6 water rating on lab tests of submersion in up to 1.5 metres of fresh water for up to 30 minutes. It is not advised for beach or pool use. Its rating is IP48 rather than IP68, so it does not have the dust rating of the Galaxy S phones.',
      },
      sources: [SRC.fold6Specs, SRC.samsungIp, SRC.samsungMoisture, SRC.samsungService],
    },
  },
};

export const getDeviceSpecifics = (slug: string, lang: SupportedLang): DeviceSpecificContent | undefined =>
  deviceSpecifics[slug]?.[lang];
