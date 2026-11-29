const img = (p) => (p.includes('/') ? `/assets/img/${p}` : `/assets/img/photos/${p}.jpg`);

const disciplines = [
  { tab: 'Google Ads', icon: '<i style="color:#4285f4">▲</i>', tabIcon: 'i-search',
    title: 'Google Search Ads', sub: 'Show up at the top of Google when people search for you',
    desc: 'When someone in Namakkal, Karur or anywhere in Tamil Nadu searches for what you sell, your ad appears at the top of Google. You pay only when someone clicks. We choose the right searches, block the wasteful ones and track every call.',
    items: ['Ads for the searches your customers actually type', 'Call and WhatsApp buttons on every ad', 'Wasteful searches blocked so your budget lasts', 'A weekly report of calls and enquiries'],
    bestFor: 'Shops, clinics and service businesses', image: 'marketing/google-search-ads.webp', link: '/digital-marketing/google-ads/' },
  { tab: 'Instagram & Facebook', icon: '<i class="sq-ico" style="background:linear-gradient(45deg,#f9a825,#e91e63,#7b1fa2)"><svg><use href="#s-ig"/></svg></i>', tabIcon: 'i-share',
    title: 'Instagram & Facebook Ads', sub: 'Ads people stop scrolling to watch',
    desc: 'We make photo and Reels ads for your business and show them to people in your town who are likely to buy. Interested customers can message you on WhatsApp in one tap.',
    items: ['Photo, carousel and Reels ads made for you', 'One-tap WhatsApp message button', 'Shown to people by area, age and interests', 'Ads tested and improved to lower your cost per enquiry'],
    bestFor: 'Shops, brands, restaurants and real estate', image: '1611162617213-7d7a39e9b1d7', link: '/digital-marketing/social-media-marketing/' },
  { tab: 'SEO Ranking', icon: '<i style="color:#16a34a">↗</i>', tabIcon: 'i-trend',
    title: 'SEO (Google Ranking)', sub: 'Get found on Google without paying for every click',
    desc: 'SEO means improving your website so Google shows it higher in normal search results. It takes a few months to build, but once you rank, the visitors keep coming without an ad bill.',
    items: ['Find the words your customers search for', 'Fix slow pages and technical problems', 'Helpful pages for each of your services', 'Show up in ChatGPT and Google AI answers too'],
    bestFor: 'Any business planning for the long term', image: '1571786256017-aee7a0c009b6', link: '/digital-marketing/seo/' },
  { tab: 'Google Maps', icon: '<i style="color:#ea4335"><svg><use href="#i-pin"/></svg></i>', tabIcon: 'i-pin',
    title: 'Google Maps Ranking', sub: 'Be one of the first businesses people see on the map',
    desc: 'When people search "near me", Google shows a map with three businesses on top. We improve your Google Business Profile, photos and reviews so you have the best chance of being one of them.',
    items: ['Google Business Profile set up and verified', 'Correct details, photos and posts', 'Same name, address and phone on every directory', 'An easy way for happy customers to leave reviews'],
    bestFor: 'Shops, clinics, showrooms and workshops', image: '1526778548025-fa2f459cd5c1', link: '/digital-marketing/local-seo/' },
  { tab: 'More Enquiries', icon: '<i style="color:#7c3aed">◎</i>', tabIcon: 'i-target',
    title: 'Turn Visitors Into Enquiries', sub: 'Get more calls from the visitors you already have',
    desc: 'Many websites get visitors but few calls. We find where people give up, make your pages clearer, and make it easier to call, WhatsApp or fill a form.',
    items: ['Find where visitors leave your website', 'Clearer headlines and simpler forms', 'Call and WhatsApp buttons in the right places', 'Test small changes and keep what works'],
    bestFor: 'Businesses already getting website visitors', image: '1551836022-d5d88e9218df', link: '/digital-marketing/conversion-rate-optimization/' },
  { tab: 'Lead Tracking', icon: '<i style="color:#0ea5e9"><svg><use href="#i-chart"/></svg></i>', tabIcon: 'i-chart',
    title: 'Call & Enquiry Tracking', sub: 'Know exactly where every customer came from',
    desc: 'We set up tracking so you can see which ad, search or post brought each call, WhatsApp message and form, and we put it all in one simple report.',
    items: ['Track calls, WhatsApp messages and forms', 'See which ad or channel each enquiry came from', 'One simple report, every week', 'Instant WhatsApp or SMS alert for new enquiries'],
    bestFor: 'Anyone spending money on ads', image: '1551288049-bebda4e38f71', link: '/digital-marketing/seo/' },
];

const tabIcons = {
  'i-search': '<svg><use href="#i-search"/></svg>',
  'i-share': '<svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/></g></svg>',
  'i-trend': '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m3 17 6-6 4 4 8-8M15 7h6v6"/></svg>',
  'i-pin': '<svg><use href="#i-pin"/></svg>',
  'i-target': '<svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></g></svg>',
  'i-chart': '<svg><use href="#i-chart"/></svg>',
};

const dmTabs = $('#dmTabs');
const dmPanel = $('#dmPanel');
dmTabs.innerHTML = disciplines.map((d, i) => `<button class="${i === 0 ? 'active' : ''}" data-i="${i}">${tabIcons[d.tabIcon]}${esc(d.tab)}</button>`).join('');
const renderDiscipline = (i) => {
  const d = disciplines[i];
  dmPanel.innerHTML = `
    <div class="dm-panel-copy">
      <div class="dm-title"><span class="dm-icon">${d.icon}</span><h3>${esc(d.title)}</h3></div>
      <h4>${esc(d.sub)}</h4>
      <p>${esc(d.desc)}</p>
      <div class="deliverables"><small>What's included:</small><ul>${d.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <div class="dm-actions">
        <button type="button" class="btn btn-black" data-consult>Book a Free Call <img src="/assets/img/mark.png" alt=""></button>
        <a class="btn btn-outline sm" href="${d.link}">Learn More <svg><use href="#i-arrow-ur"/></svg><img src="/assets/img/mark.png" alt=""></a>
      </div>
    </div>
    <div class="dm-panel-media">
      <img src="${img(d.image)}" alt="${esc(d.title)}">
      <div class="outcome"><div><small>Best for</small><b>${esc(d.bestFor)}</b></div><button type="button" class="btn btn-black xs" data-consult>Ask Us <svg><use href="#i-arrow"/></svg></button></div>
    </div>`;
};
dmTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  dmTabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
  renderDiscipline(+btn.dataset.i);
});
renderDiscipline(0);

const industries = [
  { eyebrow: 'Industrial & Exporters', name: 'B2B & Manufacturing', image: 'b2b', link: '/industries/b2b/',
    desc: 'Reach factory owners, traders and bulk buyers who are searching for a supplier like you.',
    items: ['Google Search ads for bulk commercial inquiries', 'LinkedIn ads to company owners and managers', 'Direct WhatsApp inquiries for your sales team'] },
  { eyebrow: 'Online & Retail Brands', name: 'Retail & E-Commerce', image: 'industries/ecommerce.png', link: '/industries/ecommerce/',
    desc: 'Get more online orders and more customers who come back to buy again.',
    items: ['Instagram and Facebook video ads that bring orders', 'Google Shopping ads for people ready to buy', 'WhatsApp cart recovery and repeat order reminders'] },
  { eyebrow: 'Doctors & Hospitals', name: 'Healthcare & Clinics', image: 'healthcare', link: '/industries/healthcare/',
    desc: 'Help local patients easily find your clinic, trust your specialists, and book appointments.',
    items: ['Google Maps ranking so nearby patients find you first', 'Direct click-to-call ads for urgent appointments', 'Doctor video profiles that build trust in your care'] },
  { eyebrow: 'Developers & Promoters', name: 'Real Estate & Builders', image: 'industries/real-estate.png', link: '/industries/real-estate/',
    desc: 'Get genuine home buyers who can afford your project, and book real site visits.',
    items: ['Enquiry forms that filter out casual callers', 'Project walkthrough videos on Instagram and YouTube', 'Instant lead delivery straight to your sales team'] },
  { eyebrow: 'Institutions & Academies', name: 'Education & Colleges', image: 'industries/education.png', link: '/industries/education/',
    desc: 'Fill admission seats and build trust with parents during admission season.',
    items: ['Ads for students searching for your courses', 'Campus life reels and alumni success stories', 'WhatsApp counseling buttons for instant admissions'] },
  { eyebrow: 'Dealerships & Showrooms', name: 'Automotive & EV', image: '1593941707882-a5bba14938c7', link: '/industries/automotive/',
    desc: 'Bring more people to your showroom and book more test drives.',
    items: ['Local ads targeted around your dealership area', 'Easy 1-tap test drive booking on WhatsApp', 'Google search visibility for price and model queries'] },
];

const indList = $('#indList');
const indPanel = $('#indPanel');
indList.innerHTML = industries.map((d, i) => `
  <button class="${i === 0 ? 'active' : ''}" data-i="${i}"><span><small>${esc(d.eyebrow)}</small><b>${esc(d.name)}</b></span><i><svg><use href="#i-arrow"/></svg></i></button>`).join('');
const renderIndustry = (i) => {
  const d = industries[i];
  indPanel.innerHTML = `
    <div class="picker-media"><img src="${img(d.image)}" alt="${esc(d.name)}"><div><small>${esc(d.eyebrow)}</small><h3>${esc(d.name)}</h3></div></div>
    <div class="picker-body">
      <p>${esc(d.desc)}</p>
      <small class="label">What we deliver:</small>
      <ul class="checks">${d.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="picker-foot"><a href="${d.link}">View ${esc(d.name)} Details <svg><use href="#i-arrow"/></svg></a><button type="button" class="btn btn-navy-solid" data-consult>Discuss Your Business</button></div>
    </div>`;
};
indList.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  indList.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
  renderIndustry(+btn.dataset.i);
});
renderIndustry(0);
