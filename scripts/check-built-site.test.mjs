import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { checkBuiltSite } from './check-built-site.mjs';

// Isolated builds keep regression tests from editing real pages or dist/.
function fixture(t, { pages = {}, assets = {}, sitemap = [], redirects = '' } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'built-site-guard-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const distDir = path.join(root, 'dist');
  const publicDir = path.join(root, 'public');
  function write(dir, file, content) {
    const target = path.join(dir, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
  for (const [file, content] of Object.entries({ 'index.html': '', ...pages, ...assets })) write(distDir, file, content);
  write(publicDir, 'sitemap.xml', `<urlset>${sitemap.map((route) => `<url><loc>https://fixthespeaker.com${route}</loc></url>`).join('')}</urlset>`);
  write(publicDir, '_redirects', redirects);
  return { distDir, publicDir, writeDist: (file, content) => write(distDir, file, content) };
}

test('requires root and localized device pages in the source sitemap, even if the copied sitemap lists them', (t) => {
  const build = fixture(t, {
    pages: {
      'fix-missing.html': '',
      'es/eject-missing.html': '',
      'en/clean-missing.html': '',
      'pl/fix-missing/index.html': '',
    },
    redirects: '/fix-missing / 301\n', // A redirect does not exempt a built device from the sitemap.
  });
  build.writeDist('sitemap.xml', '<urlset><url><loc>https://fixthespeaker.com/fix-missing</loc></url></urlset>');
  assert.throws(() => checkBuiltSite(build), (error) => {
    for (const route of ['/fix-missing', '/es/eject-missing', '/en/clean-missing', '/pl/fix-missing']) {
      assert.ok(error.message.includes(`device page ${route} is missing from public/sitemap.xml`));
    }
    return true;
  });
});

test('accepts device URLs listed in public/sitemap.xml without relying on a copied sitemap', (t) => {
  const build = fixture(t, {
    pages: { 'fix-listed.html': '', 'es/eject-listed.html': '', 'pt/clean-listed/index.html': '' },
    sitemap: ['/fix-listed', '/es/eject-listed', '/pt/clean-listed/'],
  });
  assert.equal(checkBuiltSite(build).devicePages, 3);
});

test('rejects noindex across attribute order, case, quoting and comma-separated directives', (t) => {
  const build = fixture(t, {
    pages: {
      'ordinary.html': '<meta name="robots" content="noindex">',
      'es/ordinary.html': "<META CONTENT='follow, NOINDEX' NAME='ROBOTS'>",
      'new-utility.html': '<meta content=noindex name=robots>',
    },
  });
  assert.throws(() => checkBuiltSite(build), (error) => {
    for (const file of ['ordinary.html', 'es/ordinary.html', 'new-utility.html']) {
      assert.ok(error.message.includes(`${file}: robots meta contains noindex`));
    }
    return true;
  });
});

test('allows explicitly listed current utilities without allowing arbitrary locale or error paths', (t) => {
  const noindex = '<meta name="robots" content="noindex, nofollow">';
  const build = fixture(t, {
    pages: { '404.html': noindex, '500.html': noindex, 'es/404.html': noindex, 'fr/terms.html': noindex, 'ko/about.html': noindex, 'it/contact.html': noindex },
  });
  assert.equal(checkBuiltSite(build).noindexUtilities, 6);
  build.writeDist('pl/404.html', noindex);
  build.writeDist('error.html', noindex);
  assert.throws(() => checkBuiltSite(build), /pl\/404\.html: robots meta contains noindex/);
  assert.throws(() => checkBuiltSite(build), /error\.html: robots meta contains noindex/);
});

test('resolves relative, absolute, encoded, fragment and query links, built assets and directory indexes', (t) => {
  const build = fixture(t, {
    pages: {
      'index.html': `<a href="">self</a><a href="#tool">tool</a><a href="?lang=en">query</a>
        <a href="about?x=1&amp;y=2#section">relative</a><a href="/&#97;bout">entity</a>
        <a href="/about.html">HTML file</a><a href="/%61bout">encoded</a>
        <a href="https://fixthespeaker.com/about">absolute</a><a href="//fixthespeaker.com/about">protocol relative</a>
        <a href="http://fixthespeaker.com/about">HTTP</a><a href="https://www.fixthespeaker.com/about">www</a>
        <a href="/assets/guide.pdf?download=1">asset</a><a href="/docs/">directory</a>
        <A TITLE="1 > 0" HREF=/about>unquoted</A><noscript><a href="/about">fallback</a></noscript>
        <a href="https://example.com/not-built">external</a><a href="mailto:help@example.com">mail</a><a href="tel:123">phone</a>`,
      'about.html': '',
      'guides/page.html': '<a href="../about#section">parent</a><a href="sibling?x=1">sibling</a>',
      'guides/sibling.html': '',
      'docs/index.html': '<a href="../about">parent</a>',
    },
    assets: { 'assets/guide.pdf': 'PDF' },
  });
  assert.ok(checkBuiltSite(build).internalLinks > 0);
});

test('rejects missing internal targets and non-301 redirects with source-page diagnostics', (t) => {
  const build = fixture(t, {
    pages: {
      'guides/page.html': `<a href="../missing?x=1#section">relative</a>
        <a href="https://fixthespeaker.com/absolute-missing">absolute</a>
        <a href="/temporary">temporary</a><a href="/retired-extra">partial match</a>
        <a href="/missing.pdf">asset</a><noscript><a href="/fallback-missing">fallback</a></noscript>`,
    },
    redirects: '# /missing / 301\n/temporary / 302\n/retired / 301\n',
  });
  assert.throws(() => checkBuiltSite(build), (error) => {
    for (const target of ['/missing', '/absolute-missing', '/temporary', '/retired-extra', '/missing.pdf', '/fallback-missing']) {
      assert.ok(error.message.includes(`resolves to ${target}, which is not built or a configured 301 source`));
    }
    assert.ok(error.message.includes('guides/page.html: <a href="../missing?x=1#section">'));
    return true;
  });
});

test('accepts exact, splat and placeholder 301 sources from the source redirect config', (t) => {
  const build = fixture(t, {
    pages: { 'index.html': '<a href="/retired?x=1#tool">exact</a><a href="/old/nested/path">splat</a><a href="/legacy/es/retired">placeholder</a>' },
    redirects: '/retired / 301\n/old/* / 301\n/legacy/:locale/retired / 301\n',
  });
  assert.equal(checkBuiltSite(build).internalLinks, 3);
});

test('ignores apparent tags in comments and raw text while checking template links and base URLs', (t) => {
  const build = fixture(t, {
    pages: {
      'index.html': `<!-- <a href="/fake"><meta name="robots" content="noindex"> -->
        <script>const html = '<a href="/fake"><meta name="robots" content="noindex">';</script>
        <style>/* <a href="/fake"> */</style><textarea><a href="/fake"></textarea>
        <template><a href="/about">template</a></template>`,
      'about.html': '',
      'base.html': '<base href="/nested/"><a href="target">relative</a>',
      'nested/target.html': '',
    },
  });
  assert.equal(checkBuiltSite(build).internalLinks, 2);
  build.writeDist('base.html', '<base href="/nested/"><a href="missing">relative</a>');
  assert.throws(() => checkBuiltSite(build), /resolves to \/nested\/missing/);
  build.writeDist('base.html', '<template><a href="/template-missing">missing</a></template>');
  assert.throws(() => checkBuiltSite(build), /resolves to \/template-missing/);
});

test('permits exactly 150 HTML pages and rejects 151, including nested pages', (t) => {
  const pages = Object.fromEntries(Array.from({ length: 149 }, (_, i) => [`nested/page-${i}.html`, '']));
  const build = fixture(t, { pages, assets: { 'asset.txt': '' } });
  assert.equal(checkBuiltSite(build).htmlPages, 150);
  build.writeDist('nested/overflow.html', '');
  assert.throws(() => checkBuiltSite(build), /Built HTML page count 151 exceeds the limit of 150/);
});

test('fails when there is no build to inspect', (t) => {
  const build = fixture(t);
  assert.throws(() => checkBuiltSite({ ...build, distDir: path.join(build.distDir, 'missing') }), /directory not found/);
  const emptyDist = path.join(build.distDir, 'empty');
  fs.mkdirSync(emptyDist);
  assert.throws(() => checkBuiltSite({ ...build, distDir: emptyDist }), /No built HTML pages found/);
});
