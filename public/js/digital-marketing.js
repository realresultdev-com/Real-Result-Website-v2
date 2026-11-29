const img = (p) => (p.includes('/') ? `/assets/img/${p}` : `/assets/img/photos/${p}.jpg`);

const disciplines = [
  { tab: 'Google Ads', icon: '<i style="color:#4285f4">▲</i>', tabIcon: 'i-search',
    title: 'Google Search Ads & PPC', sub: 'Capture Active Buyers at the Exact Moment of Commercial Intent',
    desc: 'We design rigorous Alpha/Beta search account architectures, negative keyword shields, and value-based bidding algorithms to capture high-intent enterprise buyers and commercial shoppers with minimal CPC waste.',
    items: ['Alpha/Beta keyword segregation & search query mining', 'Automated value-based Smart Bidding & offline conversion imports', 'Direct Click-to-Call & high-converting lead extensions', 'Sub-second landing page testing for 10/10 Quality Score'],
    outcome: '+45% to +75%', image: 'marketing/google-search-ads.webp', link: '/digital-marketing/google-ads/' },
  { tab: 'Instagram & Meta', icon: '<i class="sq-ico" style="background:linear-gradient(45deg,#f9a825,#e91e63,#7b1fa2)"><svg><use href="#s-ig"/></svg></i>', tabIcon: 'i-share',
    title: 'Instagram & Facebook Ads', sub: 'Stop the Scroll with High-Converting Visual & Reel Ads',
    desc: 'Target decision makers and retail buyers across Meta. We produce high-impact photo and Reels video ads, coupled with 1-click WhatsApp lead routing and AI lookalike audience targeting.',
    items: ['High-converting Reels, carousel, and video creative production', '1-click Direct-to-WhatsApp conversational ad funnels', 'Precise geo-radius, demographic, and interest audience targeting', 'Rapid A/B multivariate testing to slash cost-per-lead (CPL)'],
    outcome: '+50% to +85%', image: '1611162617213-7d7a39e9b1d7', link: '/digital-marketing/social-media-marketing/' },
  { tab: 'SEO Ranking', icon: '<i style="color:#16a34a">↗</i>', tabIcon: 'i-trend',
    title: 'Search Engine Optimization (SEO)', sub: 'Build Long-Term #1 Organic Rankings That Compound Monthly',
    desc: 'Beyond basic blogs: we build programmatic SEO database architectures, optimize Core Web Vitals to sub-second load times, and execute technical crawl budget management for compounding organic pipelines.',
    items: ['Technical Core Web Vitals engineering & crawl budget optimization', 'Programmatic SEO template architectures for high-intent queries', 'Generative Engine Optimization (GEO) for ChatGPT & Perplexity', 'High-authority editorial link building and data journalism PR'],
    outcome: '+55% to +110%', image: '1571786256017-aee7a0c009b6', link: '/digital-marketing/seo/' },
  { tab: 'Google Maps', icon: '<i style="color:#ea4335"><svg><use href="#i-pin"/></svg></i>', tabIcon: 'i-pin',
    title: 'Google Maps & Local SEO', sub: 'Dominate Google Maps 3-Pack for High-Intent Local Searches',
    desc: 'We optimize your Google Business Profile, geo-tagged photo citations, and customer review velocity so customers in your target city contact you first before nearby competitors.',
    items: ['Google Business Profile (GBP) audit, verification & optimization', "Local 3-Pack map ranking optimization for 'near me' commercial queries", 'NAP directory citation consistency across 50+ local platforms', 'Automated WhatsApp review generation and response strategy'],
    outcome: '+70% to +140%', image: '1526778548025-fa2f459cd5c1', link: '/digital-marketing/local-seo/' },
  { tab: 'CRO & Funnels', icon: '<i style="color:#7c3aed">◎</i>', tabIcon: 'i-target',
    title: 'Conversion Rate Optimization (CRO)', sub: 'Turn More Paid & Organic Visitors into Qualified Inquiries',
    desc: 'Driving traffic is only half the battle. We conduct user session recordings, heatmaps, and continuous multivariate A/B testing on headlines, form friction, pricing tables, and checkout flows to lift conversion rates by 40–80%.',
    items: ['Full-funnel drop-off analytics & user session friction audits', 'Continuous multivariate A/B testing on landing page variants', 'High-converting pricing calculators & interactive lead qualifiers', 'Post-click personalization based on ad creative & search term'],
    outcome: '+40% to +80%', image: '1551836022-d5d88e9218df', link: '/digital-marketing/conversion-rate-optimization/' },
  { tab: 'Lead Analytics', icon: '<i style="color:#0ea5e9"><svg><use href="#i-chart"/></svg></i>', tabIcon: 'i-chart',
    title: 'Lead Tracking & Analytics', sub: 'First-Party Data, Server-Side Tracking & True Multi-Touch ROAS',
    desc: 'Eliminate attribution guesswork. We set up server-side Google Tag Manager (GTM), GA4 BigQuery export pipelines, and CRM integration to attribute pipeline and revenue accurately across all marketing touchpoints.',
    items: ['Dynamic Number Insertion (DNI) & WhatsApp lead source attribution', 'Server-side GTM tagging resilient to iOS & browser ad blockers', 'Real-time executive Looker Studio ROI dashboard setup', 'Instant SMS, WhatsApp & CRM lead notifications for your sales team'],
    outcome: '100% Signal Integrity', image: '1551288049-bebda4e38f71', link: '/digital-marketing/seo/' },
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
      <div class="deliverables"><small>Enterprise Deliverables &amp; Campaign Architecture:</small><ul>${d.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <div class="dm-actions">
        <button type="button" class="btn btn-black" data-consult>Book Strategy Call for ${esc(d.title)} <img src="/assets/img/mark.png" alt=""></button>
        <a class="btn btn-outline sm" href="${d.link}">Explore Technical Breakdown <svg><use href="#i-arrow-ur"/></svg><img src="/assets/img/mark.png" alt=""></a>
      </div>
    </div>
    <div class="dm-panel-media">
      <img src="${img(d.image)}" alt="${esc(d.title)}">
      <div class="outcome"><div><small>Expected Growth Outcome</small><b>${esc(d.outcome)}</b></div><button type="button" class="btn btn-black xs" data-consult>Get Scope <svg><use href="#i-arrow"/></svg></button></div>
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
    desc: 'Reach corporate buyers, factory owners, and bulk distributors who are actively looking for suppliers.',
    items: ['Google Search ads for bulk commercial inquiries', 'LinkedIn outreach to corporate decision-makers', 'Direct WhatsApp inquiries for your sales team'] },
  { eyebrow: 'Online & Retail Brands', name: 'Retail & E-Commerce', image: 'industries/ecommerce.png', link: '/industries/ecommerce/',
    desc: 'Get more daily orders, higher order values, and repeat buyers through high-performing ads.',
    items: ['Instagram and Meta video ads that drive direct sales', 'Google Shopping campaigns for high-intent shoppers', 'WhatsApp cart recovery and repeat order reminders'] },
  { eyebrow: 'Doctors & Hospitals', name: 'Healthcare & Clinics', image: 'healthcare', link: '/industries/healthcare/',
    desc: 'Help local patients easily find your clinic, trust your specialists, and book appointments.',
    items: ['Google Maps ranking so nearby patients find you first', 'Direct click-to-call ads for urgent appointments', 'Doctor video profiles that build trust in your care'] },
  { eyebrow: 'Developers & Promoters', name: 'Real Estate & Builders', image: 'industries/real-estate.png', link: '/industries/real-estate/',
    desc: 'Attract genuine, budget-verified homebuyers and book confirmed site visits for your projects.',
    items: ['Qualified lead forms to filter out casual callers', 'Project walkthrough videos on Instagram and YouTube', 'Instant lead delivery straight to your sales team'] },
  { eyebrow: 'Institutions & Academies', name: 'Education & Colleges', image: 'industries/education.png', link: '/industries/education/',
    desc: 'Fill student admission seats and build institutional reputation during peak admission seasons.',
    items: ['Targeted course search ads across South India', 'Campus life reels and alumni success stories', 'WhatsApp counseling buttons for instant admissions'] },
  { eyebrow: 'Dealerships & Showrooms', name: 'Automotive & EV', image: '1593941707882-a5bba14938c7', link: '/industries/automotive/',
    desc: 'Drive local showroom footfall, book test drives, and sell more vehicles every month.',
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
