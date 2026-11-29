const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'dist');

const partial = (name) => fs.readFileSync(path.join(SRC, 'partials', `${name}.html`), 'utf8');
const header = partial('header');
const sprite = partial('sprite');
const footer = partial('footer');
const modal = partial('modal');

const listPages = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  const full = path.join(dir, d.name);
  return d.isDirectory() ? listPages(full) : d.name.endsWith('.html') ? [full] : [];
});

const parse = (raw) => {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const meta = {};
  if (m) m[1].split(/\r?\n/).forEach((line) => {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  });
  return { meta, body: m ? raw.slice(m[0].length) : raw };
};

const routeOf = (file) => {
  const rel = path.relative(path.join(SRC, 'pages'), file).replace(/\\/g, '/');
  return '/' + rel.replace(/index\.html$/, '');
};

const withActiveNav = (route) => {
  const isActive = (href) => (href === '/' ? route === '/' : route.startsWith(href));
  return header
    .replace(/<a class="(nav-link|m-row m-top)" href="([^"]+)">/g, (tag, cls, href) => (isActive(href) ? `<a class="${cls} active" href="${href}">` : tag))
    .replace(/<button type="button" class="m-row m-toggle" aria-expanded="false" data-href="([^"]+)">/g, (tag, href) => (isActive(href) ? tag.replace('m-row m-toggle', 'm-row m-toggle current') : tag));
};

const SEO = require('./src/seo');

// Browsers keep CSS/JS for days, so each link carries a hash of the file's contents:
// a changed file gets a new URL and visitors download it right away.
const version = (file) => require('crypto').createHash('md5').update(fs.readFileSync(path.join(ROOT, 'public', file))).digest('hex').slice(0, 8);
const asset = (file) => `/${file}?v=${version(file)}`;

const render = ({ meta, body }, route) => {
  const scripts = ['site.js', ...(meta.scripts ? meta.scripts.split(',').map((s) => s.trim()) : [])];
  const headTags = route === '/404'
    ? `<title>Page not found | Real Result</title>\n  <meta name="robots" content="noindex">`
    : SEO.head(route, meta, body);
  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${headTags}
  <meta name="theme-color" content="#0e2036">
  <link rel="icon" href="/assets/img/mark.png">
  <link rel="apple-touch-icon" href="/assets/img/mark.png">
  <link rel="stylesheet" href="${asset('css/style.css')}">
</head>
<body${meta.bodyClass ? ` class="${meta.bodyClass}"` : ''}>
${sprite}
${withActiveNav(route)}
${body.trim()}

${footer}
${modal}
${scripts.map((s) => `<script src="${asset(`js/${s}`)}"></script>`).join('\n')}
</body>
</html>
`;
};

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'public'), OUT, { recursive: true });

const routes = [];
const write = (route, raw) => {
  routes.push(route);
  const target = path.join(OUT, route, 'index.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, render(parse(raw), route));
};

const pages = listPages(path.join(SRC, 'pages'));
for (const file of pages) {
  const raw = fs.readFileSync(file, 'utf8');
  if (path.basename(file) === '404.html') {
    fs.writeFileSync(path.join(OUT, '404.html'), render(parse(raw), '/404'));
    continue;
  }
  write(routeOf(file), raw);
}

const T = require('./src/templates');
const data = (name) => JSON.parse(fs.readFileSync(path.join(SRC, 'data', `${name}.json`), 'utf8'));
let generated = 0;
for (const [slug, d] of Object.entries(data('services'))) { write(`/services/${slug}/`, T.service(slug, d)); generated++; }
for (const [slug, d] of Object.entries(data('industries'))) { write(`/industries/${slug}/`, T.industry(slug, d)); generated++; }
for (const [slug, d] of Object.entries(data('dm-topics'))) { write(`/digital-marketing/${slug}/`, T.dmTopic(slug, d)); generated++; }
for (const [slug, d] of Object.entries(data('locations'))) { write(`/locations/${slug}/`, T.location(slug, d)); generated++; }

const namakkal = fs.readFileSync(path.join(SRC, 'pages', 'locations', 'namakkal', 'index.html'), 'utf8');
const hero = (badge, h1, lead) => namakkal.replace('<!--BADGE-->', badge).replace('<!--H1-->', h1).replace('<!--LEAD-->', lead);
write('/locations/namakkal/', hero(
  'Rated #1 Digital Marketing Agency in Namakkal &amp; Paramathi Velur',
  'Best Digital Marketing<br><span class="gold-accent grad">Company in Namakkal.</span>',
  "Dominate Google search results, capture verified commercial buyers nationwide, and accelerate your business growth with Tamil Nadu's premier digital marketing &amp; application engineering agency."));
// /digital-marketing-agency-namakkal/ is the Namakkal home page, built from src/pages like any other page.

const reviewUrl = 'https://search.google.com/local/writereview?placeid=ChIJCeVk0hrVqzsRp7foI1ppMUo';
fs.mkdirSync(path.join(OUT, 'review'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'review', 'index.html'), `<!doctype html><meta charset="utf-8"><title>Leave a review</title><meta http-equiv="refresh" content="0; url=${reviewUrl}"><a href="${reviewUrl}">Continue to Google reviews</a>\n`);
fs.writeFileSync(path.join(OUT, '_redirects'), `/review ${reviewUrl} 302\n`);

// Crawl files: robots.txt, sitemap.xml, llms.txt, and host headers.
const today = new Date().toISOString().slice(0, 10);
const priority = (r) => (r === '/' ? '1.0' : /^\/(digital-marketing-agency-namakkal|locations\/(namakkal|paramathi-velur|karur))\/$/.test(r) ? '0.9' : r.split('/').length <= 3 ? '0.8' : '0.6');
const sitemapRoutes = [...new Set(routes)].filter((r) => !SEO.NOT_IN_SITEMAP.has(r)).sort();
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes.map((r) => `  <url><loc>${SEO.ORIGIN}${r}</loc><lastmod>${today}</lastmod><priority>${priority(r)}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SEO.ORIGIN}/sitemap.xml
`);
fs.copyFileSync(path.join(SRC, 'llms.txt'), path.join(OUT, 'llms.txt'));
// The *.pages.dev copies must not compete with realresult.in in search results.
fs.writeFileSync(path.join(OUT, '_headers'), `https://:project.pages.dev/*
  X-Robots-Tag: noindex

https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex
`);

console.log(`Built ${pages.length + generated} page(s) into dist/`);
