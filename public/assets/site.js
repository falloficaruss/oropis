const random = document.querySelector('[data-random]');
if (random) {
  const essays = [...document.querySelectorAll('#writing .entry a')];
  random.textContent = 'Random essay';
  function chooseEssay() {
    const choices = essays.filter(link => link.href !== random.href);
    const pick = choices[Math.floor(Math.random() * choices.length)];
    random.href = (pick || essays[0]).href;
  }
  chooseEssay();
  window.addEventListener('pageshow', event => {
    if (event.persisted) chooseEssay();
  });
}

// Jump directly to anchors on arrival. Only scroll smoothly within the current page.
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link && link.hash && link.origin === location.origin && link.pathname === location.pathname) {
    document.documentElement.classList.add('local-scroll');
  }
});
window.addEventListener('pageshow', () => document.documentElement.classList.remove('local-scroll'));

// Keep the rest of the gallery in the background while the selected cover opens.
window.addEventListener('pageswap', event => {
  if (!event.viewTransition || !event.activation?.entry.url) return;
  const target = event.activation.entry.url;
  const card = [...document.querySelectorAll('.entry a')].find(link => link.href === target);
  if (!card) return;
  const rect = card.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > innerHeight) return;
  card.classList.add('opening');
  event.viewTransition.finished.finally(() => card.classList.remove('opening'));
});

const copy = document.querySelector('[data-copy]');
if (copy && navigator.clipboard?.writeText) {
  const label = copy.textContent;
  const link = copy.dataset.copy === 'feed'
    ? new URL('/feed.xml', location.origin).href
    : document.querySelector('link[rel="canonical"]').href;
  copy.hidden = false;
  copy.setAttribute('aria-live', 'polite');
  let timer;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(link);
      copy.textContent = 'Copied!';
      clearTimeout(timer);
      timer = setTimeout(() => { copy.textContent = label; }, 1800);
    } catch {
      window.prompt('Copy this link', link);
    }
  });
}
