const sectors = [
  { key: 'healthcare', group: 'tech', name: 'Healthcare', practice: 'Healthcare', img: 'photos/healthcare.jpg', alt: 'Doctor with stethoscope consulting patient in a clinic',
    sub: 'More patient bookings for hospitals, clinics and dentists',
    desc: 'Help patients in Namakkal, Karur and nearby towns find your clinic, trust your doctors and book an appointment, with honest ads that follow medical rules.',
    tags: ['Hospitals', 'Clinics & Specialists', 'Dental & Skin Clinics'] },
  { key: 'b2b', group: 'b2b', name: 'B2B', practice: 'B2B', img: 'photos/b2b.jpg', alt: 'Business team meeting around a table',
    sub: 'Enquiries from other businesses for manufacturers and suppliers',
    desc: 'If you sell to other businesses, we help buyers find you on Google, see your products clearly and send an enquiry, with LinkedIn ads to reach decision makers.',
    tags: ['Manufacturers', 'Distributors & Traders', 'Exporters'] },
  { key: 'finance', group: 'tech', name: 'Finance', practice: 'Finance', img: 'industries/finance.png', alt: 'Money bags with rupee symbol and houses',
    sub: 'Loan, insurance and investment enquiries you can trust',
    desc: 'A trustworthy website and ads that follow the rules for financial services, so the loan, insurance and investment enquiries you get are from real customers.',
    tags: ['Loan Providers & NBFCs', 'Gold Loans', 'Insurance & Investments'] },
  { key: 'real-estate', group: 'consumer', name: 'Real Estate', practice: 'Real Estate', img: 'industries/real-estate.png', alt: 'Villas and homes in a residential project',
    sub: 'Site visits from buyers who are ready to buy',
    desc: 'Ads and project pages that show clear photos, videos and prices, and ask about budget first, so your sales team meets serious buyers.',
    tags: ['Plots & Layouts', 'Villas & Apartments', 'Real Estate Agents'] },
  { key: 'education', group: 'tech', name: 'Education', practice: 'Education', img: 'industries/education.png', alt: 'Students and graduation cap for school and college admissions',
    sub: 'More admissions for schools, colleges and coaching centres',
    desc: 'Campaigns timed for admission season, with real results and student stories that parents trust, and quick replies to every enquiry.',
    tags: ['Colleges', 'Schools', 'Coaching Centres'] },
  { key: 'ecommerce', group: 'consumer', name: 'Ecommerce', practice: 'Ecommerce', img: 'industries/ecommerce.png', alt: 'Online store packages on a laptop with a shopping cart',
    sub: 'More online orders for shops and brands',
    desc: 'An online store that is easy to buy from on a phone, ads with good photos and videos, and reminders that bring customers back to buy again.',
    tags: ['Clothing & Fashion', 'Food & Spices', 'Health & Home Products'] },
  { key: 'skincare-beauty', group: 'consumer', name: 'Skincare & Beauty', practice: 'Beauty', img: 'photos/1571781926291-c477ebfd024b.jpg', alt: 'Skincare bottles and cosmetic jars',
    sub: 'Customers who trust your products and buy again',
    desc: 'Honest ingredient information, real customer videos and good-looking Instagram content, plus simple reminders to re-order.',
    tags: ['Skincare Brands', 'Herbal & Ayurvedic', 'Salons'] },
  { key: 'home-decor', group: 'consumer', name: 'Home Decor', practice: 'Home Decor', img: 'photos/homedecor.jpg', alt: 'Modern living room with furniture',
    sub: 'Showroom visits and orders for furniture and interiors',
    desc: 'Photos and videos of your products in real homes, shared on Instagram and Pinterest, with ads that bring people into your showroom.',
    tags: ['Furniture Showrooms', 'Interior Designers', 'Lighting & Decor'] },
  { key: 'ev', group: 'consumer', name: 'Electric Vehicles', practice: 'EV', img: 'photos/ev.jpg', alt: 'Electric vehicle charging',
    sub: 'Test-drive bookings for electric scooters, cars and autos',
    desc: 'Simple videos that answer questions about charging and running cost, and local ads that bring test-drive bookings to your showroom.',
    tags: ['Scooter & Bike Dealers', 'Car Dealers', 'Electric Autos'] },
  { key: 'automotive', group: 'consumer', name: 'Automotive', practice: 'Automotive', img: 'photos/automotive.jpg', alt: 'Vehicle showroom',
    sub: 'Showroom visits, service bookings and spare part sales',
    desc: 'Local ads for nearby buyers, pre-booking pages for new launches, and WhatsApp service reminders that keep your workshop busy.',
    tags: ['Car & Bike Dealers', 'Service Centres', 'Spare Parts'] },
  { key: 'travel-tourism', group: 'consumer', name: 'Travel & Tourism', practice: 'Travel', img: 'industries/tourism.png', alt: 'Travellers with luggage and a resort on a phone screen',
    sub: 'Direct bookings for hotels, resorts and tour operators',
    desc: 'Beautiful photos, a simple booking page and quick WhatsApp replies, so more guests book directly and you pay less commission.',
    tags: ['Hotels & Resorts', 'Tour & Pilgrimage Operators', 'Homestays'] },
];

const indCards = $('#indCards');
indCards.innerHTML = sectors.map((s) => `
  <article class="sector-card" data-key="${s.key}" data-group="${s.group}">
    <img src="/assets/img/${s.img}" alt="${esc(s.alt)}" loading="lazy">
    <div class="sector-body">
      <h3>${esc(s.name)} Digital Marketing</h3>
      <p class="sector-sub">${esc(s.sub)}</p>
      <p class="sector-desc">${esc(s.desc)}</p>
      <div class="sector-tags">${s.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      <div class="sector-foot"><a href="/industries/${s.key}/">See ${esc(s.practice)} Marketing <svg><use href="#i-arrow"/></svg></a><button type="button" data-consult>Consult</button></div>
    </div>
  </article>`).join('');

const groups = $('#indGroups');
const chips = $('#indChips');
const setActive = (bar, btn) => bar.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
const filter = (test) => indCards.querySelectorAll('.sector-card').forEach((c) => { c.hidden = !test(c); });

groups.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  setActive(groups, btn);
  setActive(chips, chips.querySelector('[data-key="all"]'));
  const g = btn.dataset.group;
  filter((c) => g === 'all' || c.dataset.group === g);
});
chips.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  setActive(chips, btn);
  setActive(groups, groups.querySelector('[data-group="all"]'));
  const k = btn.dataset.key;
  filter((c) => k === 'all' || c.dataset.key === k);
});
