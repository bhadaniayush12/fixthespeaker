import type { DeviceFAQ } from './devices';

// Model-specific FAQs for the English model pages (not the hubs, not translated pages).
// They replace the generic FAQ set that was repeated on every model page.
// Every answer restates facts that are already sourced in src/data/deviceSpecifics.ts for the
// same slug (see that entry's `sources`). Do not add a fact here that is not sourced there,
// and do not add claims about what the tone does beyond "it plays a tone".
// The page shows the deviceSpecifics `faq` first, then these.
export const ENGLISH_MODEL_FAQS: Readonly<Record<string, readonly DeviceFAQ[]>> = {
  'fix-iphone-15-speaker': [
    {
      q: 'Which openings on the iPhone 15 are speakers?',
      a: 'Two of them. The main speaker sits behind the grille on the bottom edge, to the right of the USB-C port; the holes on the left of the port are microphones. The second speaker is the earpiece at the top of the display, next to the Dynamic Island. Point the bottom grille down first, then the earpiece.',
    },
    {
      q: 'How deep can the iPhone 15 go under water?',
      a: 'Apple rates the iPhone 15 IP68 and tests it to 6 metres of fresh water for up to 30 minutes. That is a lab rating, not a promise: Apple says the resistance can decrease with normal wear, advises against swimming, bathing and saunas, and does not cover liquid damage under its limited warranty.',
    },
    {
      q: 'Should I put a wet iPhone 15 in rice?',
      a: 'No. Apple says not to use rice, an external heat source, compressed air or cotton swabs. Its advice is to tap the phone gently against your hand with the connector facing down, then leave it somewhere dry with some airflow; a fan blowing cool air at the port can help.',
    },
  ],

  'fix-iphone-16-pro-max-speaker': [
    {
      q: 'Where are the speakers on the iPhone 16 Pro Max?',
      a: 'The main speaker is behind the grille on the bottom edge, to the right of the USB-C connector, with the microphone holes on the left. The second speaker is the earpiece in the slit above the Dynamic Island.',
    },
    {
      q: 'Can I take the iPhone 16 Pro Max in the shower or the pool?',
      a: 'Apple advises against it. The phone is rated IP68, tested to 6 metres of fresh water for up to 30 minutes, but Apple warns against swimming, bathing, saunas and pressurised water such as showers or jet skiing, and says the resistance can decrease with normal wear.',
    },
    {
      q: 'What should I do if coffee or pool water gets on the iPhone 16 Pro Max?',
      a: 'Apple says to clean the iPhone right away if it touches something other than water, such as soap, lotion or sunscreen, and to wipe it with a soft, lint-free cloth. Then tap the phone against your hand with the connector and speaker grilles facing down, and leave it in a dry place with airflow.',
    },
  ],

  'eject-water-samsung-galaxy-s25': [
    {
      q: 'Where are the speakers on the Galaxy S25?',
      a: 'There are two: a speaker port on the bottom edge next to the USB-C connector, and the earpiece slit above the front camera. Samsung also lists the microphone hole on the bottom frame as a place where water can sit.',
    },
    {
      q: 'Can I take the Galaxy S25 to the beach or the pool?',
      a: 'Samsung says it is not meant for beach or pool use. Its IP68 rating comes from tests in up to 1.5 metres of fresh water for up to 30 minutes, the protection weakens with daily use, and liquid damage is not covered by the standard warranty.',
    },
    {
      q: 'How does Samsung say to get water out of the Galaxy S25?',
      a: 'Unplug any cable, hold the phone upright and shake it gently 5 to 10 times with the USB-C port facing down, then wipe it with a clean, dry, lint-free cloth and let it air dry in a well-ventilated room. After salt water, Samsung says to wash it with fresh water first.',
    },
  ],

  'eject-water-samsung-galaxy-s24-ultra': [
    {
      q: 'Where is the main speaker on the Galaxy S24 Ultra?',
      a: 'On the bottom frame, between the USB-C port and the S Pen slot. The second speaker is the earpiece, in the thin slit where the display glass meets the top of the frame.',
    },
    {
      q: 'What should I do after pool water, sea water or a drink gets on the S24 Ultra?',
      a: 'Samsung recommends rinsing the phone gently in fresh water and patting it dry straight away. For plain fresh water, drying the outside thoroughly with a clean, soft cloth is enough.',
    },
    {
      q: 'What does the water drop icon mean on the Galaxy S24 Ultra?',
      a: 'It is One UI’s “Moisture detected in your charger/USB port” warning. Samsung says to unplug all charging cables and tap the phone gently against your hand 5 to 10 times with the USB-C port and bottom speaker facing down. Do not push cotton swabs or paper into the openings, and do not use a hair dryer.',
    },
  ],

  'eject-water-samsung-galaxy-s22-ultra': [
    {
      q: 'Where are the speakers on the Galaxy S22 Ultra?',
      a: 'The bottom speaker grille sits on the lower frame between the USB-C port and the built-in S Pen. The earpiece slit at the top of the display is the second stereo speaker.',
    },
    {
      q: 'Is the S22 Ultra’s S Pen water resistant too?',
      a: 'Yes. Samsung gives both the phone and its S Pen an IP68 rating, based on fresh-water tests to 1.5 metres for up to 30 minutes.',
    },
    {
      q: 'Does the S22 Ultra stay water resistant as it gets older?',
      a: 'Not fully. Samsung says the water and dust resistance is not permanent and decreases over time with normal wear. It also advises against beach or pool use, and its standard warranty does not cover liquid damage.',
    },
  ],

  'fix-samsung-galaxy-z-fold-6-speaker': [
    {
      q: 'Where are the speakers on the Galaxy Z Fold6?',
      a: 'Its two stereo speakers have grilles on the top and bottom frame rails. Point the bottom rail down first, then turn the phone over for the top one.',
    },
    {
      q: 'How do I charge a Galaxy Z Fold6 that is still drying?',
      a: 'Not with a cable: when One UI shows the water drop icon, cable charging is paused. Samsung says that if you charge wirelessly while it dries, close the phone and centre the back of it on the wireless charging pad.',
    },
    {
      q: 'What should I do if sea water or pool water gets on the Z Fold6?',
      a: 'For salt water, Samsung says to wash the phone with fresh water and then dry it thoroughly with a clean, soft cloth. For the USB port, it suggests wiping it with a dry cloth or gently shaking the phone about 5 to 10 times with the port facing down, without excessive force.',
    },
  ],

  'fix-pixel-8-pro-speaker': [
    {
      q: 'Where are the speakers on the Pixel 8 Pro?',
      a: 'Google’s hardware diagram shows one speaker in the seam above the front camera and one on the bottom edge, to the right of the USB-C port.',
    },
    {
      q: 'Is the Pixel 8 Pro waterproof?',
      a: 'No. Google designs it to meet IP68 when it leaves the factory, but says it is not waterproof and that the protection fades with normal wear, repairs, disassembly and drops. Liquid damage is not covered by Google’s warranty, and chargers, cables and accessories are not water resistant.',
    },
    {
      q: 'What should I do right after my Pixel 8 Pro gets wet?',
      a: 'Google says to take it out of the liquid, turn it off, wipe it with a clean, soft cloth and leave it flat to dry at room temperature. Also, do not push paper towels, toothpicks or cotton swabs into the port or grilles, and do not dry it with heat or in rice.',
    },
  ],

  'fix-pixel-7-speaker': [
    {
      q: 'Is the Pixel 7 waterproof?',
      a: 'No. Google designs it to meet IP68 when it is made, but says it is not waterproof. The protection is reduced or lost through normal wear, repairs, disassembly or damage, and Google’s warranty does not cover liquid damage.',
    },
    {
      q: 'Can I charge a wet Pixel 7 on a wireless charger?',
      a: 'Wait until it is dry. Google’s advice for a wet Pixel is to turn it off, wipe it with a soft cloth and leave it flat to dry at room temperature, so leave charging, by cable or wirelessly, until it has dried thoroughly.',
    },
    {
      q: 'How should I dry a Pixel 7?',
      a: 'Turn it off, wipe it with a soft, clean cloth and leave it flat at room temperature until it is completely dry. Do not use compressed air, a hair dryer or a microwave oven, and do not push cotton swabs into the speaker openings or the USB-C port.',
    },
  ],

  'fix-pixel-7a-speaker': [
    {
      q: 'Is the Pixel 7a as water resistant as the Pixel 7?',
      a: 'No. Google rates the Pixel 7a IP67, a step below the IP68 of the Pixel 7, and says neither phone is waterproof. In both cases the protection decreases with wear, repairs and damage.',
    },
    {
      q: 'Where are the Pixel 7a speakers?',
      a: 'One grille is on the bottom edge beside the USB-C port, and the earpiece speaker is in the narrow slot above the display. The small holes on the top and bottom edges are microphones, not speakers.',
    },
    {
      q: 'Can I use a hair dryer on a wet Pixel 7a?',
      a: 'No. Do not dry a Pixel with a hair dryer, compressed air or a microwave, or by pushing cotton swabs into the ports or grilles. Google’s advice is to turn it off, wipe it, leave it flat at room temperature, and do not charge it by cable or wirelessly until it is dry.',
    },
  ],

  'clean-pixel-buds-pro-2-speaker': [
    {
      q: 'What do IP54 on the earbuds and IPX4 on the case mean?',
      a: 'Google rates the Pixel Buds Pro 2 earbuds IP54, which covers dust and splashes from any angle, such as sweat or light rain. The charging case is IPX4, which covers splashes only. Google says neither is waterproof, so do not submerge them or hold them under a tap.',
    },
    {
      q: 'How do I clean wax off the Pixel Buds Pro 2 mesh?',
      a: 'Google’s cleaning guide says to take off the ear tips and brush the mesh gently in small circles for about 15 seconds with an extra-soft toothbrush lightly dampened with clean water or micellar water. Then blot the earbuds on a paper towel.',
    },
    {
      q: 'How long should Pixel Buds Pro 2 dry before going back in the case?',
      a: 'Google says to let them air dry at room temperature, for up to 2 hours, before you put them back in the charging case. Do not put wet earbuds in the case.',
    },
  ],

  'fix-redmi-13c-speaker': [
    {
      q: 'How many speakers does the Redmi 13C have?',
      a: 'Xiaomi does not say. Its spec page lists a 3.5 mm headphone jack but no speaker layout, and its FAQ only confirms that the phone has a speaker. Look at the edges of your phone for the speaker grille and point that side down while the tone plays.',
    },
    {
      q: 'Can I charge the Redmi 13C while it is damp?',
      a: 'No. Xiaomi says not to charge it while it is wet. Unplug the charger and any wired headphones, wipe the phone with a dry cloth, and let the ports and openings dry fully at room temperature first.',
    },
    {
      q: 'Does the warranty cover water damage on the Redmi 13C?',
      a: 'No. Xiaomi says damage caused by liquids is not covered by the warranty. The Redmi 13C is rated only IP52, which covers light splashes.',
    },
  ],

  'fix-redmi-note-13-speaker': [
    {
      q: 'Where are the two speakers on the Redmi Note 13?',
      a: 'On the Redmi Note 13 (4G), one speaker is on the bottom edge beside the USB-C port and main microphone, and the other is on the top frame next to the 3.5 mm headphone jack and IR blaster. Run the tone with the bottom edge down, then with the top edge down.',
    },
    {
      q: 'Can the Redmi Note 13 go in a pool?',
      a: 'No. Its IP54 rating covers dust and splashes, not submersion. Xiaomi says the phone must not be submerged or exposed to sea water, pool water or drinks, and that the splash protection fades with daily use.',
    },
    {
      q: 'Can I charge the Redmi Note 13 after a splash?',
      a: 'Xiaomi cautions against charging it in wet or humid conditions. Wipe it with a dry, soft cloth and let the speaker grilles, headphone jack and USB-C port air dry completely at room temperature first. Do not use a hair dryer.',
    },
  ],

  'fix-realme-12-pro-plus-speaker': [
    {
      q: 'Where are the speakers on the realme 12 Pro+ 5G?',
      a: 'It has dual stereo speakers: one on the bottom frame next to the USB-C port and one in the earpiece at the top.',
    },
    {
      q: 'Can I rinse the realme 12 Pro+ under the tap?',
      a: 'No. realme warns against submerging it or holding it under running water, because IP65 is a splash rating. If it gets splashed, wipe it dry straight away with a clean, dry cloth.',
    },
    {
      q: 'When can I charge the realme 12 Pro+ after it gets wet?',
      a: 'Only once it is completely dry. realme says never to charge it while damp, and to let it air dry at room temperature in a well-ventilated place. Do not use a hair dryer or cotton buds on the speaker openings.',
    },
  ],

  'fix-motorola-edge-50-ultra-speaker': [
    {
      q: 'Does the motorola edge 50 ultra have a headphone jack where water can collect?',
      a: 'No. It has no 3.5 mm jack, so the USB-C port and the two speaker grilles, one on the bottom edge and one in the earpiece, are the main openings where water can sit.',
    },
    {
      q: 'Can I put a wet edge 50 ultra on a wireless charger?',
      a: 'No. Motorola says not to charge a wet phone at all, either with a cable or on a wireless charging stand.',
    },
    {
      q: 'What if salt water, pool water or a drink gets on the edge 50 ultra?',
      a: 'Motorola says to rinse the area gently with fresh water, dry it thoroughly and let it finish drying naturally somewhere airy. Avoid high heat and hair dryers, and do not push sharp objects or swabs into the openings.',
    },
  ],

  'fix-moto-g84-speaker': [
    {
      q: 'Where are the speakers on the moto g84 5G?',
      a: 'It has stereo speakers: one on the bottom frame beside the USB-C port and one in the top border of the screen. It also has a 3.5 mm headphone jack.',
    },
    {
      q: 'Should I rinse my moto g84 after a spill?',
      a: 'No. The moto g84 is water-repellent, not submersion-rated, so Motorola’s advice is to wipe the liquid off straight away with a soft, dry cloth and let the phone air dry, not to wash it.',
    },
    {
      q: 'Can I plug in a charger or headphones while the moto g84 is wet?',
      a: 'No. Do not connect a charging cable or 3.5 mm headphones while the ports or openings are wet. Let it air dry at room temperature, away from heat sources such as hair dryers, and do not stuff paper towels into the grilles.',
    },
  ],
};

export const getEnglishModelFaqs = (slug: string): readonly DeviceFAQ[] | undefined => ENGLISH_MODEL_FAQS[slug];
