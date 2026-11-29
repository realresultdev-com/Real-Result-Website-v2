// SEO layer: per-page titles/descriptions, canonical URLs, Open Graph and JSON-LD.
const ORIGIN = 'https://realresult.in';

const MAPS = 'https://www.google.com/maps/place/Real+Result+Marketing/@11.1112024,78.0010096,17z/data=!3m1!4b1!4m6!3m5!1s0x3babd5a621e9d483:0x7610d4ed000d0c45!8m2!3d11.1111972!4d78.0058805!16s%2Fg%2F11p1gkwbj4';

const SAME_AS = [
  'https://www.linkedin.com/in/real-result-50445a442/',
  'https://www.instagram.com/real_result_/',
  'https://www.youtube.com/channel/UCicDHwdRdTSOdJSwpFXkuSg',
  'https://x.com/RealResult_in',
  'https://www.facebook.com/people/Real-Result-Marketing-Digital-Ads-Expert/61585261640135/',
  MAPS,
];

const CITIES = ['Namakkal', 'Paramathi Velur', 'Karur', 'Erode', 'Salem', 'Coimbatore', 'Tiruchengode', 'Rasipuram'];

// Routes whose title/description should not come from the page itself.
const PAGES = {
  '/': {
    title: 'Real Result | Digital Marketing & App Development, Namakkal',
    description: 'Real Result is a digital marketing and app development agency in Paramathi Velur, Namakkal, serving Namakkal, Karur and Tamil Nadu with SEO, ads, websites and apps.',
  },
  '/about/': {
    title: 'About Real Result | Digital Agency in Paramathi Velur, Namakkal',
    description: 'Real Result (Real Result Marketing) is a digital marketing, website and app development agency with its registered office in Paramathi Velur, Namakkal, Tamil Nadu.',
  },
  '/contact/': {
    title: 'Contact Real Result | Paramathi Velur, Namakkal | 81110 33390',
    description: 'Call or WhatsApp +91 81110 33390, email realresult.dev@gmail.com, or visit Real Result in Paramathi Velur, Namakkal District, Tamil Nadu 638182.',
  },
  '/digital-marketing/': {
    title: 'Digital Marketing Agency in Namakkal & Karur | Real Result',
    description: 'SEO, Google Ads, Meta ads, Google Maps ranking and social media marketing for businesses in Namakkal, Paramathi Velur, Karur and across Tamil Nadu.',
  },
  '/application-development/': {
    title: 'App Development Company in Namakkal & Karur | Real Result',
    description: 'Android, iOS and web app development in Namakkal, Paramathi Velur and Karur. Real Result builds mobile apps, business software and dashboards you fully own.',
  },
  '/services/': {
    title: 'Websites, Apps, Branding & Marketing Services | Real Result',
    description: 'Website design, mobile apps, e-commerce, branding, video and performance marketing from Real Result, a digital agency in Paramathi Velur, Namakkal.',
  },
  '/industries/': {
    title: 'Industries We Serve | Digital Marketing by Real Result',
    description: 'Digital marketing, websites and software for healthcare, real estate, education, ecommerce, finance, automotive and more across Namakkal, Karur and Tamil Nadu.',
  },
  '/portfolio/': {
    title: 'Portfolio | Websites, Apps & Campaigns by Real Result',
    description: 'Live websites, web applications, enterprise systems and marketing campaigns that Real Result has built for businesses across Tamil Nadu.',
  },
  // Namakkal home page: the main target for "best digital marketing agency / app development in Namakkal".
  '/digital-marketing-agency-namakkal/': {
    title: 'Best Digital Marketing Agency in Namakkal | Real Result',
    description: 'Real Result is a digital marketing and app development agency for Namakkal: Google Maps and SEO, Google and Meta ads, websites, mobile apps and business software.',
  },
  // Office page: supports the Namakkal home instead of competing with it for the same query.
  '/locations/namakkal/': {
    title: 'Digital Marketing Services in Namakkal District | Real Result',
    description: 'SEO, Google Maps ranking, ads, websites and software for businesses across Namakkal District, from Tiruchengode and Rasipuram to our Paramathi Velur office.',
  },
  '/locations/paramathi-velur/': {
    title: 'Digital Marketing Agency in Paramathi Velur | Real Result',
    description: 'Real Result has its registered office in Paramathi Velur. Local SEO, Google Maps ranking, Google and Meta ads, websites and apps for Paramathi Velur businesses.',
  },
  '/locations/karur/': {
    title: 'Digital Marketing & App Development in Karur | Real Result',
    description: 'SEO, Google Maps ranking, Google and Meta ads, websites and mobile apps for Karur businesses, from Real Result in nearby Paramathi Velur, Namakkal District.',
  },
  '/locations/erode/': { title: 'Digital Marketing Agency in Erode | Real Result' },
  '/locations/salem/': { title: 'Digital Marketing Agency in Salem | Real Result' },
  '/locations/coimbatore/': { title: 'Digital Marketing & Software Company in Coimbatore | Real Result' },
  '/locations/tamil-nadu/': { title: 'Digital Marketing Agency in Tamil Nadu | Real Result' },

  // Marketing topic pages: local titles (descriptions come from each page's intro).
  '/digital-marketing/seo/': { title: 'SEO Services in Namakkal & Karur | Real Result' },
  '/digital-marketing/local-seo/': { title: 'Google Maps Ranking in Namakkal & Karur | Real Result' },
  '/digital-marketing/google-ads/': { title: 'Google Ads Management in Namakkal & Karur | Real Result' },
  '/digital-marketing/social-media-marketing/': { title: 'Social Media Marketing in Namakkal & Karur | Real Result' },
  '/digital-marketing/content-marketing/': { title: 'Content Writing Services in Namakkal | Real Result' },
  '/digital-marketing/geo/': { title: 'Get Your Business Into ChatGPT & AI Search | Real Result' },
  '/digital-marketing/aio/': { title: "Show Up in Google's AI Answers | Real Result" },
  '/digital-marketing/conversion-rate-optimization/': { title: 'Get More Enquiries From Your Website | Real Result' },

  // Service pages that target "app development" and "website design" near our area.
  '/services/mobile-app-development/': { title: 'Mobile App Development in Namakkal & Karur | Real Result' },
  '/services/website-design/': { title: 'Website Design in Namakkal & Karur | Real Result' },
  '/services/ecommerce-platforms/': { title: 'Ecommerce Website Development in Tamil Nadu | Real Result' },
};

// Routes left out of the sitemap (redirects or pages that canonicalise elsewhere).
const NOT_IN_SITEMAP = new Set(['/review/']);

const decode = (s) => s
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&mdash;/g, '—').replace(/&ndash;/g, '–')
  .replace(/\s+/g, ' ').trim();

// Escapes text for HTML, leaving entities that are already escaped (e.g. "&amp;") alone.
const attr = (s) => s.replace(/&(?!(?:[a-z]+|#\d+);)/gi, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const clip = (s, max = 158) => {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s—–-]+$/, '') + '…';
};

// Fallback description: the first paragraph that follows the page's <h1>.
const autoDescription = (body) => {
  const afterH1 = body.split(/<\/h1>/i)[1] || body;
  const p = afterH1.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  return p ? clip(decode(p[1])) : '';
};

const organization = {
  '@type': 'ProfessionalService',
  '@id': `${ORIGIN}/#organization`,
  name: 'Real Result',
  alternateName: ['Real Result Marketing', 'RealResult', 'realresult.in'],
  description: 'Digital marketing, website and mobile app development agency in Paramathi Velur, Namakkal District, Tamil Nadu.',
  url: `${ORIGIN}/`,
  logo: { '@type': 'ImageObject', url: `${ORIGIN}/assets/img/logo.jpeg`, width: 1038, height: 884 },
  image: `${ORIGIN}/assets/img/logo.jpeg`,
  telephone: '+91-81110-33390',
  email: 'realresult.dev@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '12/32, High School Building',
    addressLocality: 'Paramathi Velur',
    addressRegion: 'Tamil Nadu',
    postalCode: '638182',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 11.1111972, longitude: 78.0058805 },
  hasMap: MAPS,
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '18:30',
  }],
  areaServed: [...CITIES.map((name) => ({ '@type': 'City', name })), { '@type': 'State', name: 'Tamil Nadu' }],
  knowsAbout: ['Digital marketing', 'Search engine optimization', 'Local SEO', 'Google Ads', 'Meta ads', 'Social media marketing', 'Website design', 'Mobile app development', 'Custom software development', 'Branding'],
  sameAs: SAME_AS,
};

const website = {
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  url: `${ORIGIN}/`,
  name: 'Real Result',
  alternateName: ['Real Result Marketing', 'RealResult'],
  inLanguage: 'en-IN',
  publisher: { '@id': `${ORIGIN}/#organization` },
};

const breadcrumbs = (body, url) => {
  const nav = body.match(/<nav class="crumbs"[\s\S]*?<\/nav>/);
  if (!nav) return null;
  const items = [{ name: 'Home', item: `${ORIGIN}/` }];
  for (const m of nav[0].matchAll(/<a href="([^"]+)">([^<]+)<\/a>|<span>([^<]+)<\/span>/g)) {
    if (m[1] === '/') continue; // Home is already the first item.
    if (m[1]) items.push({ name: decode(m[2]), item: ORIGIN + m[1] });
    else items.push({ name: decode(m[3]), item: url });
  }
  if (items.length < 2) return null;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.item })),
  };
};

const faqPage = (body, url) => {
  const qa = [...body.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)]
    .map((m) => ({ q: decode(m[1]), a: decode(m[2]) }));
  if (qa.length < 2) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: qa.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
};

// Returns the <head> tags for one page.
const head = (route, meta, body) => {
  const page = PAGES[route] || {};
  const title = page.title || meta.title || 'Real Result';
  const description = page.description || meta.description || autoDescription(body);
  const url = ORIGIN + route;
  const canonical = ORIGIN + (page.canonical || route);
  const image = `${ORIGIN}/assets/img/logo.jpeg`;

  const graph = [organization];
  if (route === '/') graph.push(website);
  graph.push({
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    ...(description && { description }),
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${ORIGIN}/#website` },
    about: { '@id': `${ORIGIN}/#organization` },
  });
  const crumbs = breadcrumbs(body, url);
  if (crumbs) graph.push(crumbs);
  const faq = faqPage(body, url);
  if (faq) graph.push(faq);
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

  return [
    `<title>${attr(title)}</title>`,
    description && `<meta name="description" content="${attr(description)}">`,
    `<link rel="canonical" href="${canonical}">`,
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Real Result">',
    '<meta property="og:locale" content="en_IN">',
    `<meta property="og:title" content="${attr(title)}">`,
    description && `<meta property="og:description" content="${attr(description)}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta name="twitter:card" content="summary">',
    '<meta name="twitter:site" content="@RealResult_in">',
    `<script type="application/ld+json">${json}</script>`,
  ].filter(Boolean).join('\n  ');
};

module.exports = { ORIGIN, head, NOT_IN_SITEMAP, SAME_AS, MAPS };
