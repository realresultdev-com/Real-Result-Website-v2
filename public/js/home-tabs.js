const photo = (id) => `/assets/img/photos/${id}.jpg`;

/* ---------- Portfolio ---------- */
const site = (url, img, headline, tags, name, cat, frame = true) => ({ url, img, headline, tags, name, cat, frame });

const liveSites = {
  aravinth: site('https://draravinthdentalcare.com/', 'draravinthdentalcare', 'Gentle Root Canal, Implants & Braces in Namakkal', [['Location', 'Namakkal, TN'], ['Rating', '4.9★ (291+ Reviews)']], "Dr. Aravinth's Dental Care", 'Healthcare & Dentistry', false),
  stm: site('https://stmconstructions.com/', 'stmconstructions', 'Builders, Structural Consultancy & Construction in Erode', [['Location', 'Erode, TN'], ['Sector', 'Construction & Builders']], 'STM Constructions', 'Construction & Real Estate', false),
  solar: site('https://runhitechsolar.com/', 'runhitechsolar', 'MNRE-Approved Solar EPC & Net-Metering in Namakkal', [['Installations', '550+ Rooftops'], ['Warranty', '30-Year Tier-1']], 'Run Hi Tech Solar', 'Clean Energy & Solar EPC', false),
  jobs: site('https://nammaoorujobs.com/jobs', 'nammaoorujobs', 'Local Job Portal & Verified HR Recruitment for Tamil Nadu', [['Region', 'Tamil Nadu'], ['Type', 'Dynamic Job Portal']], 'Namma Ooru Jobs', 'Recruitment & Job Portal', true),
  vanexa: site('https://vanexatechhub.com/', 'vanexatechhub', 'Custom Enterprise Environments, Web & iOS Applications', [['Focus', 'Enterprise & Cloud'], ['Status', 'MSME Registered']], 'Vanexa Tech Hub', 'Enterprise Technology', true),
  tence: site('https://tence.in/', 'tence', 'React/Next.js Web, Native iOS/Android & Growth Engineering', [['Stack', 'React / Next.js'], ['Scope', 'Web, Apps & Growth']], 'TENCE', 'Software & Growth Agency', true),
  buddy: site('https://buddy-mattress-f3m.pages.dev/', 'buddy-mattress', 'Orthopedic Mattresses, Pillows & Sleep Comfort Store', [['Store', 'D2C E-commerce'], ['Products', 'Sleep & Comfort']], 'Buddy Mattress', 'E-commerce & D2C', true),
  anura: site('https://anurabyanjana.com/', 'anurabyanjana', 'Fine Jewelry, Bridal Sets & Heritage Collections in Kerala', [['Craft', 'BIS Hallmark'], ['Store', 'E-commerce']], 'Anura by Anjana', 'E-commerce & Jewelry', true),
};

const portfolio = [
  { label: 'Website Design', icon: 'i-globe', type: 'site', tabs: {
    'All Projects': [liveSites.aravinth, liveSites.jobs, liveSites.stm, liveSites.solar, liveSites.vanexa, liveSites.tence, liveSites.buddy, liveSites.anura],
    'Business Websites': [liveSites.aravinth, liveSites.stm, liveSites.solar],
    'Dynamic & Tech': [liveSites.jobs, liveSites.vanexa, liveSites.tence],
    'E-commerce': [liveSites.buddy, liveSites.anura],
  } },
];

const siteCard = (s) => `
  <article class="work-card">
    <div class="browser-bar">
      <span class="url"><svg><use href="#i-lock"/></svg>${esc(s.url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</span>
      <span class="bar-icons"><a href="${s.url}" target="_blank" rel="noopener" aria-label="Visit ${esc(s.name)}"><svg><use href="#i-ext"/></svg></a></span>
    </div>
    <a class="work-shot" href="${s.url}" target="_blank" rel="noopener">
      <img src="/assets/img/portfolio/${s.img}.jpg" alt="${esc(s.name)}" loading="lazy">
      ${s.frame ? `<iframe class="work-frame" src="${s.url}" title="${esc(s.name)}" loading="lazy" tabindex="-1"></iframe>` : ''}
    </a>
    <div class="work-body">
      <h3>${esc(s.name)}</h3>
      <span class="work-cat-text">${esc(s.cat)}</span>
      <p>${esc(s.headline)}</p>
      <button type="button" class="btn-soft" data-consult>Build Similar Site</button>
    </div>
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

const scaleFrames = () => {
  workGrid?.querySelectorAll('.work-shot').forEach((shot) => {
    const f = shot.querySelector('.work-frame');
    if (f && shot.clientWidth > 0) f.style.transform = `scale(${shot.clientWidth / 1280})`;
  });
};

const renderWork = (subName) => {
  const group = portfolio[mainIdx];
  const subs = Object.keys(group.tabs);
  const active = subName || subs[0];
  workSub.innerHTML = subs.map((s) => `<button class="${s === active ? 'active' : ''}">${esc(s)}</button>`).join('');
  workGrid.innerHTML = group.tabs[active].map(group.type === 'site' ? siteCard : workCard).join('');
  scaleFrames();
};
if (workGrid && typeof ResizeObserver !== 'undefined') new ResizeObserver(scaleFrames).observe(workGrid);
// Hide main category switcher when only one category has live projects.
if (workMain) {
  if (portfolio.length > 1) {
    workMain.innerHTML = portfolio.map((g, i) => `<button class="${i === 0 ? 'active' : ''}" data-i="${i}"><svg><use href="#${g.icon}"/></svg>${esc(g.label)}</button>`).join('');
  } else {
    workMain.style.display = 'none';
  }
}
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
      <div class="gsearch"><b class="g">G</b> luxury villas in coimbatore <span class="muted">🎙 📷 ⚲</span></div>
      <div class="gtabs"><span class="on">All</span><span>Images</span><span>Maps</span><span>News</span><span>Videos</span></div>
      <div class="gcard"><div class="ad-row nopad"><span class="circle blue sm">RV</span><div><b>Sponsored</b><small>https://www.royalvillas.in</small></div></div>
        <a class="glink">Royal Villas &amp; Gated Communities — Free Site Visit Today</a>
        <small><span class="star">★ 4.9</span> (128 reviews) • 4 BHK Gated Villas</small>
        <p>Luxury gated community villas with clubhouse, private garden &amp; 24/7 security. 100% Vaastu compliant.</p>
        <div class="chips sm"><span class="blue-t">📞 Call +91 98XXX XXXXX</span><span>Floor Plans</span><span>Price List</span></div>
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

const adLogo = (file) => `<img class="ad-logo" src="/assets/img/ads/${file}" alt="" width="18" height="18">`;
const phoneStatSvg = '<span class="ph-stat-icons"><svg viewBox="0 0 16 12"><path d="M1 9h2v2H1zm3.5-2.5h2V11h-2zm3.5-2.5h2v7H8zm3.5-2.5h2V11h-2z" fill="currentColor"/></svg><svg viewBox="0 0 16 12"><path d="M8 9.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm-3.2-2a4.6 4.6 0 0 1 6.4 0l-1.1 1.1a3 3 0 0 0-4.2 0L4.8 7.2zm-2.4-2.4a8 8 0 0 1 11.2 0L12.5 5.9a6.4 6.4 0 0 0-9 0L2.4 4.8z" fill="currentColor"/></svg><svg viewBox="0 0 22 12"><rect x="1" y="2" width="17" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="2.8" y="3.6" width="13.4" height="4.8" rx=".8" fill="currentColor"/><rect x="19" y="4.5" width="1.8" height="3" rx=".6" fill="currentColor"/></svg></span>';

const ads = [
  { key: 'instagram', label: 'Instagram Ads', ico: adLogo('instagram.png'),
    title: 'Reach local buyers scrolling Instagram', desc: 'We create eye-catching photo and Reels video ads that bring you direct customer messages and sales inquiries.',
    points: ['Photo & Reels video ads made for your brand', 'Direct Click-to-WhatsApp button for instant chats', 'Targeted to people in your specific city or pin code'] },
  { key: 'youtube', label: 'YouTube Ads', ico: adLogo('youtube.svg'),
    title: 'Show video commercials on YouTube', desc: 'Get your brand video in front of customers watching YouTube on mobile phones and Smart TVs in your area.',
    points: ['High-quality 15-second commercial video ads', 'Direct booking and call button right on the screen', 'Targeted by city, district, and viewer interests'] },
  { key: 'google', label: 'Google Search Ads', ico: adLogo('googleads.svg'),
    title: 'Be #1 when customers search on Google', desc: 'Show up right at the very top when people in your city search for your exact products or services.',
    points: ['Top #1 placement on Google Search results', 'Direct Click-to-Call button for instant phone calls', 'Only pay when interested customers click your ad'] },
  { key: 'facebook', label: 'Facebook & WhatsApp Ads', ico: adLogo('facebook.svg'),
    title: 'Get direct inquiries on your WhatsApp', desc: "Skip long website forms. Connect interested customers straight to your team's WhatsApp with one tap.",
    points: ['1-click WhatsApp message button on every ad', 'Instant customer conversations and fast bookings', 'Targeted to families and buyers in your local area'] },
  { key: 'linkedin', label: 'LinkedIn B2B Ads', ico: adLogo('linkedin.svg'),
    title: 'Reach business owners and decision makers', desc: 'Put your business proposals directly in front of company directors, managers, and factory owners.',
    points: ['Target by exact job title, industry & company size', 'Sponsored product demos and case studies', 'Direct B2B quotations and demo requests'] },
  { key: 'amazon', label: 'Amazon & Prime Ads', ico: adLogo('amazon.svg'),
    title: 'Sell more products on Amazon', desc: 'Show your products right at the top of Amazon search when buyers are ready to order with 1-click.',
    points: ['Top-of-search Amazon Sponsored Product placement', 'Prime Video commercials and brand store design', 'Higher orders with lower advertising costs'] },
  { key: 'hotstar', label: 'JioHotstar / OTT Ads', ico: adLogo('jiohotstar.png'),
    title: 'Advertise during live cricket & movies', desc: 'Show your video ads to millions of viewers watching live sports matches and blockbuster OTT shows.',
    points: ['Video commercials during live cricket match overs', 'Big-screen Smart TV & mobile video distribution', 'Interactive buttons for showroom visits and test drives'] },
  { key: 'spotify', label: 'Spotify & Audio Ads', ico: adLogo('spotify.svg'),
    title: 'Reach listeners with audio commercials', desc: 'Speak directly to customers while they commute, workout, or listen to their favorite music and podcasts.',
    points: ['30-second clear voice audio commercial spots', 'Clickable promo cards with discount codes', 'Targeted by playlist genre and listener location'] },
];

const adTabs = $('#adTabs');
const adPanel = $('#adPanel');
if (adTabs) adTabs.innerHTML = ads.map((a, i) => `<button class="${i === 0 ? 'active' : ''}" data-i="${i}">${a.ico}${esc(a.label)}</button>`).join('');
const renderAd = (i) => {
  const a = ads[i];
  adPanel.innerHTML = `
    <div class="ad-visual"><div class="phone"><div class="phone-status"><span>9:41</span>${phoneStatSvg}</div>${screens[a.key]()}</div></div>
    <div class="ad-copy">
      <span class="ad-label">${a.ico.replace('ad-logo', 'ad-logo sm')}${esc(a.label)}</span>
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
