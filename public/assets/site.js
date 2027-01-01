const random = document.querySelector('[data-random]');
if (random) {
  const essays = [...document.querySelectorAll('.lead a, #writing .entry a')];
  random.textContent = 'Random essay';
  function chooseEssay() {
    const choices = essays.filter(link => link.href !== random.href);
    const pick = choices[Math.floor(Math.random() * choices.length)];
    random.href = (pick || essays[0]).href;
  }
  chooseEssay();
  // Wait until the browser has opened the selected essay in its new tab.
  random.addEventListener('click', () => setTimeout(chooseEssay, 0));
}

// Jump directly to anchors on arrival. Only scroll smoothly within the current page.
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link && !link.target && link.hash && link.origin === location.origin && link.pathname === location.pathname) {
    document.documentElement.classList.add('local-scroll');
  }
});
window.addEventListener('pageshow', () => document.documentElement.classList.remove('local-scroll'));

// Contact Substack only when a reader chooses to open the signup form.
const newsletter = document.querySelector('#newsletter');
newsletter?.addEventListener('toggle', () => {
  const template = newsletter.querySelector('template');
  if (newsletter.open && template) template.replaceWith(template.content);
});
if (newsletter && location.hash === '#newsletter') newsletter.open = true;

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
