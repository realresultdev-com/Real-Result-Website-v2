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
    title: 'Android & iPhone apps built for your business',
    desc: 'We design and build easy-to-use mobile apps for your customers or your staff, test them on real phones, and publish them on the Google Play Store and Apple App Store.',
    items: ['Publishing on Google Play Store & Apple App Store included', 'UPI and card payments, with WhatsApp updates', 'Full source code handed over to you'], cta: 'Build a Mobile App' },
  { tab: 'Websites & Portals', icon: 'globe', image: '1460925895917-afdab827c52f',
    title: 'Fast business websites and web portals',
    desc: 'Clean, modern websites that open quickly on mobile phones and make it easy for customers to call, WhatsApp or send an enquiry.',
    items: ['Built to load fast, even on mobile data', 'WhatsApp chat button and enquiry forms', 'Easy admin panel so you can update it yourself'], cta: 'Build a Website' },
  { tab: 'Billing & ERP', icon: 'server', image: 'warehouse',
    title: 'Software for billing, stock and your daily work',
    desc: 'Replace notebooks and Excel sheets with simple software that keeps your stock, orders, staff and GST bills in one place.',
    items: ['Live stock levels with low-stock alerts', 'GST invoices, purchase orders and reports in one click', 'Works on computer, tablet and mobile'], cta: 'Build Business Software' },
  { tab: 'SaaS Software', icon: 'cloud', image: '1551288049-bebda4e38f71',
    title: 'Turn your idea into subscription software',
    desc: 'Have an idea for software other businesses would pay for? We build it so customers can sign up, use it online and pay you monthly or yearly.',
    items: ['Automatic monthly and yearly billing', 'Separate secure account for each customer', 'Dashboard to see your users and income'], cta: 'Discuss Your Idea' },
  { tab: 'WhatsApp & AI', icon: 'chat', image: '1677442136019-21780ecad995',
    title: 'Answer customers on WhatsApp, day and night',
    desc: 'A WhatsApp assistant that answers common questions, takes orders and sends updates, even after your office closes, and passes the chat to your staff when needed.',
    items: ['Instant answers to common questions', 'Reads bills and documents so you type less', 'Hands the chat to your staff when a customer asks'], cta: 'Automate on WhatsApp' },
  { tab: 'Cloud & Security', icon: 'shield', image: '1558494949-ef010cbdcc31',
    title: 'Safe hosting with daily backups',
    desc: 'We host your website and software on trusted cloud servers like Amazon AWS and Google Cloud, keep them secure, and back up your data every day.',
    items: ['Reliable hosting that we monitor for you', 'Automatic daily backups of your data', 'Free SSL security and protection from attacks'], cta: 'Set Up Hosting' },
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
  `<div>${head('Security', '01')}${tile('shield', 'Your data', 'Kept Safe')}
    <div class="sd-rows">${row('Secure connection (HTTPS)', 'Always on', 'lock')}${row('Passwords &amp; logins', 'Protected', 'key')}${row('Staff access', 'Only who needs it', 'users', 'green')}</div></div>
    ${foot('Security check', 'Before every launch')}`,
  `<div>${head('Speed', '02')}<div class="sd-box"><small>Built for mobile phones</small><div class="sd-big"><strong>Fast</strong><span>on mobile data</span></div></div>
    <div class="sd-rows tight">${plain('Images', 'Compressed')}${plain('Hosting', 'Fast servers')}${plain('Tested on', 'Real phones')}</div></div>
    ${foot('Checked', 'Before launch')}`,
  `<div>${head('Your Own Setup', '03')}${tile('cloud', 'Hosting', 'Set Up For You')}
    <div class="sd-box ws"><small>Your own web address</small><code>app.yourbusiness.com</code><div class="sd-kv"><span>SSL certificate:</span><b>Included</b></div></div>
    <div class="sd-row sd-dom"><span class="l"><span>Your data:</span></span><span class="v mid">Kept separate</span></div></div>
    ${foot('Data', 'Never shared')}`,
  `<div>${head('Code Ownership', '04')}<div class="sd-box center"><i class="sd-check">${ICONS.check}</i><strong>You Own the Code</strong><small>No lock-in</small></div>
    <div class="sd-rows tight dark">${plain('Source code access', 'Full')}${plain('Hosting &amp; admin logins', 'Handed over')}${plain('Monthly licence fees', 'None')}</div></div>
    <div class="sd-foot center">Everything handed over when the project is done</div>`,
  `<div>${head('GST &amp; Billing', '05')}${tile('receipt', 'Indian tax', 'GST Ready')}
    <div class="sd-rows tight dark gap16">${plain('GST invoices:', 'HSN &amp; SAC codes')}${plain('Tamil Nadu tax:', 'SGST + CGST')}${plain('Language:', 'English + தமிழ்')}</div></div>
    ${foot('Currencies', 'INR (₹), USD ($), AED')}`,
  `<div>${head('Backups', '06')}<div class="sd-box"><small>Your data is backed up</small><strong class="sd-num">Daily</strong><span class="sd-sub">Stored safely in the cloud</span></div>
    <div class="sd-rows tight dark">${plain('Backups:', 'Automatic')}${plain('Restore:', 'From a recent backup')}${plain('Monitoring:', 'We watch it for you')}</div></div>
    ${foot('If something goes wrong', 'We restore it')}`,
];
const stdCard = (body) => `<article class="sd-card"><div class="sd-screen"><i class="sd-island"><i></i></i><div class="sd-inner">${body}</div><div class="sd-home"><i></i></div></div></article>`;
const colA = standards.slice(0, 3).map(stdCard).join('');
const colB = standards.slice(3).map(stdCard).join('');
$('#stdColA').innerHTML = colA + colA;
$('#stdColB').innerHTML = colB + colB;

const T = (name) => `/assets/img/tech/${name}.svg`;
const tech = [
  { tab: 'Websites', icon: 'globe',
    title: 'What we use to build websites', desc: 'Proven tools used by big companies worldwide, so your website is fast, safe and easy to grow.',
    items: [
      ['react', 'React', 'Builds fast, smooth web pages that update without reloading.', 'Used for: websites & web apps'],
      ['typescript', 'TypeScript', 'Catches mistakes in the code before your customers ever see them.', 'Used for: fewer bugs'],
      ['nextjs', 'Next.js', 'Makes websites load fast and easy for Google to read.', 'Used for: speed & Google ranking'],
      ['tailwind', 'Tailwind CSS', 'Keeps the design neat and consistent on phones, tablets and computers.', 'Used for: design on every screen'],
      ['framer', 'Framer Motion', 'Adds smooth animations that make your website feel polished.', 'Used for: animations'],
      ['vite', 'Vite', 'Helps us build and test your website quickly.', 'Used for: faster development'],
    ] },
  { tab: 'Mobile Apps', icon: 'apple',
    title: 'What we use to build mobile apps', desc: 'We build apps that work smoothly on both Android and iPhone, and we publish them on the app stores for you.',
    items: [
      ['swift', 'Swift', 'Apple\'s own language for fast, smooth iPhone and iPad apps.', 'Used for: iPhone apps'],
      ['kotlin', 'Kotlin', 'Google\'s recommended language for modern Android apps.', 'Used for: Android apps'],
      ['react', 'React Native', 'One app that runs on both Android and iPhone, saving time and cost.', 'Used for: Android + iPhone together'],
      ['flutter', 'Flutter', 'Google\'s tool for beautiful apps that look the same on every phone.', 'Used for: Android + iPhone together'],
      ['apple', 'Apple App Store', 'We set up your developer account and get your app approved by Apple.', 'Used for: publishing on iPhone'],
      ['android', 'Google Play Console', 'We publish your app on the Google Play Store and manage updates.', 'Used for: publishing on Android'],
    ] },
  { tab: 'Backend & APIs', icon: 'server',
    title: 'What runs behind your app', desc: 'The behind-the-scenes part that saves your data, handles payments and connects your app to other services.',
    items: [
      ['nodejs', 'Node.js', 'Runs the server behind your app and handles many users at once.', 'Used for: app servers'],
      ['fastapi', 'Python', 'Great for data, reports and AI features like reading documents.', 'Used for: data & AI features'],
      ['go', 'Go', 'Very fast and reliable for busy systems like payments.', 'Used for: high-traffic systems'],
      ['graphql', 'GraphQL', 'Lets your app fetch exactly the data it needs, so screens load quickly.', 'Used for: faster app screens'],
    ] },
  { tab: 'Databases', icon: 'db',
    title: 'Where your data is stored', desc: 'Your customers, orders, stock and bills are stored safely and backed up.',
    items: [
      ['postgresql', 'PostgreSQL', 'A trusted database for business data like orders, bills and stock.', 'Used for: business records'],
      ['redis', 'Redis', 'Keeps frequently used data ready so your app responds instantly.', 'Used for: speed'],
      ['supabase', 'Supabase', 'Secure logins and live updates for apps and dashboards.', 'Used for: logins & live data'],
      ['mongodb', 'MongoDB', 'Flexible storage for product catalogues, blogs and logs.', 'Used for: catalogues & content'],
    ] },
  { tab: 'Hosting', icon: 'cloud',
    title: 'Where your app and website live', desc: 'We host on trusted cloud platforms and update your software without taking it offline.',
    items: [
      ['aws', 'Amazon Web Services', 'Amazon\'s cloud servers, used by businesses around the world.', 'Used for: hosting'],
      ['gcp', 'Google Cloud', 'Google\'s cloud servers and tools for data and AI.', 'Used for: hosting & AI'],
      ['cloudflare', 'Cloudflare', 'Makes your website load fast everywhere and protects it from attacks.', 'Used for: speed & security'],
      ['docker', 'Docker', 'Packages your software so it runs the same everywhere.', 'Used for: reliable updates'],
      ['github', 'GitHub', 'Stores your code safely and tests every change before it goes live.', 'Used for: code & testing'],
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
