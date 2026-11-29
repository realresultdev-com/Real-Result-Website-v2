const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const siteHeader = $('.site-header');
const menuToggle = $('#menuToggle');
const mobileMenu = $('#mobileMenu');
menuToggle.addEventListener('click', () => {
  const open = mobileMenu.hidden;
  mobileMenu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', open);
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
mobileMenu.addEventListener('click', (e) => {
  const toggle = e.target.closest('.m-toggle');
  if (!toggle) return;
  const panel = toggle.nextElementSibling;
  const open = panel.hidden;
  mobileMenu.querySelectorAll('.m-toggle').forEach((t) => { t.setAttribute('aria-expanded', 'false'); t.nextElementSibling.hidden = true; });
  panel.hidden = !open;
  toggle.setAttribute('aria-expanded', open);
});
const onScroll = () => siteHeader.classList.toggle('scrolled', scrollY > 10);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

$('#year').textContent = new Date().getFullYear();

const toTop = $('#toTop');
addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 600), { passive: true });
toTop.addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });

document.querySelectorAll('[data-accordion]').forEach((group) => {
  group.addEventListener('toggle', (e) => {
    if (!e.target.open) return;
    group.querySelectorAll('details[open]').forEach((d) => { if (d !== e.target) d.open = false; });
  }, true);
});

const consult = $('#consultModal');
let lastFocus = null;

const openConsult = () => {
  lastFocus = document.activeElement;
  consult.hidden = false;
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => consult.classList.add('open'));
  $('input', consult).focus();
};
const closeConsult = () => {
  consult.classList.remove('open');
  document.body.classList.remove('modal-open');
  setTimeout(() => { consult.hidden = true; }, 200);
  if (lastFocus) lastFocus.focus();
};

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-consult]')) { e.preventDefault(); openConsult(); }
  else if (e.target.closest('[data-close]') || e.target === consult) closeConsult();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !consult.hidden) closeConsult();
});

document.querySelectorAll('.chip-group').forEach((group) => {
  group.addEventListener('click', (e) => {
    const chip = e.target.closest('button');
    if (!chip) return;
    group.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === chip));
  });
});

document.querySelectorAll('.consult-form').forEach((form) => form.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(form);
  const interest = $('.chip-group [aria-pressed="true"]', form);
  const body = [
    `Name: ${f.get('name')}`,
    `Company: ${f.get('company')}`,
    `Email: ${f.get('email')}`,
    `Phone: ${f.get('phone') || '-'}`,
    `Area of Interest: ${interest ? interest.textContent : '-'}`,
    '',
    f.get('scope') || '',
  ].join('\n');
  location.href = `mailto:realresult.dev@gmail.com?subject=${encodeURIComponent(`Consultation request — ${f.get('company')}`)}&body=${encodeURIComponent(body)}`;
  form.reset();
  form.querySelectorAll('[aria-pressed]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  if (!consult.hidden) closeConsult();
}));

// Images that finish loading after the jump to a #section push it down the page,
// so re-align the section once everything has loaded, unless the visitor has started scrolling.
if (location.hash.length > 1) {
  let userScrolled = false;
  const mark = () => { userScrolled = true; };
  ['wheel', 'touchmove', 'keydown', 'mousedown'].forEach((t) => addEventListener(t, mark, { passive: true, once: true }));
  addEventListener('load', () => {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && !userScrolled) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
}
