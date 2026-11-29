const sectors = [
  { key: 'healthcare', group: 'tech', name: 'Healthcare', practice: 'Healthcare', img: 'photos/healthcare.jpg', alt: 'Doctor with stethoscope consulting patient in modern healthcare clinic',
    sub: 'Diagnostic Trust, Patient Acquisition & Clinic Growth',
    desc: 'Propel your hospital, clinic, or medical practice with patient-centric digital marketing, high-intent treatment search dominance, doctor reputation management, and 100% medical ethics compliance.',
    tags: ['Multi-Specialty & Super-Specialty Hospitals', 'Private Clinics & Individual Specialists', 'Dermatology, Aesthetics & Cosmetology'] },
  { key: 'b2b', group: 'b2b', name: 'B2B', practice: 'B2B & Enterprise', img: 'photos/b2b.jpg', alt: 'B2B enterprise technology strategy team analyzing corporate data',
    sub: 'Account-Based Marketing, Enterprise Pipeline & Revenue',
    desc: 'Turn complex sales cycles into qualified enterprise pipeline. We combine LinkedIn Account-Based Marketing (ABM), programmatic B2B search, and revenue attribution.',
    tags: ['Enterprise SaaS & Cloud Platforms', 'Industrial & Manufacturing', 'IT Services & Consultancies'] },
  { key: 'finance', group: 'tech', name: 'Finance', practice: 'BFSI & Fintech', img: 'industries/finance.png', alt: 'Finance and wealth growth investment bags with rupee symbol and houses',
    sub: 'Compliance-Safe Acquisition for Fintech, NBFCs & Wealth',
    desc: 'Scale loan originations, investment accounts, and fintech app adoption with compliant ad messaging, credit-score pre-qualification, and trust-first digital branding.',
    tags: ['NBFCs & Personal Loan Providers', 'Wealth Managers & Registered Advisors', 'Fintech & Neo-Banking Apps'] },
  { key: 'real-estate', group: 'consumer', name: 'Real Estate', practice: 'Real Estate', img: 'industries/real-estate.png', alt: 'Digital Marketing for Real Estate luxury villa and home development campaigns',
    sub: 'Site Visits, HNI Investors & Pre-Launch Booking Velocity',
    desc: 'Fill your sales lounges with verified property buyers. From luxury villa launches to commercial office leases, we deliver qualified site visits with verified budgets.',
    tags: ['Luxury Villas & Plotted Communities', 'High-Rise Residential Apartments', 'Commercial IT Parks & Retail Spaces'] },
  { key: 'education', group: 'tech', name: 'Education', practice: 'Education & EdTech', img: 'industries/education.png', alt: 'Education Digital Marketing admissions and institutional growth',
    sub: 'Student Admissions, Course Enrollments & Institutional Trust',
    desc: 'Drive admissions for universities, K-12 international schools, competitive exam institutes, and EdTech certifications with parent-trusted digital campaigns.',
    tags: ['Universities & Engineering Colleges', 'K-12 International Schools', 'Test Prep & Competitive Coaching'] },
  { key: 'ecommerce', group: 'consumer', name: 'Ecommerce', practice: 'Ecommerce & D2C', img: 'industries/ecommerce.png', alt: 'Ecommerce Digital Marketing online store packages on laptop with shopping cart',
    sub: 'Profitable ROAS, Scale Scaling & Retention Automation',
    desc: 'Scale from 1,000 orders/day to category leadership. We architect high-converting Shopify funnels, Meta Advantage+ ads, Google Performance Max, and Klaviyo email retention.',
    tags: ['Fashion, Apparel & Footwear', 'Consumer Electronics & Gadgets', 'Health Supplements & Nutraceuticals'] },
  { key: 'skincare-beauty', group: 'consumer', name: 'Skincare & Beauty', practice: 'Beauty & Skincare', img: 'photos/1571781926291-c477ebfd024b.jpg', alt: 'Aesthetic luxury skincare bottles, cosmetic jars, and clean beauty serums',
    sub: 'Ingredient Transparency, Dermatologist Credibility & Cult Community',
    desc: 'Build a cult beauty brand. We combine dermatologist endorsements, honest ingredient education, aesthetic TikTok/Reels UGC, and high-repeat loyalty funnels.',
    tags: ['Active Ingredient Skincare (Serums, Toners)', 'Organic & Ayurvedic Cosmetics', 'Haircare & Scalp Treatment'] },
  { key: 'home-decor', group: 'consumer', name: 'Home Decor', practice: 'Home Decor & Furnishing', img: 'photos/homedecor.jpg', alt: 'Aesthetic modern living room interior design with luxury furniture',
    sub: 'Visual Aspiration, Interior Designer Trust & High AOV Sales',
    desc: 'Inspire homeowners and interior architects. We combine Pinterest visual discovery, Instagram architectural reels, 3D room visualizers, and catalog remarketing.',
    tags: ['Luxury Furniture & Sofas', 'Lighting, Rugs & Soft Furnishings', 'Modular Kitchens & Wardrobes'] },
  { key: 'travel-tourism', group: 'consumer', name: 'Travel & Tourism', practice: 'Travel & Hospitality', img: 'industries/tourism.png', alt: 'Tourism Marketing with travelers, yellow suitcase luggage and tropical resort on phone',
    sub: 'Direct Hotel Bookings, Tour Packages & Wanderlust Creative',
    desc: 'Inspire travelers and bypass costly OTA commissions. We drive direct bookings for luxury resorts, curated tour operators, and adventure travel companies.',
    tags: ['Luxury Resorts & Boutique Heritage Stays', 'International & Domestic Tour Operators', 'Adventure Sports & Eco-Tourism'] },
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
      <div class="sector-foot"><a href="/industries/${s.key}/">Explore ${esc(s.practice)} Playbook <svg><use href="#i-arrow"/></svg></a><button type="button" data-consult>Consult</button></div>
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
