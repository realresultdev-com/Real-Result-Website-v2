const clientList = [
  ['pks-natural-foods', 'PKS Natural Foods', 'Traditional Foods (Since 1985)', 'manufacturing'],
  ['nava-supermarket', 'Nava Supermarket', 'Retail & Supermarket Chain', 'retail'],
  ['matha-supermarket', 'Matha Supermarket', 'World Food Specialist', 'retail'],
  ['shree-velan', 'Shree Velan', 'Electronics, Mobiles & Furniture', 'retail'],
  ['anikart', 'Anikart Online', 'E-Commerce & Digital Shopping', 'retail'],
  ['harsh-masala', 'Harsh Masala', 'FMCG, Spices & Tea Powder', 'manufacturing'],
  ['buddy-mattress', 'Buddy Mattress', 'Sleep Ergonomics & Mattresses', 'manufacturing'],
  ['bb-waters', 'BB Waters (Boopathi Brothers)', 'Packaged Water & Beverages', 'manufacturing'],
  ['run-hitech-solar', 'Run Hitech Solar', 'Solar Energy & Infrastructure', 'energy'],
  ['national-traders', 'National Traders', 'Solar, UPS & Power Systems', 'energy'],
  ['property-paradise', 'Property Paradise', 'Real Estate & Housing Layouts', 'realestate'],
  ['lotus-valley', 'Lotus Valley Developers', 'Gated Communities & Living', 'realestate'],
  ['sri-karthi-housing', 'Sri Karthi Housing', 'Housing, Plots & Properties', 'realestate'],
  ['sk-elite-properties', 'SK Elite Properties', 'Commercial & Residential Realty', 'realestate'],
  ['muthu-real-estate', 'Muthu Real Estate', 'Real Estate Consulting', 'realestate'],
  ['dgr-housing', 'DGR Housing', 'Property Development & Realty', 'realestate'],
  ['sm-constructions', 'SM Constructions', 'Civil Engineering & Construction', 'realestate'],
  ['veedu-veetumanai-santhai', 'Veedu Veetumanai Santhai', 'Property Marketplace', 'realestate'],
  ['vedhav-academy', 'Vedhav Academy', 'Academic Coaching & Tuitions', 'education'],
  ['rosan-coaching', 'Rosan Coaching Centre', 'Coaching & Tuition Centre', 'education'],
  ['kandhasamy-kandar-school', 'Kandhasamy Kandar School', 'Matriculation Hr. Sec. School', 'education'],
  ['ssa-consulting', 'SSA Career Consulting', 'Education & Career Advisory', 'education'],
  ['willow-foundation', 'Willow Foundation', 'Registered Public Charitable Trust', 'energy'],
  ['rishabam-foundation', 'Rishabam Foundation', 'Healthcare & Community Trust', 'energy'],
  ['aasskaar', 'Aasskaar', 'Healthcare & Support Services', 'energy'],
  ['vasavi-yatra', 'Vasavi Yatra & Tours', 'Pilgrimage & Leisure Tourism', 'energy'],
];

const clientGrid = $('#clientGrid');
clientGrid.innerHTML = clientList.map(([file, name, desc, group]) => `
  <figure class="client-card" data-group="${group}">
    <div><img src="/assets/img/clients/${file}.png" alt="${esc(name)} logo" loading="lazy"></div>
    <figcaption><b title="${esc(name)}">${esc(name)}</b><span title="${esc(desc)}">${esc(desc)}</span></figcaption>
  </figure>`).join('');

const clientFilters = $('#clientFilters');
clientFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  clientFilters.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
  const g = btn.dataset.group;
  clientGrid.querySelectorAll('.client-card').forEach((c) => { c.hidden = g !== 'all' && c.dataset.group !== g; });
});

const mapsUrl = 'https://www.google.com/maps/place/Real+Result+Marketing/@11.1112024,78.0010096,17z/data=!3m1!4b1!4m6!3m5!1s0x3babd5a621e9d483:0x7610d4ed000d0c45!8m2!3d11.1111972!4d78.0058805!16s%2Fg%2F11p1gkwbj4';
const profiles = [
  ['Google', 'Verified Business Profile', mapsUrl, '#fff;color:#4285f4;border:1px solid #e5e7eb', 'G'],
  ['Instagram', '@real_result_', 'https://www.instagram.com/real_result_/', 'linear-gradient(45deg,#f9a825,#e91e63,#7b1fa2)', '<svg><use href="#s-ig"/></svg>'],
  ['LinkedIn', 'Real Result Company', 'https://www.linkedin.com/in/real-result-50445a442/', '#0a66c2', '<svg><use href="#s-in"/></svg>'],
  ['YouTube', 'Official Channel', 'https://www.youtube.com/channel/UCicDHwdRdTSOdJSwpFXkuSg', '#ff0000', '<svg><use href="#s-yt"/></svg>'],
  ['X (Twitter)', '@RealResult_in', 'https://x.com/RealResult_in', '#000', '<svg><use href="#s-x"/></svg>'],
  ['Facebook', 'Official Page', 'https://www.facebook.com/people/Real-Result-Marketing-Digital-Ads-Expert/61585261640135/', '#1877f2', '<svg><use href="#s-fb"/></svg>'],
  ['WhatsApp', 'Direct Specialist Desk', 'https://wa.me/918111033390', '#25d366', '<svg><use href="#i-phone"/></svg>'],
  ['Reddit', 'u/Real_Result_in', 'https://www.reddit.com/user/Real_Result_in/', '#ff4500', '●'],
  ['Medium', '@realresult.dev', 'https://medium.com/@realresult.dev', '#000', '●●'],
  ['Quora', 'Real Result Insights', 'https://www.quora.com/profile/Real-Result-1', '#b92b27', 'Q'],
];
const profileHtml = profiles.map(([name, handle, url, bg, icon]) => `
  <a class="profile-chip" href="${url}" target="_blank" rel="noopener"><i style="background:${bg}">${icon}</i><span><b>${esc(name)} <svg><use href="#i-arrow-ur"/></svg></b><small>${esc(handle)}</small></span></a>`).join('');
$('#profileTrack').innerHTML = profileHtml + profileHtml.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" ');
