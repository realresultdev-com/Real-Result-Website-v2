const photoSrc = (id) => `/assets/img/photos/${id}.jpg`;

const appHero = $('#appHero');
appHero.querySelector('.ah-toggle').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  appHero.querySelectorAll('.ah-toggle button').forEach((b) => b.classList.toggle('on', b === btn));
  appHero.dataset.mode = btn.dataset.mode;
});

const svgIcon = (d) => `<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${d}"/></svg>`;
const ICONS = {
  phone: svgIcon('M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5zM11 18h2'),
  globe: '<svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></g></svg>',
  server: svgIcon('M5 4h14a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM5 14h14a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM8 7h.01M8 17h.01'),
  cloud: svgIcon('M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z'),
  chat: svgIcon('M4 5h16v11H9l-5 4z'),
  shield: svgIcon('M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6z'),
  db: svgIcon('M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3'),
  apple: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.7-2c-1.6-.2-3.1.9-3.9.9s-2-.9-3.4-.9a5 5 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.6s1.7-.8 3.2-.8 1.9.8 3.2.8 2.2-1.3 3-2.5a10.6 10.6 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.2-4.2zM13.9 5c.7-.8 1.2-2 1-3.1a4.4 4.4 0 0 0-2.9 1.5 4.1 4.1 0 0 0-1 3c1.1.1 2.2-.6 2.9-1.4z"/></svg>',
  lock: svgIcon('M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4'),
  key: svgIcon('M15 7a4 4 0 1 1-3.4 6.1L4 20.6V17h3v-3h3l1.6-1.6A4 4 0 0 1 15 7zM16 10h.01'),
  users: svgIcon('M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8'),
  check: svgIcon('m5 12 5 5L20 7'),
  receipt: svgIcon('M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6'),
};

const software = [
  { tab: 'Mobile Apps', icon: 'phone', image: '1512941937669-90a1b58e7e9c',
    title: 'Custom iPhone & Android apps built for your business',
    desc: 'We design and build easy-to-use mobile apps, test them on all devices, and handle publishing on Google Play Store and Apple App Store.',
    items: ['Publishing on Google Play Store & Apple App Store included', 'UPI, card payments & instant WhatsApp notifications', '100% full source code ownership handed over to you'], cta: 'Build a Mobile App' },
  { tab: 'Websites & Portals', icon: 'globe', image: '1460925895917-afdab827c52f',
    title: 'Fast business websites and custom web portals',
    desc: 'We create clean, modern websites that load instantly on mobile phones and computers to help you get more customer inquiries.',
    items: ['Loads in under 1 second on mobile phones & 4G/5G', 'Direct WhatsApp chat and lead inquiry forms', 'Easy admin panel so your team can update content anytime'], cta: 'Build a Website' },
  { tab: 'Billing & ERP', icon: 'server', image: 'warehouse',
    title: 'Software for your factory, warehouse, and billing',
    desc: 'Replace confusing Excel sheets with a simple software system that tracks your stock, customer orders, worker shifts, and GST bills in one place.',
    items: ['Live warehouse stock tracking with low-inventory alerts', '1-click GST invoices, purchase orders & ledger reports', 'Works smoothly on desktop, tablets, and mobile phones'], cta: 'Build Custom ERP' },
  { tab: 'SaaS Software', icon: 'cloud', image: '1551288049-bebda4e38f71',
    title: 'Turn your business idea into a software subscription',
    desc: 'We build complete online software where your customers can sign up, create accounts, and pay monthly or annual subscriptions automatically.',
    items: ['Automated monthly and yearly subscription billing', 'Separate secure accounts for every business customer', 'Admin dashboard to track active users and revenue'], cta: 'Launch a SaaS Product' },
  { tab: 'WhatsApp & AI', icon: 'chat', image: '1677442136019-21780ecad995',
    title: 'Automate customer replies 24/7 on WhatsApp',
    desc: 'Set up smart WhatsApp assistants that answer customer questions instantly, take orders, and send updates even when your office is closed.',
    items: ['Instant 24/7 automatic answers for common customer questions', 'Automatic bill & document scanning with zero manual typing', 'Smooth handoff to your staff whenever a customer asks'], cta: 'Automate on WhatsApp' },
  { tab: 'Cloud & Security', icon: 'shield', image: '1558494949-ef010cbdcc31',
    title: 'Secure cloud hosting with automatic daily backups',
    desc: 'We host your apps on secure Amazon AWS and Google Cloud servers so your software is always fast, protected from crashes, and never loses data.',
    items: ['99.9% uptime so your apps and website never go down', 'Automatic daily backups for complete safety of your data', 'Free SSL security certificate and DDoS hacker protection'], cta: 'Setup Cloud Hosting' },
];

const swTabs = $('#swTabs');
const swPanel = $('#swPanel');
swTabs.innerHTML = software.map((s, i) => `<button type="button" class="${i === 0 ? 'on' : ''}" data-i="${i}">${ICONS[s.icon]}<span>${esc(s.tab)}</span></button>`).join('');
const renderSoftware = (i) => {
  const s = software[i];
  swPanel.innerHTML = `
    <div class="sw-media"><img src="${photoSrc(s.image)}" alt="${esc(s.tab)}"></div>
    <div class="sw-copy">
      <div><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></div>
      <ul>${s.items.map((t) => `<li><i></i><span>${esc(t)}</span></li>`).join('')}</ul>
      <div class="sw-cta"><button type="button" data-consult>${esc(s.cta)}</button></div>
    </div>`;
};
swTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  swTabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === btn));
  renderSoftware(+btn.dataset.i);
});
renderSoftware(0);

const row = (label, value, icon, valueCls = '') => `<div class="sd-row${icon ? ' tall' : ''}"><span class="l">${icon ? ICONS[icon] : ''}<span>${label}</span></span><span class="v ${valueCls}">${value}</span></div>`;
const plain = (label, value) => `<div class="sd-row"><span class="l"><span>${label}</span></span><span class="v strong">${value}</span></div>`;
const head = (t, n) => `<div class="sd-head"><b>${t}</b><span>Standard ${n}</span></div>`;
const tile = (icon, small, big) => `<div class="sd-tile"><i>${ICONS[icon]}</i><div><small>${small}</small><b>${big}</b></div></div>`;
const foot = (label, value) => `<div class="sd-foot"><span>${label}</span><b>${value}</b></div>`;
const standards = [
  `<div>${head('Active Protection', '01')}${tile('shield', 'Security Protocol', 'Bank-Grade Security')}
    <div class="sd-rows">${row('AES-256 Encryption', 'At rest', 'lock')}${row('TLS 1.3 Transport', 'In transit', 'key')}${row('Role-Based Access', 'Verified', 'users', 'green')}</div></div>
    ${foot('Vulnerability Audits', '0 Critical Issues')}`,
  `<div>${head('Global Edge Cache', '02')}<div class="sd-box"><small>Average Response Time</small><div class="sd-big"><strong>38ms</strong><span>(&lt;100ms SLA target)</span></div></div>
    <div class="sd-rows tight">${plain('Redis cache hit rate', '99.4%')}${plain('Connection pooling', 'Warm &amp; Ready')}${plain('Database indexing', 'Optimized')}</div></div>
    ${foot('Content Delivery', 'Cloudflare Enterprise')}`,
  `<div>${head('Multi-Tenant Cloud', '03')}${tile('cloud', 'Cloud Architecture', 'Tenant Isolation')}
    <div class="sd-box ws"><small>Isolated Database Workspace</small><code>app.company-tenant.com</code><div class="sd-kv"><span>Auto-provisioning:</span><b>&lt; 2.5s</b></div></div>
    <div class="sd-row sd-dom"><span class="l"><span>Custom Domains:</span></span><span class="v mid">Auto SSL Managed</span></div></div>
    ${foot('Data Isolation', '100% Guarded')}`,
  `<div>${head('Code Ownership', '04')}<div class="sd-box center"><i class="sd-check">${ICONS.check}</i><strong>100% Code Ownership</strong><small>Zero vendor lock-in guaranteed</small></div>
    <div class="sd-rows tight dark">${plain('Git repository access', 'Full Admin')}${plain('Cloud IAM root keys', 'Transferred')}${plain('Monthly licensing fees', '₹0 (Zero)')}</div></div>
    <div class="sd-foot center">Signed IP Handover Deed on Project Close</div>`,
  `<div>${head('Tax &amp; Compliance', '05')}${tile('receipt', 'India &amp; Regional Tax', 'Billing Engine')}
    <div class="sd-rows tight dark gap16">${plain('Indian GST e-invoicing:', 'HSN &amp; SAC auto')}${plain('TN localized tax:', 'SGST + CGST')}${plain('Language support:', 'English + தமிழ்')}</div></div>
    ${foot('Currencies', 'INR (₹), USD ($), AED')}`,
  `<div>${head('Hourly Snapshots', '06')}<div class="sd-box"><small>Uptime SLA Target</small><strong class="sd-num">99.98%</strong><span class="sd-sub">Automated multi-zone replication</span></div>
    <div class="sd-rows tight dark">${plain('Backup cadence:', 'Hourly encrypted')}${plain('Restoration:', 'Point-in-time')}${plain('Failover redundancy:', 'Active-Passive sync')}</div></div>
    ${foot('Disaster Recovery', 'RTO &lt; 15 mins')}`,
];
const stdCard = (body) => `<article class="sd-card"><div class="sd-screen"><i class="sd-island"><i></i></i><div class="sd-inner">${body}</div><div class="sd-home"><i></i></div></div></article>`;
const colA = standards.slice(0, 3).map(stdCard).join('');
const colB = standards.slice(3).map(stdCard).join('');
$('#stdColA').innerHTML = colA + colA;
$('#stdColB').innerHTML = colB + colB;

const T = (name) => `/assets/img/tech/${name}.svg`;
const tech = [
  { tab: 'Web & Frontend', icon: 'globe',
    title: 'Web & Frontend Engineering Standards', desc: 'Modern, performant client-side architectures delivering sub-second page loads, strict TypeScript safety, and fluid 60fps physics animations.',
    items: [
      ['react', 'React 19', 'Component-driven architectures with Server Components, React Compiler, and concurrent rendering.', 'React 19 · RSC · Strict Mode'],
      ['typescript', 'TypeScript 5.5', 'Strict compile-time verification across frontend and backend models for zero runtime surprises.', 'Strict Typing · 100% Typed'],
      ['nextjs', 'Next.js 15 & Vite', 'Hybrid SSR, SSG, and sub-100ms hot module replacement (HMR) bundlers for maximum SEO score.', 'App Router · Edge SSR · Vite 6'],
      ['tailwind', 'Tailwind CSS v4', 'Utility-first responsive tokens, fluid typography scales, and unified light/dark mode engines.', 'CSS Variables · Sub-millisecond build'],
      ['framer', 'Framer Motion', 'Spring-physics gestures, smooth scroll-driven effects, and seamless micro-interactions.', 'Spring Physics · 60fps GPU'],
      ['vite', 'Vite Bundler', 'Native ES-modules dev server and Rollup-optimized production output with tree-shaking.', 'ESM · Ultra-Fast HMR'],
    ] },
  { tab: 'Mobile Platforms', icon: 'apple',
    title: 'Native & Cross-Platform Mobile Standards', desc: 'App Store & Google Play published apps built for 120Hz ProMotion displays with unified business logic and zero lag.',
    items: [
      ['swift', 'Swift 6 & SwiftUI', 'Native iPhone & iPad performance, Metal GPU graphics, Face ID biometric auth, and Live Widgets.', 'SwiftUI · Metal · iOS 18 Ready'],
      ['kotlin', 'Kotlin & Jetpack', 'Modern Android UI with Jetpack Compose, Kotlin Coroutines, and Google Play Integrity API.', 'Compose · Android 15 · Coroutines'],
      ['react', 'React Native', 'Unified iOS and Android codebase with direct native thread bridging and over-the-air (OTA) updates.', 'New Architecture · Fabric · TurboModules'],
      ['flutter', 'Flutter 3 & Dart', 'Impeller GPU rendering engine delivering identical pixel fidelity and 120fps fluid physics on all phones.', 'Impeller Engine · Dart 3.4'],
      ['apple', 'Apple App Store', 'End-to-end Apple Developer account setup, App Store review compliance, TestFlight & APNs push.', 'TestFlight · Apple Developer · APNs'],
      ['android', 'Google Play Console', 'AAB bundle signing, Play Asset Delivery, Firebase App Distribution, and automated release tracks.', 'AAB · Play Console · Crashlytics'],
    ] },
  { tab: 'Backend & APIs', icon: 'server',
    title: 'High-Throughput Microservices & Scalable APIs', desc: 'Low-latency API architecture engineered to process millions of concurrent requests with sub-50ms p99 response times.',
    items: [
      ['nodejs', 'Node.js & Express', 'Non-blocking asynchronous I/O with high concurrency, enterprise middleware, and cluster scaling.', 'Node 22 LTS · V8 Engine · Fastify'],
      ['fastapi', 'Python & FastAPI', 'Asynchronous REST endpoints for AI/ML inference, automatic OpenAPI documentation, and background jobs.', 'FastAPI · Pydantic v2 · AsyncIO'],
      ['go', 'Go (Golang)', 'Compiled binary microservices with lightweight Goroutines for high-frequency telemetry and payment queues.', 'Go 1.23 · Goroutines · Microsecond P99'],
      ['graphql', 'GraphQL & Apollo', 'Strongly typed client-driven schema contracts with zero over-fetching and instant WebSocket subscriptions.', 'TypeGraphQL · Apollo · Subscriptions'],
    ] },
  { tab: 'Database & Cache', icon: 'db',
    title: 'ACID-Compliant Relational & High-Speed In-Memory Layers', desc: 'Fault-tolerant transactional data storage with sub-millisecond caching, automated failover, and zero data loss.',
    items: [
      ['postgresql', 'PostgreSQL 16', 'ACID compliance, JSONB document capabilities, full-text search, and pgvector for AI embeddings.', 'PostgreSQL 16 · JSONB · pgvector'],
      ['redis', 'Redis 7 In-Memory', 'In-memory caching, distributed mutex locking, user session stores, and rate-limiting gateways.', 'Redis 7 · Pub/Sub · Distributed Locks'],
      ['supabase', 'Supabase & Postgres', 'Row-Level Security (RLS), real-time database listeners, edge functions, and automated storage.', 'Row Level Security · Real-Time Sync'],
      ['mongodb', 'MongoDB Atlas', 'Flexible document databases with automatic horizontal sharding for catalogs, blogs, and audit logs.', 'MongoDB 7 · Change Streams · Atlas'],
    ] },
  { tab: 'Cloud & DevOps', icon: 'cloud',
    title: 'Edge-First Infrastructure & Automated CI/CD Pipelines', desc: 'Global cloud platforms with automated zero-downtime releases, containerized orchestration, and DDoS protection.',
    items: [
      ['aws', 'Amazon Web Services', 'AWS ECS container clusters, S3 asset buckets, RDS Aurora databases, and CloudFront global CDN.', 'ECS · S3 · CloudFront · RDS Aurora'],
      ['gcp', 'Google Cloud (GCP)', 'Google Kubernetes Engine (GKE), Cloud Run serverless, BigQuery data pipelines, and Vertex AI.', 'Cloud Run · GKE · BigQuery · Vertex AI'],
      ['cloudflare', 'Cloudflare Edge', 'Global 300+ city edge network, instant SSL, zero cold-start edge workers, and DDoS shielding.', 'Workers · Edge CDN · WAF Security'],
      ['docker', 'Docker Containers', 'Hermetic containerized environments ensuring complete parity between local development and production.', 'Docker Compose · Multi-Stage Builds'],
      ['github', 'GitHub Actions CI/CD', 'Automated linting, automated unit & integration testing, dependency scanning, and zero-downtime deploys.', 'CI/CD · Automated Test Runners · Secrets'],
    ] },
];

const techTabs = $('#techTabs');
const techPanel = $('#techPanel');
techTabs.innerHTML = tech.map((t, i) => `<button type="button" class="${i === 0 ? 'on' : ''}" data-i="${i}">${ICONS[t.icon]}<span>${esc(t.tab)}</span></button>`).join('');
const renderTech = (i) => {
  const t = tech[i];
  techPanel.innerHTML = `
    <div class="tech-head"><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p></div>
    <div class="tech-grid">${t.items.map(([ico, name, desc, tags]) => `
      <article><div><div class="tech-ico"><img src="${T(ico)}" alt="" loading="lazy"></div><h4>${esc(name)}</h4><p>${esc(desc)}</p></div><div class="tech-tags"><span>${esc(tags)}</span></div></article>`).join('')}</div>`;
};
techTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  techTabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === btn));
  renderTech(+btn.dataset.i);
});
renderTech(0);

// Menu links such as /application-development/#saas open the matching tab and scroll to it.
const HASH_TABS = {
  'mobile-apps': [swTabs, 0], 'web-apps': [swTabs, 1], erp: [swTabs, 2], saas: [swTabs, 3], 'whatsapp-ai': [swTabs, 4], cloud: [swTabs, 5],
  apis: [techTabs, 2],
};
const openTabFromHash = () => {
  const target = HASH_TABS[location.hash.slice(1)];
  if (!target) return;
  const [tabs, i] = target;
  tabs.querySelectorAll('button')[i].click();
  tabs.closest('section').scrollIntoView();
};
openTabFromHash();
addEventListener('hashchange', openTabFromHash);
// Late-loading images shift the page, so line the tab section up again once loading finishes.
let movedByVisitor = false;
['wheel', 'touchmove', 'keydown', 'mousedown'].forEach((t) => addEventListener(t, () => { movedByVisitor = true; }, { passive: true, once: true }));
addEventListener('load', () => {
  const target = HASH_TABS[location.hash.slice(1)];
  if (target && !movedByVisitor) target[0].closest('section').scrollIntoView({ behavior: 'instant', block: 'start' });
});
