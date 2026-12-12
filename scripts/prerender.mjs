// Pre-render every page to static HTML after `vite build`.
//
// The site is a React app, so without this each page's HTML is only the <head> and an empty
// <div id="root"></div>; crawlers that don't run JavaScript (AI crawlers, many SEO tools, Bing in part)
// saw no content. This renders each route with React's server renderer and writes the markup into the
// page's own dist/**/index.html (the files the SEO plugin in vite.config.ts already writes). In the
// browser, main.tsx then renders the app over it as before, so behaviour doesn't change.
//
// It uses Vite's SSR module loader, so no headless browser is needed and it runs on Vercel.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';

process.env.AURIC_PRERENDER = '1'; // keeps the SEO plugin from rewriting dist when this server closes

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');

const server = await createServer({
  root,
  configFile: resolve(root, 'vite.config.ts'),
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true, include: [] },
});

let ok = 0;
const failed = [];

try {
  const { SOFTWARE } = await server.ssrLoadModule('/src/lib/projects.ts');
  const { CREATIVE_PROJECTS } = await server.ssrLoadModule('/src/lib/creative.ts');
  const { PAGES } = await server.ssrLoadModule('/src/lib/seo.ts');
  const { toAr } = await server.ssrLoadModule('/src/lib/i18n.ts');
  // Arabic pages: point internal links at their /ar version in the HTML itself, as ArabicLinks does in the
  // browser. Crawlers read this HTML first; without it the Arabic case studies were only linked from the
  // sitemap and Google left them unindexed. The language switch (hreflang="en") keeps its English link.
  const arabicLinks = (markup) =>
    markup.replace(/<a\b[^>]*>/g, (tag) =>
      /hreflang="en"/i.test(tag) ? tag : tag.replace(/\bhref="(\/[^"]*)"/, (_, h) => `href="${toAr(h)}"`),
    );
  const paths = [...Object.keys(PAGES), ...SOFTWARE.map((p) => `/work/${p.slug}`), ...CREATIVE_PROJECTS.map((p) => `/work/${p.slug}`)];
  const routes = [...paths, ...paths.map((p) => (p === '/' ? '/ar' : `/ar${p}`))];

  for (const route of routes) {
    const file = resolve(dist, route === '/' ? '' : route.slice(1), 'index.html');
    if (!existsSync(file)) {
      failed.push(`${route} (no html file)`);
      continue;
    }
    try {
      // Fresh modules per route: language and current page are read once, when modules load.
      server.moduleGraph.invalidateAll();
      globalThis.__AURIC_PATH__ = route;
      const { default: App } = await server.ssrLoadModule('/src/App.tsx');
      const rendered = renderToString(React.createElement(App));
      const markup = route === '/ar' || route.startsWith('/ar/') ? arabicLinks(rendered) : rendered;
      const html = readFileSync(file, 'utf-8');
      if (!html.includes('<div id="root"></div>')) {
        failed.push(`${route} (root div not found)`);
        continue;
      }
      writeFileSync(file, html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`));
      ok++;
    } catch (err) {
      failed.push(`${route} (${err?.message?.split('\n')[0]})`);
    }
  }
} finally {
  delete globalThis.__AURIC_PATH__;
  await server.close();
}

console.log(`[prerender] ${ok} pages rendered to HTML`);
if (failed.length) {
  console.error(`[prerender] ${failed.length} failed:\n  ${failed.join('\n  ')}`);
  process.exit(1);
}
