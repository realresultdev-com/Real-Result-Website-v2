const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const MAPS = 'https://www.google.com/maps/place/Real+Result+Marketing/@11.1112024,78.0010096,17z/data=!3m1!4b1!4m6!3m5!1s0x3babd5a621e9d483:0x7610d4ed000d0c45!8m2!3d11.1111972!4d78.0058805!16s%2Fg%2F11p1gkwbj4';

const icon = (name) => {
  const p = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const paths = {
    code: `<path ${p} d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>`,
    cpu: `<g ${p}><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></g>`,
    send: `<path ${p} d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>`,
    star: `<path ${p} d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>`,
    target: `<g ${p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></g>`,
    share: `<g ${p}><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/></g>`,
    mail: `<g ${p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></g>`,
    clock: `<g ${p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g>`,
    doc: `<g ${p}><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h6M9 8h3"/></g>`,
  };
  if (paths[name]) return `<svg viewBox="0 0 24 24">${paths[name]}</svg>`;
  const sprite = { search: 'i-search', pin: 'i-pin', globe: 'i-globe', shield: 'i-shield', chat: 'i-chat', layers: 'i-layers', phone: 'i-phone' }[name];
  return `<svg><use href="#${sprite}"/></svg>`;
};

const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="/" aria-label="Home"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/></svg></a>${items.map(([t, h]) => `<svg><use href="#i-chev"/></svg>${h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`}`).join('')}</nav>`;

const summary = (q, a, points) => `
      <div class="exec">
        <span class="exec-tag"><i>${icon('doc')}</i>Executive Summary</span>
        <h2>${esc(q)}</h2>
        <p>${esc(a)}</p>
        <ul>${points.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <footer><span>Entity: Real Result Marketing</span><span>Real Result Enterprise Discovery Standards (Erode, Tamil Nadu)</span></footer>
      </div>`;

const ctaRow = (cta, link) => `
      <div class="exec-ctas">
        ${cta ? `<button type="button" class="gold-link" data-consult>${esc(cta)} <svg><use href="#i-arrow"/></svg></button>` : ''}
        ${link ? `<a class="navy-link" href="${link[1] === 'MAPS' ? MAPS : link[1]}"${link[1] === 'MAPS' ? ' target="_blank" rel="noopener"' : ''}>${esc(link[0])}</a>` : ''}
      </div>`;

const h1 = (d) => `<h1>${esc(d.h1)} <span class="gold-accent">${esc(d.h1Accent)}</span>${d.noDot ? '' : '.'}</h1>`;

const faqBlock = (items, cls = '') => `<div class="faq-list ${cls}" data-accordion>${items.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;

const iconCards = (items, cols = '') => `<div class="icon-cards ${cols}">${items.map(([ic, t, d]) => `<article><i>${icon(ic)}</i><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('')}</div>`;

const front = (title) => `---\ntitle: ${title} | Real Result\n---\n`;

function dmTopic(slug, d) {
  return front(d.crumb) + `<main>
  <section class="topic-hero">
    <div class="container">
      ${crumbs([['Digital Marketing', '/digital-marketing/'], [d.crumb]])}
      <span class="gold-eyebrow">${esc(d.eyebrow)}</span>
      ${h1(d)}
      <p class="topic-lead">${esc(d.lead)}</p>
      ${summary(d.q, d.a, d.points)}
      ${ctaRow(d.cta, d.link)}
    </div>
  </section>
  ${d.grid ? `<section class="topic-grid"><div class="container">
    <div class="section-head"><h2>${esc(d.grid.title)}</h2><p>${esc(d.grid.text)}</p></div>
    ${iconCards(d.grid.items, d.grid.items.length === 4 ? 'four' : '')}
  </div></section>` : ''}
  ${d.hubs ? `<section class="topic-hubs"><div class="container"><h3>${esc(d.hubs.title)}</h3><div class="chip-links">${d.hubs.links.map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join('')}</div></div></section>` : ''}
  ${d.related ? `<section class="topic-related"><div class="container"><div><h3>${esc(d.related.title)}</h3><p>${esc(d.related.text)}</p></div><div class="chip-links">${d.related.links.map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join('')}</div></div></section>` : ''}
  ${d.band ? `<section class="black-band"><div class="container"><h2>${esc(d.band.title)}</h2><p>${esc(d.band.text)}</p><button type="button" class="gold-link" data-consult>${esc(d.band.cta)}</button></div></section>` : ''}
</main>
`;
}

function service(slug, d) {
  const steps = (items, mono) => `<div class="svc-steps">${items.map(([t, x], i) => `<article>${mono ? `<span class="mono-n">0${i + 1}</span>` : `<span class="pill-n">0${i + 1}</span>`}<h3>${esc(t)}</h3><p>${esc(x)}</p></article>`).join('')}</div>`;
  return front(d.title) + `<main>
  <section class="svc-hero">
    <div class="container">
      <nav class="crumbs slash" aria-label="Breadcrumb"><a href="/">Home</a><i>/</i><a href="/services/">Services</a><i>/</i><span>${esc(d.title)}</span></nav>
      <h1>${esc(d.title)}</h1>
      <p>${esc(d.lead)}</p>
      <div class="svc-hero-ctas">
        <button type="button" class="mk-btn dark" data-consult><span>Discuss Your Project</span><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg><img src="/assets/img/mark.png" alt=""></button>
        <a class="btn btn-outline" href="tel:+918111033390"><svg class="gold-ico"><use href="#i-phone"/></svg>Call +91 81110 33390</a>
        <a class="btn btn-wa" href="${d.whatsapp}" target="_blank" rel="noopener"><svg><use href="#i-chat"/></svg>WhatsApp Chat</a>
      </div>
      <figure class="svc-feature"><img src="/assets/img/${d.image}" alt="${esc(d.title)}"><figcaption><small>Featured Discipline</small><b>${esc(d.title)}</b></figcaption></figure>
    </div>
  </section>
  <section class="svc-block">
    <div class="container narrow">
      <div class="section-head center"><span class="eyebrow-blue">The Core Advantage</span><h2>${esc(d.whyTitle)}</h2><p>${esc(d.whyText)}</p></div>
      ${steps(d.why, false)}
    </div>
  </section>
  <section class="svc-block grey">
    <div class="container narrow">
      <div class="section-head center"><span class="eyebrow-blue">Real Business Impact</span><h2>${esc(d.gainTitle)}</h2></div>
      <div class="svc-steps plain">${d.gain.map(([t, x]) => `<article><h3>${esc(t)}</h3><p>${esc(x)}</p></article>`).join('')}</div>
    </div>
  </section>
  <section class="svc-block">
    <div class="container narrow">
      <div class="section-head"><span class="eyebrow-blue">Complete Scope</span><h2>${esc(d.scopeTitle)}</h2></div>
      <ul class="scope-list">${d.scope.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </div>
  </section>
  <section class="svc-block grey">
    <div class="container narrow">
      <div class="section-head center"><span class="eyebrow-blue">Clear &amp; Transparent</span><h2>${esc(d.deliverTitle)}</h2></div>
      ${steps(d.deliver, true)}
    </div>
  </section>
  <section class="svc-block">
    <div class="container narrow">
      <div class="section-head center"><span class="eyebrow-blue">Got Questions?</span><h2>Frequently Asked Questions</h2></div>
      ${faqBlock(d.faqs, 'boxed')}
    </div>
  </section>
  <section class="cta-box-wrap">
    <div class="container">
      <div class="cta-box">
        <h2>Ready to get started with<br>${esc(d.title)}?</h2>
        <p>Talk directly with our team to discuss your project, get honest guidance, and receive a free quote.</p>
        <div class="cta-box-actions">
          <button type="button" class="btn btn-white" data-consult>Get a Free Quote <svg><use href="#i-arrow"/></svg><img src="/assets/img/mark.png" alt=""></button>
          <a href="tel:+918111033390" class="btn btn-ghost"><svg><use href="#i-phone"/></svg>+91 81110 33390</a>
        </div>
      </div>
      <p class="back-link"><a href="/services/"><svg style="transform:rotate(180deg)"><use href="#i-arrow"/></svg>Back to All Services</a></p>
    </div>
  </section>
</main>
`;
}

function industry(slug, d) {
  return front(d.title) + `<main>
  <section class="indp-hero">
    <img class="indp-bg" src="/assets/img/${d.image}" alt="${esc(d.imageAlt)}">
    <div class="container">
      <div class="indp-copy">
        <h1>${esc(d.title)}</h1>
        <p>${esc(d.lead)}</p>
        <button type="button" class="btn btn-black" data-consult>Book a Free Call</button>
        <dl class="indp-stats">${d.stats.map(([n, l]) => `<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>
        <div class="indp-tags"><span>${esc(d.tagLabel)}</span>${d.tags.map((t) => `<b>${esc(t)}</b>`).join('')}</div>
      </div>
    </div>
  </section>
  <section class="indp-fw">
    <div class="container">
      <div class="section-head"><h2>${esc(d.fwTitle)}</h2><p>${esc(d.fwText)}</p></div>
      <ol class="indp-pillars">${d.pillars.map(([t, x], i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(x)}</p></li>`).join('')}</ol>
    </div>
  </section>
  <section class="indp-seg">
    <div class="container">
      <div class="section-head"><h2>${esc(d.segTitle)}</h2><p>${esc(d.segText)}</p></div>
      <div class="indp-seg-grid">${d.segments.map(([t, x]) => `<article><h3>${esc(t)}</h3><p>${esc(x)}</p></article>`).join('')}</div>
    </div>
  </section>
  <section class="indp-faq">
    <div class="container">
      <div class="section-head center"><h2>${esc(d.faqTitle)}</h2><p>${esc(d.faqText)}</p></div>
      ${faqBlock(d.faqs, 'thin')}
    </div>
  </section>
  <section class="indp-cta">
    <div class="container">
      <h2>${esc(d.ctaTitle)}</h2>
      <p>${esc(d.ctaText)}</p>
      <div class="cta-box-actions"><button type="button" class="btn btn-black" data-consult>Book a Free Call</button><a href="/industries/" class="btn btn-outline">View All Industries</a></div>
    </div>
  </section>
</main>
`;
}

function location(slug, d) {
  const heroCtas = d.heroCtas
    ? `<div class="exec-ctas top">${d.heroCtas.map(([t, h]) => (h ? `<a class="btn btn-outline" href="${h === 'MAPS' ? MAPS : h}" target="_blank" rel="noopener">${icon('pin')}${esc(t)}</a>` : `<button type="button" class="btn btn-navy-solid" data-consult>${esc(t)}</button>`)).join('')}</div>`
    : '';
  return front(`${d.h1Accent} Office`) + `<main>
  <section class="topic-hero">
    <div class="container">
      ${crumbs(d.crumbs)}
      ${d.badge ? `<span class="star-badge"><svg viewBox="0 0 24 24"><path fill="currentColor" d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>${esc(d.badge)}</span>` : `<span class="gold-eyebrow">${esc(d.eyebrow)}</span>`}
      ${h1(d)}
      <p class="topic-lead">${esc(d.lead)}</p>
      ${heroCtas}
      ${summary(d.q, d.a, d.points)}
      ${d.cta ? ctaRow(d.cta, d.link) : ''}
    </div>
  </section>
  ${d.info ? `<section class="loc-split"><div class="container loc-split-grid">
    <div class="loc-info"><span class="green-eyebrow">${icon('shield')}${esc(d.info.eyebrow)}</span><h2>${esc(d.info.title)}</h2><p>${esc(d.info.text)}</p>
      <ul>${d.info.rows.map(([ic, k, v]) => `<li><i>${icon(ic)}</i><div><b>${esc(k)}</b><span>${esc(v)}</span></div></li>`).join('')}</ul></div>
    <div class="loc-stats"><span class="gold-eyebrow">${esc(d.stats.eyebrow)}</span><h2>${esc(d.stats.title)}</h2><p>${esc(d.stats.text)}</p>
      <div class="loc-stat-grid">${d.stats.items.map(([n, l]) => `<div><strong>${esc(n)}</strong><span>${esc(l)}</span></div>`).join('')}</div>
      <footer><span>${icon('shield')}${esc(d.stats.foot)}</span><code>realresult.in</code></footer></div>
  </div></section>` : ''}
  ${d.services ? `<section class="topic-grid white"><div class="container">
    <div class="section-head">${d.services.eyebrow ? `<span class="gold-eyebrow">${esc(d.services.eyebrow)}</span>` : ''}<h2>${esc(d.services.title)}</h2><p>${esc(d.services.text)}</p></div>
    ${iconCards(d.services.items)}
  </div></section>` : ''}
  ${d.sectors ? `<section class="topic-grid"><div class="container"><div class="section-head"><h2>${esc(d.sectors.title)}</h2><p>${esc(d.sectors.text)}</p></div><div class="chip-links big">${d.sectors.items.map((t) => `<span>${esc(t)}</span>`).join('')}</div></div></section>` : ''}
  ${d.hubs ? `<section class="topic-grid white"><div class="container"><div class="section-head"><h2>${esc(d.hubs.title)}</h2><p>${esc(d.hubs.text)}</p></div>
    <div class="hub-grid">${d.hubs.items.map(([s, n, hq, t, tags]) => `<a class="hub-card" href="/locations/${s}/"><span class="hub-top"><span>📍 ${esc(n)}</span>${hq ? '<em>HQ</em>' : ''}</span><h3>${esc(n)}</h3><p>${esc(t)}</p><span class="hub-tags">${tags.map((x) => `<i>${esc(x)}</i>`).join('')}</span><b>View City Hub <svg><use href="#i-arrow"/></svg></b></a>`).join('')}</div></div></section>` : ''}
  ${d.faq ? `<section class="loc-faq"><div class="container">
    <div class="section-head">${d.faq.eyebrow ? `<span class="gold-eyebrow">${esc(d.faq.eyebrow)}</span>` : ''}<h2>${esc(d.faq.title)}</h2>${d.faq.text ? `<p>${esc(d.faq.text)}</p>` : ''}</div>
    ${faqBlock(d.faq.items, 'cards')}
  </div></section>` : ''}
  ${d.band ? `<section class="black-band left"><div class="container"><span class="mono-gold">${esc(d.band.eyebrow)}</span><h2>${esc(d.band.title)}</h2><p>${esc(d.band.text)}</p><button type="button" class="gold-link" data-consult>${esc(d.band.cta)}</button></div></section>` : ''}
</main>
`;
}

module.exports = { dmTopic, service, industry, location, esc, MAPS };
