// Checks the built site (run `npm run build` first):  npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SITE = 'https://auric404.me';

function pages(dir = dist, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== 'assets' && name !== 'fonts') pages(p, out);
    } else if (name === 'index.html' || name === '404.html') out.push(p);
  }
  return out;
}
const read = (p) => readFileSync(p, 'utf8');
const tag = (html, re) => (html.match(re) || [])[1];

const files = pages();
const routes = files.filter((f) => !f.endsWith('404.html'));

test('the build produced every page', () => {
  assert.ok(routes.length >= 36, `only ${routes.length} pages`);
  assert.ok(existsSync(join(dist, '404.html')), '404.html missing');
  assert.ok(existsSync(join(dist, 'sitemap.xml')), 'sitemap.xml missing');
});

test('every page has its own title and description', () => {
  const titles = new Set();
  const descs = new Set();
  for (const f of routes) {
    const html = read(f);
    const title = tag(html, /<title>([^<]+)<\/title>/);
    const desc = tag(html, /<meta name="description" content="([^"]+)"/);
    assert.ok(title, `${f}: no title`);
    assert.ok(desc, `${f}: no description`);
    assert.ok(!titles.has(title), `${f}: duplicate title "${title}"`);
    assert.ok(!descs.has(desc), `${f}: duplicate description`);
    titles.add(title);
    descs.add(desc);
  }
});

test('every description is 110–165 characters', () => {
  // Long enough to say something specific, short enough that Google rarely cuts it off.
  const decode = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
  for (const f of routes) {
    const desc = decode(tag(read(f), /<meta name="description" content="([^"]+)"/) || '');
    const n = [...desc].length;
    assert.ok(n >= 110 && n <= 165, `${f}: description is ${n} characters`);
  }
});

test('canonical, share tags and language point at the live domain', () => {
  for (const f of routes) {
    const html = read(f);
    assert.match(tag(html, /<link rel="canonical" href="([^"]+)"/) || '', new RegExp('^' + SITE), `${f}: canonical`);
    assert.match(tag(html, /<meta property="og:image" content="([^"]+)"/) || '', new RegExp('^' + SITE), `${f}: og:image`);
    assert.ok(!html.includes('auric-navy.vercel.app'), `${f}: old domain`);
    assert.ok(html.includes('hreflang'), `${f}: hreflang`);
  }
});

test('every page has exactly one <h1>', () => {
  // Pages often render a desktop and a phone layout; hiding one with CSS doesn't remove it from the HTML.
  for (const f of routes) {
    const count = (read(f).match(/<h1[\s>]/g) || []).length;
    assert.equal(count, 1, `${f}: ${count} <h1> elements`);
  }
});

test('Arabic pages link to Arabic pages in the HTML itself', () => {
  // Crawlers read the pre-rendered HTML first. Links that only become /ar/... once JavaScript runs left the
  // Arabic case studies unlinked, and Google didn't index them.
  const ar = routes.filter((f) => /^[\\/]?ar[\\/]/.test(f.slice(dist.length)));
  assert.ok(ar.length >= 18, `only ${ar.length} Arabic pages`);
  for (const f of ar) {
    for (const [tag] of read(f).matchAll(/<a\b[^>]*>/g)) {
      if (/hreflang="en"/i.test(tag)) {
        // The language switch must stay English, or Arabic readers can't leave Arabic.
        assert.doesNotMatch((tag.match(/\bhref="([^"]*)"/) || [])[1] || '', /^\/ar([/?#]|$)/, `${f}: EN switch points at Arabic`);
        continue;
      }
      const h = (tag.match(/\bhref="([^"]*)"/) || [])[1];
      if (h && h.startsWith('/') && !h.startsWith('//')) assert.match(h, /^\/ar([/?#]|$)/, `${f}: links to ${h}`);
    }
  }
  const work = read(join(dist, 'ar', 'work', 'index.html'));
  const slugs = readdirSync(join(dist, 'work')).filter((d) => existsSync(join(dist, 'work', d, 'index.html')));
  for (const s of slugs) assert.ok(work.includes(`href="/ar/work/${s}"`), `/ar/work does not link /ar/work/${s}`);
});

test('the 404 page is not indexable', () => {
  assert.match(read(join(dist, '404.html')), /noindex/);
});

test('the sitemap lists every indexable page', () => {
  const xml = read(join(dist, 'sitemap.xml'));
  const count = (xml.match(/<loc>/g) || []).length;
  assert.ok(count >= 36, `sitemap has ${count} entries`);
  assert.ok(xml.includes(`${SITE}/work`), 'missing /work');
  // A build date on every entry is noise search engines learn to ignore; leave <lastmod> out.
  assert.ok(!xml.includes('<lastmod>'), 'sitemap should not carry <lastmod>');
});

test('every page links the web app manifest, and its icons exist', () => {
  for (const f of routes) assert.ok(read(f).includes('rel="manifest"'), `${f}: manifest link`);
  const m = JSON.parse(read(join(dist, 'site.webmanifest')));
  for (const icon of m.icons) assert.ok(existsSync(join(dist, icon.src)), `missing ${icon.src}`);
});

test('vercel.json sends security headers, long caching and the host redirects', () => {
  const v = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  const all = v.headers.find((h) => h.source === '/(.*)').headers.map((h) => h.key);
  for (const k of ['X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy']) assert.ok(all.includes(k), k);
  const cache = (src) => v.headers.find((h) => h.source === src)?.headers[0].value || '';
  assert.match(cache('/assets/(.*)'), /immutable/);
  // Old and alternate hosts must permanently redirect every path to the live domain, so search engines
  // never index a second copy of the site.
  for (const host of ['www.auric404.me', 'auric-navy.vercel.app']) {
    const r = v.redirects.find((x) => x.has?.some((h) => h.type === 'host' && h.value === host));
    assert.ok(r, `no redirect for ${host}`);
    assert.equal(r.source, '/:path(.*)', `${host}: must match every path`);
    assert.equal(r.destination, `${SITE}/:path`, `${host}: must keep the path`);
    assert.equal(r.permanent, true, `${host}: must be permanent`);
  }
  // /index.html and /work/index.html are the same pages as / and /work: redirect, don't serve twice.
  for (const source of ['/index.html', '/:path(.*)/index.html']) {
    assert.ok(v.redirects.some((r) => r.source === source && r.permanent), `no redirect for ${source}`);
  }
  // Long caching is for media only. An HTML page cached for days would hide a new deploy from returning visitors.
  const paths = routes.map((f) => '/' + f.slice(dist.length).replace(/\\/g, '/').replace(/^\//, '').replace(/\/?index\.html$/, ''));
  for (const h of v.headers) {
    const maxAge = Number((h.headers.find((x) => x.key === 'Cache-Control')?.value.match(/max-age=(\d+)/) || [])[1] || 0);
    if (!maxAge) continue;
    const re = new RegExp('^' + h.source + '$');
    for (const p of paths) assert.ok(!re.test(p), `${h.source} caches the page ${p} for ${maxAge}s`);
  }
});

test('the home page shows its showreel cover without waiting for scripts', () => {
  for (const f of [join(dist, 'index.html'), join(dist, 'ar', 'index.html')]) {
    const html = read(f);
    const preloads = [...html.matchAll(/<link rel="preload" as="image" href="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(preloads.length, 2, `${f}: one cover per layout`);
    for (const p of preloads) {
      assert.ok(existsSync(join(dist, p)), `${p} is missing`);
      // A preload the page doesn't use is a wasted download.
      assert.ok(html.includes(`url(${p})`), `${f}: ${p} is preloaded but not painted from the HTML`);
    }
  }
});
