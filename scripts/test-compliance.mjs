import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

if (!fs.existsSync(distDir)) {
  console.error('Error: dist/ directory not found. Please run "npm run build" first.');
  process.exit(1);
}

let errors = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    errors++;
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

// 1. Core pages must have AdSense script
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
assert(indexHtml.includes('pagead2.googlesyndication.com'), 'Homepage includes AdSense verification script');

const hubHtml = fs.readFileSync(path.join(distDir, 'fix-iphone-speaker.html'), 'utf8');
assert(hubHtml.includes('pagead2.googlesyndication.com'), 'Hub page (iPhone) includes AdSense verification script');

// 2. Error pages must NOT have AdSense script (Policy Prohibition)
const err404 = fs.readFileSync(path.join(distDir, '404.html'), 'utf8');
assert(!err404.includes('pagead2.googlesyndication.com'), '404 error page suppresses AdSense script');

const err500 = fs.readFileSync(path.join(distDir, '500.html'), 'utf8');
assert(!err500.includes('pagead2.googlesyndication.com'), '500 error page suppresses AdSense script');

// 3. Unindexed translated pages must NOT have AdSense script
const thinPage = fs.readFileSync(path.join(distDir, 'fr/terms.html'), 'utf8');
assert(!thinPage.includes('pagead2.googlesyndication.com'), 'Unindexed translated page suppresses AdSense script');

// 4. Privacy policy must include partner sites link
const privacyHtml = fs.readFileSync(path.join(distDir, 'privacy.html'), 'utf8');
assert(privacyHtml.includes('<a href="https://policies.google.com/technologies/partner-sites"'), 'Privacy policy contains clickable Google Partner Sites hyperlink tag');

// 5. Tool container must have google-auto-ads-ignore
assert(indexHtml.includes('google-auto-ads-ignore'), 'Speaker tool container includes google-auto-ads-ignore');

// 6. Zero device pages built that are not in the sitemap
const builtHtmlPaths = fs
  .readdirSync(distDir, { recursive: true })
  .filter((f) => f.endsWith('.html'))
  .map((f) => `/${f.replace(/\.html$/, '').replace(/^index$/, '')}`);
const sitemapPaths = [...fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/fixthespeaker\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
const sitemapPathSet = new Set(sitemapPaths);
const devicePages = builtHtmlPaths.filter((p) => /^\/(?:(?:es|ja|fr|de|pt|ko|it)\/)?(?:fix|clean|eject)-/.test(p));
const nonSitemapDevicePages = devicePages.filter((p) => !sitemapPathSet.has(p));
assert(nonSitemapDevicePages.length === 0, `Zero device pages built that are not in the sitemap (found: ${nonSitemapDevicePages.length})`);

// 7. Thin translations (about, terms, contact) are noindexed and ad-free; translated home/privacy are not
const read = (file) => fs.readFileSync(path.join(distDir, file), 'utf8');
const NOINDEX = 'name="robots" content="noindex';
for (const file of ['fr/terms.html', 'ko/about.html', 'it/contact.html']) {
  const html = read(file);
  assert(html.includes(NOINDEX) && !html.includes('pagead2.googlesyndication.com'), `Thin translation ${file} is noindexed and ad-free`);
}
for (const file of ['de.html', 'es/privacy.html']) {
  const html = read(file);
  assert(!html.includes(NOINDEX) && html.includes('pagead2.googlesyndication.com'), `Translated ${file} stays indexable`);
}
assert(!hubHtml.includes('hreflang="de"'), 'English hub does not advertise noindexed translations via hreflang');

// 7b. Allowlisted device pages (src/data/indexable-devices.ts) are indexable and carry the sourced section;
for (const file of [
  'fix-pixel-7-speaker.html',
  'es/fix-motorola-edge-50-ultra-speaker.html',
  'it/fix-iphone-17-speaker.html',
  'fix-iphone-16-pro-max-speaker.html',
  'fix-iphone-15-speaker.html',
  'fix-pixel-7a-speaker.html',
]) {
  const html = read(file);
  assert(!html.includes(NOINDEX) && html.includes('data-device-specific'), `Allowlisted ${file} is indexable with a device-specific section`);
}

// 8. Template text must not leak internal catalogue names
for (const file of ['fix-apple-watch-speaker.html', 'fix-iphone-speaker.html', 'clean-airpods-speaker.html']) {
  assert(!/(AirPods|Apple Watch|Android) Hub|\(All Models\)-/.test(read(file)), `${file} has no leaked template names`);
}

// 9. EEA consent comes from the Google consent message; the site has no own banner or newsletter form
assert(!indexHtml.includes('id="cookie-consent"'), 'Homepage has no custom cookie banner');
assert(!indexHtml.includes('subscribe-form'), 'Homepage has no newsletter form');
assert(/region:\s*\[[^\]]*'DE'/.test(indexHtml) && indexHtml.includes("ad_storage: 'denied'"), 'EEA consent defaults stay denied');

// 10. Unsourced acoustic and marketing claims must not come back (checked in every built page, all languages)
const BANNED_CLAIMS = [
  /resonan/i, /excursion/i, /escursione/i, /surface tension/i, /tensi[oó]n superficial/i, /tension superficielle/i,
  /Oberfl[äa]chenspannung/i, /tens[ãa]o superficial/i, /tensione superficiale/i, /表面張力/, /표면\s?장력/,
  /voice coil/i, /Schwingspule/i, /bobina del transductor/i, /multi-?layer/i, /turbo (dust|sweep)/i, /turbo-sweep/i,
  /barrido turbo/i, /balayage turbo/i, /varredura turbo/i, /sweep turbo/i, /ターボ/, /터보/,
  /crystalli[sz]/i, /cristaliz/i, /cristallis/i, /calibrated/i, /calibr[ée]es? à/i, /engineered to/i,
  /clinically/i, /guaranteed/i, /removes 100%/i, /8–15 kHz/, /2–14 kHz/, /2\.5 ?kHz ?[-–] ?14\.5/, /2[.,]5–14[.,]5/,
  /150\+/, /más de 150/, /plus de 150/, /über 150/, /mais de 150/, /oltre 150/, /150機種/, /150개/,
];
const htmlFilesForClaims = fs.readdirSync(distDir, { recursive: true }).filter((f) => f.endsWith('.html'));
const claimHits = [];
for (const file of htmlFilesForClaims) {
  const html = read(file);
  for (const re of BANNED_CLAIMS) if (re.test(html)) claimHits.push(`${file}: ${re}`);
}
assert(claimHits.length === 0, `No banned claim phrases in built pages (found: ${claimHits.length}${claimHits.length ? `; e.g. ${claimHits.slice(0, 5).join(', ')}` : ''})`);

if (errors > 0) {
  console.error(`\nTest run failed with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log('\nAll AdSense compliance tests passed with 0 errors.');
}
