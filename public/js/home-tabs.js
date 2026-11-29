const photo = (id) => `/assets/img/photos/${id}.jpg`;

/* ---------- Portfolio ---------- */
const site = (url, img, headline, tags, name, cat) => ({ url, img, headline, tags, name, cat });
const work = (img, name, desc, metric) => ({ img, name, desc, metric });

const portfolio = [
  { label: 'Website Design', icon: 'i-globe', type: 'site', tabs: {
    'Static Website': [
      site('https://aravinth-dental-care.pages.dev', 'dental', 'Comprehensive Dental Care, Implants & Root Canal in Namakkal', [['Location', 'Namakkal, TN'], ['Specialty', 'Multi-Specialty']], 'Dr. Aravinth Dental Care', 'Dentistry & Oral Healthcare'),
      site('https://www.vmmeditech.in', 'dental', 'ICU & Hospital Critical Equipment Catalog', [['Page Speed', '0.6s'], ['Catalog', '250+ Devices']], 'Vmmeditech Healthcare', 'Medical Equipment'),
      site('https://www.anithapackers.com', 'warehouse', 'Household & Corporate Relocation Specialist', [['TN Google Rank', '#1'], ['Lead Growth', '+180%']], 'Anitha Packers & Movers', 'Logistics & Moving'),
    ],
    'Dynamic Website': [
      site('https://www.tamilstarevents.com', '1551288049-bebda4e38f71', 'Concert Ticketing & Dynamic News CMS Portal', [['Tickets Sold', '45,000+'], ['Dynamic CMS', 'Real-time']], 'TamilStar Media & Events', 'Entertainment & Media'),
      site('https://www.eroderealestate.in', '1560518883-ce09059eeffa', 'MLS Property Search & Real-Time Filter Portal', [['Active Listings', '2,500+'], ['Inquiries', '850/mo']], 'Erode Real Estate Hub', 'Real Estate MLS'),
      site('https://www.careclinicportal.com', '1519494026892-80bbd2d6fd0d', 'Doctor Slot Availability & Scheduling Portal', [['Specialists', '40+ Doctors'], ['Bookings', '12,000+']], 'CareClinic Appointments', 'Healthcare Appointments'),
    ],
    'Enterprise Solutions': [
      site('https://erp.texmillenterprises.com', '1581092160607-ee22621dd758', 'Loom Telemetry, Yarn Inventory & GST Billing', [['Looms Monitored', '120 Units'], ['Uptime', '99.98%']], 'TexERP Mill Management', 'Textile Manufacturing'),
      site('https://dispatch.omnilogistics.in', '1504868584819-f8e8b4b6d7e3', 'Real-Time Fleet Telemetry & Dispatch ERP', [['Active Trucks', '480 Vehicles'], ['On-Time Rate', '99.2%']], 'OmniLogistics Fleet OS', 'Supply Chain & Freight'),
      site('https://core.carehospitalgroup.in', '1504868584819-f8e8b4b6d7e3', 'Hospital Information System & Clinical Cloud', [['Beds Managed', '350 Beds'], ['Patient Records', '150K+']], 'HospitalCore Clinical ERP', 'Hospital Chain HIS'),
    ],
    'E-commerce Website': [
      site('https://buddy-mattress.pages.dev', '1472851294608-062f824d29cc', 'Orthopedic Mattresses, Pillows & Sleep Comfort', [['Trial Period', '100 Nights'], ['Warranty', '10 Years']], 'Buddy Mattress', 'Mattresses & Sleep Comfort'),
    ],
  } },
  { label: 'Digital Marketing', icon: 'i-mega', type: 'work', tabs: {
    'Google Ads': [work('1556742049-0cfed4f6a45d', 'Erode Bakery & Cafe', 'Hyper-Local Search & Google Map Ads', '₹8.40 Cost Per Lead')],
    'Facebook Ads': [work('1611162617213-7d7a39e9b1d7', 'Textile Hub Tamil Nadu', 'Pan-India B2B Wholesaler Generation', '6.2x ROAS Return')],
    'Instagram Ads': [work('1534438327276-14e5300c3a48', 'Pepy Fishing Gears', 'Viral Video Ads & D2C Conversions', '3.2M Impressions')],
    'SEO & GEO': [work('1551288049-bebda4e38f71', 'Clinic Care Erode', 'Google Map 3-Pack & AI Search Ranking', 'Rank #1 for 18 Keywords')],
    'Google Map': [work('1504711434969-e33886168f5c', 'Kongu Organic Farms', 'Local GMB Verification & Review Boost', '4.9★ (380 Reviews)')],
    'Content Writing': [work('1432888498266-38ffec3eaf0a', 'Ticvic Technologies', 'B2B Enterprise Technical Whitepapers', '+240% Organic Inbound')],
  } },
  { label: 'Graphic Design', icon: 'i-palette', type: 'work', tabs: {
    'Package Design': [
      work('1589985270826-4b7bb135bc9d', 'Farms Craft Organic', 'Biodegradable Food Pouch & Labeling', 'Export Packaging Grade'),
      work('1564890369478-c89ca6d9cde9', 'Nilgiris Green Leaf Tea', 'Luxury Matte Tin Canister Typography', 'Award Winning Design'),
    ],
    'Logo Design': [work('1600132806370-bf17e65e942f', 'Sree Textiles & Silks', 'Minimalist Peacock Loom Brand Mark', 'Full Vector Identity')],
    'Ads Poster': [work('1542744094-24638eff58bb', 'Erode Shopping Fest', 'High-Contrast Billboard & Social Creatives', 'Multi-Format Assets')],
    'Catalogue': [work('1561070791-2526d30994b5', 'Nilgiris Natural Honey', '24-Page Premium B2B Export Brochure', 'Print Ready CMYK')],
    'Website Banner': [work('1558618666-fcd25c85cd64', 'Two Leaf One Bud Tea', 'Retina Web Headers & Promotional Strips', 'Web & Mobile Ready')],
  } },
];

const siteCard = (s) => `
  <article class="work-card">
    <div class="browser-bar"><span class="url"><svg><use href="#i-lock"/></svg>${esc(s.url)}</span><span class="bar-icons"><svg><use href="#i-laptop"/></svg><a href="${s.url}/" target="_blank" rel="noopener" aria-label="Visit ${esc(s.name)}"><svg><use href="#i-ext"/></svg></a></span></div>
    <a class="work-shot" href="${s.url}/" target="_blank" rel="noopener">
      <img src="${photo(s.img)}" alt="${esc(s.name)}" loading="lazy">
      <span class="shot-overlay"><strong>${esc(s.headline)}</strong><span class="tags">${s.tags.map(([k, v]) => `<span>${esc(k)}: <b>${esc(v)}</b></span>`).join('')}</span></span>
    </a>
    <div class="work-body"><h3>${esc(s.name)}</h3><p>${esc(s.cat)}</p><button type="button" class="btn-soft" data-consult>Build Similar Site</button></div>
  </article>`;

const workCard = (w) => `
  <article class="work-card">
    <div class="work-shot plain"><img src="${photo(w.img)}" alt="${esc(w.name)}" loading="lazy"></div>
    <div class="work-body"><h3>${esc(w.name)}</h3><p>${esc(w.desc)}</p>
      <div class="work-foot"><span>${esc(w.metric)}</span><button type="button" data-consult>Inquire Now <svg><use href="#i-arrow"/></svg></button></div>
    </div>
  </article>`;

const workMain = $('#workMain');
const workSub = $('#workSub');
const workGrid = $('#workGrid');
let mainIdx = 0;

const renderWork = (subName) => {
  const group = portfolio[mainIdx];
  const subs = Object.keys(group.tabs);
  const active = subName || subs[0];
  workSub.innerHTML = subs.map((s) => `<button class="${s === active ? 'active' : ''}">${esc(s)}</button>`).join('');
  workGrid.innerHTML = group.tabs[active].map(group.type === 'site' ? siteCard : workCard).join('');
};
// Pages built from the home layout (e.g. the Namakkal home) may leave sections out.
if (workMain) workMain.innerHTML = portfolio.map((g, i) => `<button class="${i === 0 ? 'active' : ''}" data-i="${i}"><svg><use href="#${g.icon}"/></svg>${esc(g.label)}</button>`).join('');
workMain?.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  mainIdx = +btn.dataset.i;
  workMain.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
  renderWork();
});
workSub?.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (btn) renderWork(btn.textContent);
});
if (workGrid) renderWork();

/* ---------- Ad platforms ---------- */
const navRow = (items, cls = '') => `<div class="phone-nav ${cls}">${items.map((t) => `<span>${t}</span>`).join('')}</div>`;

const screens = {
  instagram: () => `
    <div class="scr">
      <div class="ig-head"><span class="ig-avatar">MG</span><div><b>mangataandgallo</b><small>Sponsored</small></div><span class="more">···</span></div>
      <img class="scr-img" src="/assets/img/photos/insta.jpg" alt="Instagram ad example">
      <div class="ig-cta"><b>Learn More</b><small>mangataandgallo.com</small></div>
      <div class="ig-actions"><span class="heart">♥</span><svg><use href="#i-chat"/></svg><svg><use href="#i-arrow-ur"/></svg></div>
      <p class="ig-likes">Liked by alex.anyways18 and 1,240 others</p>
      <p class="ig-cap"><b>mangataandgallo</b> Stay on time and on trend with our newest seasonal arrivals! ✨</p>
    </div>${navRow(['⌂', '⚲', '⊕', '♡'])}`,

  youtube: () => `
    <div class="scr">
      <div class="app-bar"><span class="yt-logo"><i>▶</i>YouTube</span><span class="icons">🔔 ⚲</span></div>
      <div class="media"><img src="${photo('dental')}" alt="YouTube video ad"><span class="badge yellow tl">Ad · 0:15</span><span class="badge dark br">Skip Ad ›</span><span class="progress" style="--p:35%"></span></div>
      <div class="ad-row"><span class="sq blue">AD</span><div><b>Aura Dental Care</b><small>Sponsored · auradental.in</small></div><span class="pill blue">Book Now</span></div>
      <div class="pad"><b class="t">Painless Dental Implants &amp; Laser Surgery — Aura Clinic</b><small class="muted">180K views • 2 weeks ago • #DentalHealth</small>
        <div class="chips"><span>👍 12K</span><span>👎</span><span>↗ Share</span><span>⤓ Save</span></div>
        <div class="ad-row nopad"><span class="circle green">A</span><div><b>Aura Dental Hospital</b></div><span class="pill black">Subscribe</span></div>
        <div class="comment"><b>Comments 148:</b> "Dr. Ramesh explained everything so well, zero pain!"</div>
      </div>
    </div>${navRow(['⌂<small>Home</small>', '◎<small>Shorts</small>', '⊕', '▤<small>Subscriptions</small>', '●<small>You</small>'])}`,

  google: () => `
    <div class="scr grey">
      <div class="url-row"><span class="urlbar">🔒 google.com/search?q=luxury+villas</span><span class="tabs-count">3</span><span>⋯</span></div>
      <div class="gsearch"><b class="g">G</b> luxury villas in coimbatore <span class="muted">🎙 ⚲</span></div>
      <div class="gtabs"><span class="on">All</span><span>Images</span><span>Maps</span><span>News</span><span>Videos</span></div>
      <div class="gcard"><div class="ad-row nopad"><span class="circle blue sm">RV</span><div><b>Sponsored</b><small>https://www.royalvillas.in</small></div></div>
        <a class="glink">Royal Villas &amp; Gated Communities — Free Site Visit Today</a>
        <small><span class="star">★ 4.9</span> (128 reviews) • 4 BHK Gated Villas</small>
        <p>Luxury gated community villas with clubhouse, private garden &amp; 24/7 security. 100% Vaastu compliant.</p>
        <div class="chips sm"><span class="blue-t">📞 Call +91 98765 43210</span><span>Floor Plans</span><span>Price List</span></div>
      </div>
      <div class="gcard"><small><b>Sponsored</b> · https://www.greenacrehomes.com</small><a class="glink">GreenAcre Premium 3 &amp; 4 BHK Independent Villas</a><p>Prime location with 30+ amenities, swimming pool &amp; gym. Ready to occupy.</p><small class="ulinks"><u>Download Brochure</u> • <u>Site Location</u></small></div>
      <div class="gcard"><small class="muted">https://www.magicbricks.com › coimbatore</small><b class="t">Top 10 Luxury Gated Community Villas in Coimbatore</b><small class="muted">Explore 500+ verified luxury villas with price trends.</small></div>
    </div>${navRow(['‹', '›', '⤴', '▤', '⌂'])}`,

  facebook: () => `
    <div class="scr">
      <div class="app-bar"><span class="fb-logo">facebook</span><span class="icons">⊕ ⚲ ◌</span></div>
      <div class="ad-row"><span class="circle blue">SR</span><div><b>Spice Route Grand Dining</b><small>Sponsored · 🌐</small></div><span class="muted">··· ✕</span></div>
      <p class="pad post">Weekend family buffet &amp; private banquet bookings. Reserve table in 1-click on WhatsApp with 15% discount! 🍛</p>
      <img class="scr-img short" src="${photo('1517248135467-4c7edcad34c4')}" alt="Facebook ad example">
      <div class="cta-bar"><div><small>WHATSAPP.COM</small><b>Reserve Table in 1 Click</b><small>Fast confirmation</small></div><span class="pill green">WhatsApp</span></div>
      <div class="react"><span>👍 ❤️ 😲 248 people</span><span>34 comments • 12 shares</span></div>
      <div class="acts"><span>👍 Like</span><span>💬 Comment</span><span class="green-t">➤ WhatsApp</span><span>↗ Share</span></div>
      <div class="suggest"><i></i>Suggested for you • Grand Sweets</div>
    </div>${navRow(['⌂', '▷', '◎', '🔔', '☺'])}`,

  linkedin: () => `
    <div class="scr">
      <div class="app-bar"><i class="avatar-dot"></i><span class="li-search">⚲ Search</span><span class="icons">◌</span></div>
      <div class="ad-row"><span class="sq blue">CP</span><div><b>CloudPulse Software</b><small>14,200 followers · Promoted</small></div><span class="muted">···</span></div>
      <p class="pad post">Custom ERP &amp; billing software tailored for Tamil Nadu factories. Cut manual errors by 40% and automate GST.</p>
      <img class="scr-img short" src="${photo('1551288049-bebda4e38f71')}" alt="LinkedIn ad example">
      <div class="cta-bar"><div><small>CLOUDPULSE.IN</small><b>Request Live Demo &amp; Trial</b></div><span class="pill blue">Book Demo</span></div>
      <div class="react"><span>👏 💡 ❤️ 142 reactions</span><span>28 comments • 12 reposts</span></div>
      <div class="acts"><span>👍 Like</span><span>💬 Comment</span><span>⟲ Repost</span><span>➤ Send</span></div>
      <div class="suggest"><i></i>Automotive Tamil Nadu • 2h ago</div>
    </div>${navRow(['⌂', '☺', '⊕', '🔔', '▤'])}`,

  amazon: () => `
    <div class="scr">
      <div class="amz-top"><span class="amz-search">⚲ cold pressed coconut oil</span><span class="cart">🛒<i>2</i></span></div>
      <div class="amz-deliver">📍 Deliver to Coimbatore 641001 — Express Prime</div>
      <div class="pad">
        <div class="amz-sp"><small>SPONSORED · KAVERI ORGANICS</small><span class="pill black xs">Overall Pick</span></div>
        <img class="amz-img" src="${photo('1526947425960-945c6e72858f')}" alt="Amazon sponsored product">
        <b class="t sm">Kaveri Pure Cold-Pressed Virgin Coconut Oil (1 Litre) — 100% Raw &amp; Organic</b>
        <small class="muted"><span class="star">★★★★★ 4.8</span> (2,410) • 5K+ bought</small>
        <div class="price"><b>₹449</b><s>₹599</s><span class="green-t">(25% off)</span><span class="prime">prime</span></div>
        <small class="muted">FREE Delivery Tomorrow by 11 AM</small>
        <div class="amz-btns"><span class="y">Add to Cart</span><span class="o">Buy Now</span></div>
      </div>
    </div>${navRow(['⌂', '☺', '🔔', '🛒', '⋯'])}`,

  hotstar: () => `
    <div class="scr dark">
      <div class="app-bar dark"><span class="hs-logo"><i>✶</i>JioHotstar</span><span class="pill red xs">LIVE</span></div>
      <div class="media"><img src="${photo('1540747913346-19e32dc3e97e')}" alt="OTT live video ad"><span class="badge dark tl">🏏 IND 192/3 (18.1)</span><span class="badge yellow tr">Ad · 0:10</span>
        <div class="ott-card"><div><b>Tata Tiago EV — from ₹7.99 L*</b><small>Zero Emission • 315 km Range</small></div><span class="pill cyan">Test Drive ›</span></div>
        <span class="progress" style="--p:40%"></span></div>
      <div class="pad"><div class="row-between"><b>India vs Australia — 2nd T20I</b><small class="green-t">14.8M Viewers</small></div>
        <div class="partner"><span class="gold-t">Official EV Partner:</span> Tata Motors Electric Mobility Commercial</div></div>
    </div>${navRow(['⌂<small>Home</small>', '▭<small>TV</small>', '<em>▶</em><small>Sports</small>', '☺<small>My Space</small>'], 'dark')}`,

  spotify: () => `
    <div class="scr spot">
      <div class="spot-head"><span>‹</span><div><small>PLAYING FROM PLAYLIST</small><b>Tamil Top Hits 2026</b></div><span>⋯</span></div>
      <img class="spot-art" src="${photo('nike')}" alt="Spotify audio ad companion">
      <div class="row-between pad-x"><div><b>Feel the Speed — UrbanKicks Pro</b><small class="green-t">Sponsored by UrbanKicks</small></div><span class="green-t big">♥</span></div>
      <div class="spot-bar pad-x"><span style="--p:60%"></span><small>0:18</small><small>0:30</small></div>
      <div class="promo"><div><b>Festival Flat 20% Off</b><small>Code: SPEED20</small></div><span class="pill green">Shop Now ›</span></div>
    </div>${navRow(['⌂<small>Home</small>', '⚲<small>Search</small>', '▤<small>Your Library</small>', '<em class="g">●</em><small>Premium</small>'], 'dark')}`,
};

const ads = [
  { key: 'instagram', label: 'Instagram Ads', ico: '<span class="ad-ico" style="background:linear-gradient(45deg,#f9a825,#e91e63,#7b1fa2)"><svg><use href="#s-ig"/></svg></span>',
    title: 'Reach local buyers scrolling Instagram', desc: 'We create eye-catching photo and Reels video ads that bring you direct customer messages and sales inquiries.',
    points: ['Photo & Reels video ads made for your brand', 'Direct Click-to-WhatsApp button for instant chats', 'Targeted to people in your specific city or pin code'] },
  { key: 'youtube', label: 'YouTube Ads', ico: '<span class="ad-ico" style="background:#ff0000"><svg><use href="#s-yt"/></svg></span>',
    title: 'Show video commercials on YouTube', desc: 'Get your brand video in front of customers watching YouTube on mobile phones and Smart TVs in your area.',
    points: ['High-quality 15-second commercial video ads', 'Direct booking and call button right on the screen', 'Targeted by city, district, and viewer interests'] },
  { key: 'google', label: 'Google Search Ads', ico: '<span class="ad-ico" style="background:transparent;color:#4285f4">▲</span>',
    title: 'Be #1 when customers search on Google', desc: 'Show up right at the very top when people in your city search for your exact products or services.',
    points: ['Top #1 placement on Google Search results', 'Direct Click-to-Call button for instant phone calls', 'Only pay when interested customers click your ad'] },
  { key: 'facebook', label: 'Facebook & WhatsApp Ads', ico: '<span class="ad-ico round" style="background:#1877f2"><svg><use href="#s-fb"/></svg></span>',
    title: 'Get direct inquiries on your WhatsApp', desc: "Skip long website forms. Connect interested customers straight to your team's WhatsApp with one tap.",
    points: ['1-click WhatsApp message button on every ad', 'Instant customer conversations and fast bookings', 'Targeted to families and buyers in your local area'] },
  { key: 'linkedin', label: 'LinkedIn B2B Ads', ico: '<span class="ad-ico" style="background:#0a66c2"><svg><use href="#s-in"/></svg></span>',
    title: 'Reach business owners and decision makers', desc: 'Put your business proposals directly in front of company directors, managers, and factory owners.',
    points: ['Target by exact job title, industry & company size', 'Sponsored product demos and case studies', 'Direct B2B quotations and demo requests'] },
  { key: 'amazon', label: 'Amazon & Prime Ads', ico: '<span class="ad-ico" style="background:#1a73e8">a</span>',
    title: 'Sell more products on Amazon', desc: 'Show your products right at the top of Amazon search when buyers are ready to order with 1-click.',
    points: ['Top-of-search Amazon Sponsored Product placement', 'Prime Video commercials and brand store design', 'Higher orders with lower advertising costs'] },
  { key: 'hotstar', label: 'JioHotstar / OTT Ads', ico: '<span class="ad-ico" style="background:linear-gradient(135deg,#3b5bff,#d61cf0)">✶</span>',
    title: 'Advertise during live cricket & movies', desc: 'Show your video ads to millions of viewers watching live sports matches and blockbuster OTT shows.',
    points: ['Video commercials during live cricket match overs', 'Big-screen Smart TV & mobile video distribution', 'Interactive buttons for showroom visits and test drives'] },
  { key: 'spotify', label: 'Spotify & Audio Ads', ico: '<span class="ad-ico round" style="background:#1db954">≋</span>',
    title: 'Reach listeners with audio commercials', desc: 'Speak directly to customers while they commute, workout, or listen to their favorite music and podcasts.',
    points: ['30-second clear voice audio commercial spots', 'Clickable promo cards with discount codes', 'Targeted by playlist genre and listener location'] },
];

const adTabs = $('#adTabs');
const adPanel = $('#adPanel');
if (adTabs) adTabs.innerHTML = ads.map((a, i) => `<button class="${i === 0 ? 'active' : ''}" data-i="${i}">${a.ico}${esc(a.label)}</button>`).join('');
const renderAd = (i) => {
  const a = ads[i];
  adPanel.innerHTML = `
    <div class="ad-visual"><div class="phone"><div class="phone-status"><span>9:41</span><span>▾ ▬</span></div>${screens[a.key]()}</div></div>
    <div class="ad-copy">
      <span class="ad-label">${a.ico.replace('ad-ico', 'ad-ico sm')}${esc(a.label)}</span>
      <h3>${esc(a.title)}</h3>
      <p>${esc(a.desc)}</p>
      <ul class="dot-list">${a.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      <div class="ad-foot">
        <div><b>Want to run ads on ${esc(a.label)}?</b><small>We handle ad design, audience targeting, and daily results.</small></div>
        <button type="button" class="btn btn-black" data-consult>Start Yours →</button>
      </div>
    </div>`;
};
adTabs?.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  adTabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
  renderAd(+btn.dataset.i);
});
if (adPanel) renderAd(0);
