// After `vite build`: writes dist/<route>/index.html for every page with that page's own
// title, description, canonical URL, structured data and a plain-text summary inside #root.
// Search engines and AI crawlers that do not run JavaScript then still read what each page is
// about. React replaces the summary as soon as the app loads.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { metaFor, routes, siteUrl, structuredData, faqs } from '../src/content/seo.js';
import { findEvent, upcomingEvents, pastEvents } from '../src/content/events.js';

const dist = path.join(process.cwd(), 'dist');
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const summaryFor = (route, meta) => {
  const parts = [`<h1>${esc(meta.title)}</h1>`, `<p>${esc(meta.description)}</p>`];
  const list = (items) => `<ul>${items.map((e) => `<li><a href="/events/${e.slug}">${esc(e.title)}</a>, ${esc(e.when)}, ${esc(e.venue)}</li>`).join('')}</ul>`;
  if (route === '/' || route === '/events') {
    const up = upcomingEvents();
    if (up.length) parts.push('<h2>Upcoming events</h2>', list(up));
    parts.push('<h2>Past events</h2>', list(pastEvents()));
  }
  if (route === '/') parts.push('<h2>Questions</h2>', ...faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`));
  if (route.startsWith('/events/')) {
    const e = findEvent(route.split('/')[2]);
    if (e) parts.push(`<p>${esc(e.when)}, ${esc(e.venue)}. ${esc(e.type)}.</p>`);
  }
  parts.push('<p><a href="/events">Events</a> · <a href="/schools">AI for schools</a> · <a href="/about">About</a> · <a href="/contact">Contact</a></p>');
  return parts.join('');
};

for (const route of routes()) {
  const meta = metaFor(route);
  const url = `${siteUrl}${route}`;
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
    .replace(/(<meta property="og:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
    .replace(/(<meta name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace('</head>', `<script type="application/ld+json" id="ld-json">${JSON.stringify(structuredData(route))}</script>\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${summaryFor(route, meta)}</div>`);

  const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, html, 'utf8');
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes().map((r) => `  <url><loc>${siteUrl}${r}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');
console.log(`prerender-meta: wrote ${routes().length} pages and sitemap.xml`);
