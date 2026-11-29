const line = 'fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const orbitCards = [
  { title: 'Creative & Digital Strategy', art: `
    <svg viewBox="0 0 200 140"><circle cx="70" cy="62" r="16" fill="#fde68a" stroke="#1f2937" stroke-width="1.6"/><path ${line} d="M64 80h12M66 86h8M70 40v-8M52 48l-6-6M88 48l6-6"/><path d="M95 70c20-12 40-14 70-30" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 4"/><text x="110" y="100" font-size="9" font-weight="700" fill="#111">+4.8x ROAS Scale</text><text x="48" y="112" font-size="14" fill="#f59e0b">★</text></svg>` },
  { title: 'Media Planning & Performance Buying', art: `
    <svg viewBox="0 0 200 140"><path ${line} d="M30 60l40-16v40L30 70zM30 60v10M38 72l6 22"/><path ${line} d="M80 52a14 14 0 0 1 0 24M88 46a22 22 0 0 1 0 36"/><circle cx="130" cy="46" r="9" fill="#fef3c7" stroke="#1f2937" stroke-width="1.4"/><circle cx="156" cy="48" r="9" fill="#fce7f3" stroke="#1f2937" stroke-width="1.4"/><path ${line} d="M116 72c2-10 26-10 28 0M142 74c2-10 26-10 28 0"/><rect x="118" y="82" width="52" height="16" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/><text x="128" y="93" font-size="7" font-weight="700" fill="#2563eb">💬 Leads</text><text x="108" y="34" font-size="10" fill="#f59e0b">★</text></svg>` },
  { title: 'Search Engine Optimization & AI GEO', art: `
    <svg viewBox="0 0 200 140"><rect x="34" y="30" width="132" height="76" rx="8" ${line}/><circle cx="44" cy="40" r="2" fill="#ef4444"/><circle cx="51" cy="40" r="2" fill="#f59e0b"/><circle cx="58" cy="40" r="2" fill="#22c55e"/><rect x="66" y="35" width="90" height="10" rx="5" fill="#f3f4f6"/><text x="70" y="42.5" font-size="6" fill="#555">🔍 best agency Erode</text><rect x="44" y="54" width="60" height="5" rx="2" fill="#dbeafe"/><rect x="44" y="64" width="80" height="4" rx="2" fill="#e5e7eb"/><rect x="44" y="72" width="70" height="4" rx="2" fill="#e5e7eb"/><path d="M44 98 80 86l28 4 40-20" fill="none" stroke="#2563eb" stroke-width="1.8"/><circle cx="148" cy="60" r="11" fill="#f59e0b"/><text x="142" y="64" font-size="8" font-weight="800" fill="#fff">#1</text><text x="60" y="124" font-size="8" fill="#111">+310% Organic Growth</text></svg>` },
  { title: 'Branding & Marketing Communications', art: `
    <svg viewBox="0 0 200 140"><path ${line} d="M60 26 48 100M60 26l12 74M54 26h12l-6-8z"/><circle cx="60" cy="44" r="3" fill="#1f2937"/><path d="M57 92l3-6 3 6z" fill="#d97706"/><rect x="96" y="22" width="76" height="58" rx="8" fill="#fff" stroke="#1f2937" stroke-width="1.6"/><circle cx="112" cy="40" r="8" fill="#0f1f38"/><circle cx="132" cy="40" r="8" fill="#c9a24a"/><circle cx="152" cy="40" r="8" fill="#2563eb"/><text x="104" y="62" font-size="6.5" font-weight="700" fill="#111">Brand Identity</text><text x="104" y="71" font-size="5.5" fill="#777">&amp; Packaging Dielines</text><path d="M104 96l20-10 20 10v22l-20 10-20-10z" fill="#fde68a" stroke="#1f2937" stroke-width="1.4"/><path ${line} d="M104 96l20 10 20-10M124 106v22"/><text x="20" y="116" font-size="7" font-weight="700" fill="#111">100% Brand IP Handover ✨</text></svg>` },
  { title: 'Mobile & Website UI/UX Design', art: `
    <svg viewBox="0 0 200 140"><rect x="46" y="22" width="44" height="86" rx="8" ${line}/><rect x="104" y="30" width="44" height="78" rx="8" ${line}/><text x="52" y="44" font-size="6" fill="#111">iOS App</text><rect x="51" y="50" width="34" height="12" rx="3" fill="#fee2e2"/><text x="53" y="58" font-size="5.5" fill="#b91c1c">🔔 Push Alert</text><text x="110" y="50" font-size="6" fill="#111">Android</text><rect x="109" y="56" width="34" height="12" rx="3" fill="#dbeafe"/><text x="111" y="64" font-size="5.5" fill="#1d4ed8">📦 100% Code</text><path d="M90 70h14" stroke="#2563eb" stroke-dasharray="3 3"/><text x="40" y="126" font-size="7" font-weight="700" fill="#111">App Store Live Delivery 🚀</text><text x="58" y="16" font-size="6" fill="#555">Frictionless UX Flow</text></svg>` },
  { title: 'Custom Web & Software Engineering', art: `
    <svg viewBox="0 0 200 140"><rect x="28" y="24" width="96" height="70" rx="8" fill="#111827"/><text x="36" y="40" font-size="7" fill="#93c5fd" font-family="monospace">&lt;NextEngine /&gt;</text><text x="40" y="54" font-size="6" fill="#a7f3d0" font-family="monospace">speed="&lt; 1s"</text><text x="40" y="66" font-size="6" fill="#fcd34d" font-family="monospace">upi="Instant"</text><text x="40" y="78" font-size="6" fill="#f9a8d4" font-family="monospace">stack="React19"</text><ellipse cx="156" cy="44" rx="18" ry="6" ${line}/><path ${line} d="M138 44v30c0 3 8 6 18 6s18-3 18-6V44M138 59c0 3 8 6 18 6s18-3 18-6"/><text x="140" y="96" font-size="6" fill="#111">Database</text><text x="90" y="118" font-size="9" fill="#f59e0b">⚡</text><text x="102" y="118" font-size="7" font-weight="700" fill="#111">&lt; 1s Speed</text><text x="34" y="132" font-size="6.5" fill="#555">Enterprise Software &amp; UPI</text></svg>` },
  { title: 'iOS & Android Native Mobile Apps', art: `
    <svg viewBox="0 0 200 140"><rect x="50" y="20" width="44" height="88" rx="9" ${line}/><rect x="106" y="20" width="44" height="88" rx="9" ${line}/><text x="57" y="42" font-size="6" fill="#111">iOS App</text><rect x="55" y="48" width="34" height="12" rx="3" fill="#fee2e2"/><text x="57" y="56" font-size="5.5" fill="#b91c1c">🔔 Push Alert</text><text x="112" y="42" font-size="6" fill="#111">Android</text><rect x="111" y="48" width="34" height="12" rx="3" fill="#dcfce7"/><text x="113" y="56" font-size="5.5" fill="#15803d">📦 100% Code</text><text x="44" y="126" font-size="7" font-weight="700" fill="#111">App Store Live Delivery 🚀</text></svg>` },
  { title: 'Commercial Video Production & Reels', art: `
    <svg viewBox="0 0 200 140"><rect x="40" y="30" width="80" height="54" rx="8" ${line}/><path ${line} d="M120 48l22-12v42l-22-12"/><text x="48" y="44" font-size="7" font-weight="700" fill="#ef4444">REC ● 4K</text><text x="48" y="62" font-size="7" fill="#111">Commercial Reels</text><text x="48" y="74" font-size="6" fill="#555">Tamil &amp; English</text><rect x="54" y="92" width="84" height="16" rx="8" fill="#fef3c7"/><text x="62" y="103" font-size="7" fill="#92400e">"Viral Story 🚀"</text><text x="40" y="126" font-size="7" font-weight="700" fill="#111">+140% View Retention 📈</text></svg>` },
  { title: 'Cloud Infrastructure & Cyber Security', art: `
    <svg viewBox="0 0 200 140"><path d="M60 80a18 18 0 0 1 4-36 26 26 0 0 1 50-4 20 20 0 0 1 22 40z" fill="#eff6ff" stroke="#1f2937" stroke-width="1.6"/><text x="74" y="66" font-size="9" font-weight="700" fill="#1d4ed8">☁️ CLOUD</text><path d="M100 92l18 6v12c0 10-8 16-18 20-10-4-18-10-18-20V98z" fill="#dcfce7" stroke="#1f2937" stroke-width="1.4"/><text x="28" y="136" font-size="6.5" font-weight="700" fill="#111">99.98% Uptime &amp; SSL Security 🛡️</text></svg>` },
];

const stage = $('#orbitStage');
stage.innerHTML = orbitCards.map((c, i) => `
  <button type="button" class="orbit-card" data-i="${i}" aria-label="${esc(c.title)}"><div class="orbit-art">${c.art}</div><b>${esc(c.title)}</b></button>`).join('');
const cards = [...stage.children];
let active = 3;
const layout = () => {
  const n = cards.length;
  cards.forEach((card, i) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    const a = Math.abs(d);
    card.style.setProperty('--x', `${d * 128}px`);
    card.style.setProperty('--r', `${d * 6}deg`);
    card.style.setProperty('--s', 1 - a * 0.1);
    card.style.setProperty('--y', `${a * a * 10 + a * 26}px`);
    card.style.zIndex = 10 - a;
    card.style.opacity = a > 3 ? 0 : 1 - a * 0.22;
    card.classList.toggle('is-active', d === 0);
    card.tabIndex = a > 3 ? -1 : 0;
  });
};
const go = (i) => { active = (i + cards.length) % cards.length; layout(); };
stage.addEventListener('click', (e) => {
  const card = e.target.closest('.orbit-card');
  if (card) go(+card.dataset.i);
});
let startX = null;
stage.addEventListener('pointerdown', (e) => { startX = e.clientX; });
stage.addEventListener('pointerup', (e) => {
  if (startX === null) return;
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
  startX = null;
});
stage.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') go(active + 1);
  if (e.key === 'ArrowLeft') go(active - 1);
});
layout();
let orbitTimer = setInterval(() => go(active + 1), 3500);
stage.addEventListener('mouseenter', () => clearInterval(orbitTimer));
stage.addEventListener('mouseleave', () => { orbitTimer = setInterval(() => go(active + 1), 3500); });

const slides = [
  { tag: 'Fintech & Mobile Experience', l1: 'Designed for', l2: 'your moments.', icon: '$', brand: 'Cash App', ink: '#063d1e', pill: '#00d64f' },
  { tag: 'Spatial Architecture', l1: 'Crafted for', l2: 'spatial luxury.', icon: '✦', brand: 'Aura Living', ink: '#0f1a30', pill: '#2563eb' },
  { tag: 'Cloud ERP & Automation', l1: 'Engineered for', l2: 'your scale.', icon: '⚡', brand: 'TexFlow Industrial', ink: '#1e1b4b', pill: '#4f46e5' },
  { tag: 'High-Throughput Mobile', l1: 'Built for', l2: 'speed & precision.', icon: '🚀', brand: 'Velox Q-Commerce', ink: '#064e3b', pill: '#059669' },
  { tag: 'Production Portfolio', l1: 'Delivered for', l2: 'real businesses.', icon: '★', brand: 'Real Result', ink: '#0f1f38', pill: '#876326' },
];
const specSlide = $('#specSlide');
const specDots = $('#specDots');
const specPlay = $('#specPlay');
specDots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Go to slide ${i + 1}"></button>`).join('');
let slideIdx = 1;
const showSlide = (i) => {
  slideIdx = (i + slides.length) % slides.length;
  const s = slides[slideIdx];
  specSlide.innerHTML = `
    <p class="spec-tag"><span>✧ Motion Blur Spec</span> / <b>${esc(s.tag)}</b></p>
    <h2 style="color:${s.ink}">${esc(s.l1)}<br>${esc(s.l2)}</h2>
    <span class="spec-pill" style="background:${s.pill}"><i>${s.icon}</i>${esc(s.brand)}</span>`;
  [...specDots.children].forEach((d, j) => d.classList.toggle('on', j === slideIdx));
};
let playing = true;
let specTimer = setInterval(() => showSlide(slideIdx + 1), 4000);
const restart = () => { clearInterval(specTimer); if (playing) specTimer = setInterval(() => showSlide(slideIdx + 1), 4000); };
$('#specPrev').addEventListener('click', () => { showSlide(slideIdx - 1); restart(); });
$('#specNext').addEventListener('click', () => { showSlide(slideIdx + 1); restart(); });
specDots.addEventListener('click', (e) => {
  const i = [...specDots.children].indexOf(e.target.closest('button'));
  if (i >= 0) { showSlide(i); restart(); }
});
specPlay.addEventListener('click', () => {
  playing = !playing;
  specPlay.textContent = playing ? '❚❚ Pause' : '▷ Play';
  restart();
});
showSlide(1);
