const svcFilter = $('#svcFilter');
const svcCards = document.querySelectorAll('#svcGrid .svc-card');

svcFilter.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  svcFilter.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
  const cat = btn.dataset.cat;
  svcCards.forEach((card) => { card.hidden = cat !== 'all' && card.dataset.cat !== cat; });
});
