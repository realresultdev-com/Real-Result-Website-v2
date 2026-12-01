const typed = $('#typed');
if (typed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const phrases = ['Get More Customers.', 'Scale Your Revenue.', 'Build Custom Apps.', 'Get Real Results.'];
  let p = 0, i = phrases[0].length, deleting = false;
  const tick = () => {
    const text = phrases[p];
    i += deleting ? -1 : 1;
    typed.textContent = text.slice(0, i);
    let delay = deleting ? 54 : (text[i - 1] === ' ' ? 196 : 98);
    if (!deleting && i === text.length) { deleting = true; delay = 2200; }
    else if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 300; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2200);
}

const clients = [
  ['pks-natural-foods', 'PKS Natural Foods'], ['nava-supermarket', 'Nava Supermarket'], ['matha-supermarket', 'Matha Supermarket'],
  ['shree-velan', 'Shree Velan'], ['anikart', 'Anikart Online'], ['harsh-masala', 'Harsh Masala'], ['buddy-mattress', 'Buddy Mattress'],
  ['bb-waters', 'BB Waters (Boopathi Brothers)'], ['run-hitech-solar', 'Run Hitech Solar'], ['national-traders', 'National Traders'],
  ['property-paradise', 'Property Paradise'], ['lotus-valley', 'Lotus Valley Developers'], ['sri-karthi-housing', 'Sri Karthi Housing'],
  ['sk-elite-properties', 'SK Elite Properties'], ['muthu-real-estate', 'Muthu Real Estate'], ['dgr-housing', 'DGR Housing'],
  ['sm-constructions', 'SM Constructions'], ['veedu-veetumanai-santhai', 'Veedu Veetumanai Santhai'], ['vedhav-academy', 'Vedhav Academy'],
  ['rosan-coaching', 'Rosan Coaching Centre'], ['kandhasamy-kandar-school', 'Kandhasamy Kandar School'], ['ssa-consulting', 'SSA Career Consulting'],
  ['willow-foundation', 'Willow Foundation'], ['rishabam-foundation', 'Rishabam Foundation'], ['aasskaar', 'Aasskaar'], ['vasavi-yatra', 'Vasavi Yatra & Tours'],
];
const clientHtml = clients.map(([file, name]) =>
  `<a class="client-logo" href="/about/#clients" title="${esc(name)}"><img src="/assets/img/clients/${file}.png" alt="${esc(name)} logo" loading="lazy"></a>`
).join('');
// Pages built from the home layout (e.g. the Namakkal home) may leave sections out.
if ($('#clientTrack')) $('#clientTrack').innerHTML = clientHtml + clientHtml.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');

const skills = [
  ['iOS Development', '#000', ''], ['Android Development', '#3ddc84', '◆'], ['Google Ads', '#fff;color:#4285f4;border:1px solid #eee', '▲'],
  ['Meta Ads', '#0866ff', '∞'], ['Web Development', '#0f172a;color:#61dafb', '⚛'], ['SEO & GEO', '#fff;color:#ea4335;border:1px solid #eee', 'G'],
  ['YouTube Ads', '#ff0000', '▶'], ['AI Automation', '#10a37f', '⬢'], ['Custom ERP', '#5b5bd6', '≡'],
];
const skillHtml = skills.map(([name, bg, icon]) => `<span class="skill"><i style="background:${bg}">${icon}</i>${esc(name)}</span>`).join('');
if ($('#skillTrack')) $('#skillTrack').innerHTML = skillHtml + skillHtml;

// Small brand marks for the story tabs. Nike and Apple follow the tab text colour; the others keep their own colours.
const brandIcons = {
  Nike: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 7.8 6.44 15.28c-1.46.62-2.68.92-3.67.92-1.12 0-1.93-.39-2.44-1.17-.32-.5-.41-1.14-.28-1.92.13-.77.48-1.6 1.04-2.48.47-.71 1.23-1.64 2.3-2.8a6.1 6.1 0 0 0-.79 1.85c-.28 1.2-.03 2.07.76 2.63.37.26.89.39 1.54.39.52 0 1.11-.08 1.76-.25z"/></svg>',
  Apple: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.37 1.43c0 1.14-.49 2.27-1.18 3.08-.74.9-1.99 1.57-2.98 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.57-2.27 1.2-2.98.81-.94 2.15-1.64 3.25-1.68.03.13.05.28.05.43zm4.57 15.71c-.03.07-.47 1.58-1.52 3.12-.95 1.34-1.94 2.71-3.43 2.71-1.52 0-1.9-.88-3.63-.88-1.7 0-2.3.91-3.67.91-1.38 0-2.33-1.26-3.43-2.8-1.29-1.82-2.32-4.63-2.32-7.28 0-4.28 2.8-6.55 5.55-6.55 1.45 0 2.68.95 3.6.95.87 0 2.23-1 3.86-1 .64 0 2.92.06 4.42 2.19-.12.07-2.63 1.53-2.63 4.63 0 3.71 3.29 4.99 3.33 5.01z"/></svg>',
  'Coca-Cola': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#e41e2b"/><path d="M4.5 13.2c2.4-2.6 4.6 1.4 7.5-.9 2.9-2.3 5-1.6 7.5.3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
  Pepsi: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff" stroke="#d4d4d4" stroke-width=".8"/><path d="M1.6 9.4A11 11 0 0 1 22.4 9.4C17.4 6.6 9.8 13.4 1.6 9.4z" fill="#e32934"/><path d="M1.3 14.2c6-3.2 14.6 3.6 21.4-.4A11 11 0 0 1 1.3 14.2z" fill="#004b93"/></svg>',
  Spotify: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1db954"/><path d="M6.4 9.2c3.9-1.2 8-.9 11.3 1M7 12.4c3.2-.9 6.6-.6 9.3.9M7.7 15.3c2.5-.6 5.1-.4 7.3.7" fill="none" stroke="#121212" stroke-width="1.7" stroke-linecap="round"/></svg>',
};
const stories = [
  { brand: 'Nike', year: '1988', color: '#111', bg: 'url(/assets/img/photos/nike.jpg)',
    title: "How Nike 10x'd revenue from $877M to $9.2 Billion",
    text: "In 1988, Nike was losing to Reebok. Instead of advertising shoe soles and technical features, they launched 'Just Do It'—celebrating the grit of everyday runners and athletes.",
    before: ['$877M', 'Revenue stuck trailing competitors'], after: ['$9.2B', '10x revenue growth in 10 years'],
    quote: "Customers don't buy technical specs—they buy who your brand helps them become." },
  { brand: 'Apple', year: '1984', color: '#555', bg: 'url(/assets/img/photos/1517336714731-489689fd1ca8.jpg)',
    title: 'Creating the personal computer market with one ad',
    text: 'Computers were seen as cold corporate machines owned only by big companies. Apple aired a single 60-second ad positioning Macintosh as a tool for creative individuals.',
    before: ['0%', 'Homes owning personal computers'], after: ['$155M', 'Macintoshes sold in first 100 days'],
    quote: 'A strong brand story can create an entirely new market overnight.' },
  { brand: 'Coca-Cola', year: '2014', color: '#e41e2b', bg: 'url(/assets/img/photos/1622483767028-3f66f32aef97.jpg)',
    title: 'Reversing a 10-year sales decline by printing names on bottles',
    text: 'Soda sales were dropping as youth moved away from sugary drinks. Coca-Cola replaced its logo with 250 common names, turning everyday drinks into personal gifts.',
    before: ['-1.2%', 'Consecutive annual sales drop'], after: ['+2.5%', 'Sales surge with 250M+ bottles sold'],
    quote: 'Personalization turns an ordinary product into an emotional experience.' },
  { brand: 'Pepsi', year: '1992', color: '#004b93', bg: 'url(/assets/img/photos/1553456558-aff63285bdd1.jpg)',
    title: 'Beating a 70-year market leader in grocery aisles',
    text: 'Coca-Cola dominated 70% of soda sales. Pepsi ran blind taste tests across shopping malls proving people preferred Pepsi, turning skepticism into record sales.',
    before: ['70%+', 'Competitor retail monopoly'], after: ['#1', 'Beat Coke in US supermarket sales'],
    quote: "Direct, undeniable proof can break an entrenched competitor's hold." },
  { brand: 'Spotify', year: '2020+', color: '#1db954', bg: 'url(/assets/img/photos/1514525253161-7a46d19cd819.jpg)',
    title: 'Turning user data into a viral annual social phenomenon',
    text: 'All streaming apps have the exact same songs for the same price. Spotify used listening data to create customized year-end cards that users proudly share online for free.',
    before: ['0', 'Organic sharing between subscribers'], after: ['120M+', 'Users sharing their Wrapped on social media'],
    quote: 'When you give customers a way to express themselves, they do your marketing for you.' },
];
const storyTabs = $('#storyTabs');
const storyCard = $('#storyCard');
if (storyTabs) storyTabs.innerHTML = stories.map((s, i) =>
  `<button class="${i === 0 ? 'active' : ''}" data-i="${i}"><span class="brand-ico" aria-hidden="true">${brandIcons[s.brand] || ''}</span>${s.brand} <span class="year">${s.year}</span></button>`
).join('');
const renderStory = (i) => {
  const s = stories[i];
  storyCard.style.animation = 'none';
  void storyCard.offsetWidth;
  storyCard.style.animation = '';
  storyCard.innerHTML = `
    <div class="story-media" style="background-image:${s.bg}"><span>${s.brand}</span></div>
    <div class="story-body">
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
      <div class="ba">
        <div><small>Before</small><strong>${esc(s.before[0])}</strong><span>${esc(s.before[1])}</span></div>
        <div class="after"><small>After Marketing</small><strong>${esc(s.after[0])}</strong><span>${esc(s.after[1])}</span></div>
      </div>
      <div class="takeaway">
        <div><small>KEY TAKEAWAY</small><p>"${esc(s.quote)}"</p></div>
        <button type="button" class="btn btn-black" data-consult>Grow Your Brand <svg><use href="#i-arrow-ur"/></svg></button>
      </div>
    </div>`;
};
storyTabs?.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  storyTabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
  renderStory(+btn.dataset.i);
});
if (storyCard) renderStory(0);

const industries = [
  { name: 'Healthcare', img: 'photos/healthcare.jpg', slug: 'healthcare', practice: 'Healthcare Marketing',
    sub: 'More patient bookings for hospitals, clinics and dentists',
    desc: 'When someone in Namakkal or Karur searches for a doctor, your clinic should be one of the first they see. We set up your Google Maps listing, run ads for your treatments, and help happy patients leave reviews.',
    points: ['Google Maps listing for your clinic', 'Ads for specific treatments', 'More genuine patient reviews'] },
  { name: 'B2B', img: 'photos/b2b.jpg', slug: 'b2b', practice: 'B2B Marketing',
    sub: 'Enquiries from other businesses for manufacturers and suppliers',
    desc: 'If you sell to other businesses, like textiles, machinery or raw materials, buyers usually search online before they call. We make sure they find you, and we follow up with LinkedIn and Google ads aimed at the right companies.',
    points: ['Website with your full product range', 'Google ads for buyer searches', 'LinkedIn ads to decision makers'] },
  { name: 'Finance', img: 'industries/finance.png', slug: 'finance', practice: 'Finance Marketing',
    sub: 'Loan, insurance and investment enquiries you can trust',
    desc: 'People need to trust you before they share money matters. We build a clear, trustworthy website and run ads that follow advertising rules for loans, insurance and investments, so the enquiries you get are real.',
    points: ['Trustworthy website and reviews', 'Ads that follow finance rules', 'Simple enquiry and EMI forms'] },
  { name: 'Real Estate', img: 'industries/real-estate.png', slug: 'real-estate', practice: 'Real Estate Marketing',
    sub: 'Site visits from buyers who are ready to buy',
    desc: 'For plots, villas and apartments, the goal is a real site visit, not just a phone number. Our ads and landing pages ask the right questions first, so your sales team spends time with serious buyers.',
    points: ['Ads for each project or layout', 'Walkthrough videos and photos', 'Enquiries checked for budget and location'] },
  { name: 'Education', img: 'industries/education.png', slug: 'education', practice: 'Education Marketing',
    sub: 'More admissions for schools, colleges and coaching centres',
    desc: 'Parents and students compare schools online long before admission season. We plan your campaigns around the admission calendar and share real results and student stories that parents trust.',
    points: ['Campaigns timed for admission season', 'Ads for parents and for students', 'Results and alumni stories'] },
  { name: 'Ecommerce', img: 'industries/ecommerce.png', slug: 'ecommerce', practice: 'Ecommerce Marketing',
    sub: 'More online orders for shops and brands',
    desc: 'We build online stores that are easy to buy from on a mobile phone, then bring shoppers through Google Shopping and Instagram and Facebook ads. We watch the cost of every order so your ads stay profitable.',
    points: ['Easy-to-use online store', 'Google Shopping and Instagram ads', 'Repeat orders through WhatsApp and email'] },
  { name: 'Skincare & Beauty', img: 'photos/b2b.jpg', slug: 'skincare-beauty', practice: 'Beauty Marketing',
    sub: 'Customers who trust your products and buy again',
    desc: 'Beauty buyers want to know what is inside a product and whether it works. We show real ingredients, real customer results and short Reels videos, and we make it easy for happy customers to order again.',
    points: ['Clear ingredient information', 'Reels with real customers', 'Simple re-order reminders'] },
  { name: 'Home Decor', img: 'photos/homedecor.jpg', slug: 'home-decor', practice: 'Home Decor Marketing',
    sub: 'Showroom visits and orders for furniture and interiors',
    desc: 'Furniture and interiors sell on looks. We create photo galleries and Instagram content that show your products in real homes, and run ads that bring people into your showroom.',
    points: ['Photo galleries of real rooms', 'Instagram and Pinterest content', 'Ads that bring showroom visits'] },
  { name: 'EV', img: 'photos/ev.jpg', slug: 'ev', practice: 'EV Marketing',
    sub: 'Test-drive bookings for electric scooters, cars and autos',
    desc: 'Most people still have questions about charging, range and running cost. We answer them in simple videos and posts, then run local ads that bring test-drive bookings to your showroom.',
    points: ['Simple videos on charging and savings', 'Local ads for test drives', 'Google Maps listing for your showroom'] },
  { name: 'Automotive', img: 'photos/automotive.jpg', slug: 'automotive', practice: 'Automotive Marketing',
    sub: 'Showroom visits, service bookings and spare part sales',
    desc: 'From new vehicle launches to service reminders, we help dealers and workshops in Namakkal, Karur and nearby towns get steady walk-ins, bookings and calls.',
    points: ['Ads for new launches and offers', 'Online service booking', 'Ads aimed at customers within reach of your showroom'] },
  { name: 'Travel & Tourism', img: 'industries/tourism.png', slug: 'travel-tourism', practice: 'Travel Marketing',
    sub: 'Direct bookings for hotels, resorts and tour operators',
    desc: 'Every booking that comes through a travel website costs you commission. We help guests book directly with you, using beautiful photos, simple booking pages and WhatsApp enquiries.',
    points: ['Photos and videos of your property', 'Simple direct booking page', 'WhatsApp enquiries for tour packages'] },
];
if ($('#industryStack')) $('#industryStack').innerHTML = industries.map((d, i) => `
  <article class="ind-card" style="--i:${i}">
    <div class="ind-body">
      <h3>${esc(d.name)} Digital Marketing</h3>
      <p class="ind-sub">${esc(d.sub)}</p>
      <p class="ind-desc">${esc(d.desc)}</p>
      <div class="ind-points">${d.points.map((p) => `<span>${esc(p)}</span>`).join('')}</div>
      <div class="ind-actions">
        <a href="/industries/${d.slug}/" class="btn btn-black">See ${esc(d.practice)} <svg><use href="#i-arrow"/></svg></a>
        <button type="button" class="btn btn-outline" data-consult>Book a Free Call</button>
      </div>
    </div>
    <div class="ind-media"><img src="/assets/img/${d.img}" alt="${esc(d.name)} Digital Marketing" loading="lazy"></div>
  </article>`).join('');
