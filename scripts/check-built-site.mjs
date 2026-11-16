import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, parseFragment } from 'parse5';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const SITE_URL = 'https://fixthespeaker.com';
const INTERNAL_HOSTS = new Set(['fixthespeaker.com', 'www.fixthespeaker.com']);
const MAX_HTML_PAGES = 150;

// Exact exceptions only: error utilities in every existing locale, and the existing
// translated About/Contact/Terms utilities intentionally noindexed by src/data/indexing.ts.
// Do not infer exceptions from the current build: new noindex pages must fail.
const NOINDEX_UTILITY_PATHS = new Set([
  '/404', '/500',
  '/de/404', '/de/500',
  '/es/404', '/es/500',
  '/fr/404', '/fr/500',
  '/it/404', '/it/500',
  '/ja/404', '/ja/500',
  '/ko/404', '/ko/500',
  '/pt/404', '/pt/500',
  '/de/about', '/de/contact', '/de/terms',
  '/es/about', '/es/contact', '/es/terms',
  '/fr/about', '/fr/contact', '/fr/terms',
  '/it/about', '/it/contact', '/it/terms',
  '/ja/about', '/ja/contact', '/ja/terms',
  '/ko/about', '/ko/contact', '/ko/terms',
  '/pt/about', '/pt/contact', '/pt/terms',
]);

function listFiles(dir, prefix = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const relative = path.posix.join(prefix, entry.name);
    return entry.isDirectory()
      ? listFiles(path.join(dir, entry.name), relative)
      : entry.isFile() ? [relative] : [];
  }).sort();
}

function pagePath(file) {
  return `/${file}`.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '');
}

function pathname(url) {
  return decodeURIComponent(url.pathname);
}

function policyPath(urlPath) {
  return urlPath.replace(/\/+$/, '') || '/';
}

function isInternal(url) {
  return ['http:', 'https:'].includes(url.protocol) && INTERNAL_HOSTS.has(url.hostname);
}

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
  if (node.content) yield* elements(node.content); // <template> contents
}

function attribute(node, name) {
  return node.attrs.find((attr) => attr.name === name)?.value;
}

function redirectSources(file) {
  return fs.readFileSync(file, 'utf8').split(/\r?\n/).flatMap((line) => {
    const [source, , status] = line.trim().split(/\s+/);
    if (!source || source.startsWith('#') || status !== '301') return [];
    const url = new URL(source, SITE_URL);
    if (!isInternal(url)) return [];
    // Cloudflare sources may contain a splat or a named path segment.
    const pattern = pathname(url).split(/(\*|:[A-Za-z]\w*)/).map((part) => {
      if (part === '*') return '.*';
      if (part.startsWith(':')) return '[^/]+';
      return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('');
    return [new RegExp(`^${pattern}$`)];
  });
}

/** Validate the completed build against the source sitemap and redirect config. */
export function checkBuiltSite({
  distDir = path.join(ROOT, 'dist'),
  publicDir = path.join(ROOT, 'public'),
} = {}) {
  if (!fs.existsSync(distDir)) {
    throw new Error('dist/ directory not found. Run "npm run build" first.');
  }

  const files = listFiles(distDir);
  const htmlFiles = files.filter((file) => /\.html$/i.test(file));
  const builtPaths = new Set(files.map((file) => `/${file}`));
  for (const file of htmlFiles) builtPaths.add(pagePath(file));

  const sitemap = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
  const sitemapPaths = new Set([...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].flatMap((match) => {
    const loc = parseFragment(match[1]).childNodes.map((node) => node.value ?? '').join('');
    const url = new URL(loc);
    return url.origin === SITE_URL ? [policyPath(pathname(url))] : [];
  }));
  const redirects = redirectSources(path.join(publicDir, '_redirects'));
  const errors = new Set();
  if (!htmlFiles.length) errors.add('No built HTML pages found in dist/.');
  if (htmlFiles.length > MAX_HTML_PAGES) {
    errors.add(`Built HTML page count ${htmlFiles.length} exceeds the limit of ${MAX_HTML_PAGES}.`);
  }

  let devicePages = 0;
  let internalLinks = 0;
  let noindexUtilities = 0;
  for (const file of htmlFiles) {
    const route = policyPath(pagePath(file));
    // Include both root devices and devices under one locale prefix (including future locales).
    if (/^\/(?:[^/]+\/)?(?:fix|eject|clean)-[^/]+$/.test(route)) {
      devicePages++;
      if (!sitemapPaths.has(route)) errors.add(`${file}: device page ${route} is missing from public/sitemap.xml.`);
    }

    const nodes = [...elements(parse(fs.readFileSync(path.join(distDir, file), 'utf8'), { scriptingEnabled: false }))];
    const noindex = nodes.some((node) => node.tagName === 'meta'
      && attribute(node, 'name')?.trim().toLowerCase() === 'robots'
      && attribute(node, 'content')?.toLowerCase().split(/[\s,]+/).includes('noindex'));
    if (noindex) {
      if (NOINDEX_UTILITY_PATHS.has(route)) noindexUtilities++;
      else errors.add(`${file}: robots meta contains noindex outside the explicit utility allowlist.`);
    }

    const pageUrl = new URL(SITE_URL);
    pageUrl.pathname = pagePath(file);
    let baseUrl = pageUrl;
    const base = nodes.find((node) => node.tagName === 'base' && attribute(node, 'href') !== undefined);
    try {
      if (base) baseUrl = new URL(attribute(base, 'href'), pageUrl);
    } catch {
      errors.add(`${file}: invalid base href ${JSON.stringify(attribute(base, 'href'))}.`);
    }

    for (const node of nodes) {
      const href = attribute(node, 'href');
      if (node.tagName !== 'a' || href === undefined) continue;
      try {
        const url = new URL(href, baseUrl);
        if (!isInternal(url)) continue;
        internalLinks++;
        const target = pathname(url);
        if (!builtPaths.has(target) && !redirects.some((source) => source.test(target))) {
          errors.add(`${file}: <a href=${JSON.stringify(href)}> resolves to ${target}, which is not built or a configured 301 source.`);
        }
      } catch {
        errors.add(`${file}: invalid anchor href ${JSON.stringify(href)}.`);
      }
    }
  }

  if (errors.size) throw new Error(`Built-site guard failed:\n  ${[...errors].join('\n  ')}`);
  return { htmlPages: htmlFiles.length, devicePages, internalLinks, noindexUtilities };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const result = checkBuiltSite();
    console.log(`Built-site guard passed: ${result.htmlPages}/${MAX_HTML_PAGES} HTML pages, ${result.devicePages} device pages in public/sitemap.xml, ${result.internalLinks} internal links resolved, ${result.noindexUtilities} explicitly allowed noindex utilities.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
