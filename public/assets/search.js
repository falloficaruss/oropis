function patterns(query) {
  const words = query.toLowerCase().match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || [];
  // Keep short terms such as "AI" from matching "said". Longer terms match prefixes too.
  return [...new Set(words)].map(word => {
    const term = word.replace(/['’]/g, "['’]");
    const boundary = word.length < 3 ? '(?![\\p{L}\\p{N}])' : '';
    return new RegExp(`(?<![\\p{L}\\p{N}])${term}${boundary}`, 'iu');
  });
}

function excerpt(text, position) {
  const start = position < 60 ? 0 : text.lastIndexOf(' ', position - 48) + 1;
  const cut = text.lastIndexOf(' ', start + 158);
  const end = start + 158 >= text.length || cut <= position ? text.length : cut;
  return (start ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
}

export function search(posts, query) {
  query = query.trim();
  if (!query) return posts.slice(0, 6);
  const terms = patterns(query);
  if (!terms.length) return [];
  const matches = [];
  const phrase = query.toLowerCase().replaceAll('’', "'");
  const exact = text => text.toLowerCase().replaceAll('’', "'").includes(phrase);
  for (const post of posts) {
    const title = terms.filter(re => re.test(post.title));
    const other = terms.filter(re => !title.includes(re));
    const sections = [...post.passages, { text: post.summary, id: '' }];
    if (!other.every(re => sections.some(p => re.test(p.text)))) continue;

    // Find the most relevant passage and link straight to its section.
    let best = { score: 0, snippet: post.summary, id: '' };
    for (const { id, text } of sections) {
      const hits = terms.filter(re => re.test(text));
      if (!hits.length) continue;
      const score = hits.length + other.filter(re => re.test(text)).length * 2
        + (exact(text) ? 2 : 0) + (id && text.toLowerCase().startsWith(phrase) ? 1 : 0);
      if (score <= best.score) continue;
      const position = text.search(other.find(re => re.test(text)) || hits[0]);
      best = { score, id, snippet: excerpt(text, position) };
    }
    const anchor = best.id && other.length ? '#' + best.id : '';
    matches.push({
      title: post.title,
      path: post.path + anchor,
      snippet: other.length ? best.snippet : post.summary,
      rank: title.length * 5 + best.score + (exact(post.title) ? 8 : 0) + (exact(post.summary) ? 2 : 0),
    });
  }
  return matches.sort((a, b) => b.rank - a.rank);
}

function highlight(element, text, terms) {
  if (!terms.length) {
    element.textContent = text;
    return;
  }
  const pattern = new RegExp(terms.map(re => re.source).join('|'), 'giu');
  let offset = 0;
  for (const match of text.matchAll(pattern)) {
    const mark = document.createElement('mark');
    mark.textContent = match[0];
    element.append(text.slice(offset, match.index), mark);
    offset = match.index + match[0].length;
  }
  element.append(text.slice(offset));
}

function setupSearch() {
  const dialog = document.querySelector('#search');
  if (!dialog?.showModal) return;
  const trigger = document.querySelector('.search-toggle');
  const input = dialog.querySelector('input');
  const status = dialog.querySelector('#matches');
  const results = dialog.querySelector('#results');
  const fallback = dialog.querySelector('.search-fallback');
  let posts;

  function render() {
    if (!posts) return;
    const query = input.value.trim();
    const terms = patterns(query);
    const found = search(posts, query);
    status.textContent = !query ? 'Recent essays' : !found.length ? 'No matching essays'
      : found.length + (found.length === 1 ? ' essay' : ' essays');
    results.replaceChildren();
    for (const hit of found) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = hit.path;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-describedby', 'new-tab');
      const title = document.createElement('span');
      highlight(title, hit.title, terms);
      const detail = document.createElement('p');
      if (!query) detail.className = 'mono';
      highlight(detail, hit.snippet || hit.date, terms);
      link.append(title, detail);
      item.append(link);
      results.append(item);
    }
    results.scrollTop = 0;
    fallback.hidden = found.length > 0;
  }

  async function open() {
    dialog.showModal();
    input.focus();
    input.select();
    if (posts) return;
    fallback.hidden = true;
    status.textContent = 'Loading essays…';
    try {
      const response = await fetch('/search.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error();
      posts = await response.json();
      render();
    } catch {
      status.textContent = 'Search is unavailable';
      fallback.hidden = false;
    }
  }

  trigger.hidden = false;
  trigger.addEventListener('click', open);
  input.addEventListener('input', render);
  dialog.querySelector('.clear-search').addEventListener('click', () => {
    input.value = '';
    render();
    input.focus();
  });
  dialog.querySelector('.close-search').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener('keydown', event => {
    if (event.isComposing || event.altKey || event.metaKey || event.ctrlKey) return;
    if (!dialog.open) {
      if (event.key !== '/' || event.target.matches('input, textarea, [contenteditable]')) return;
      event.preventDefault();
      open();
      return;
    }
    const first = results.querySelector('a');
    const row = event.target.closest('#results li');
    if (event.key === 'Enter' && event.target === input) first?.click();
    if (event.key === 'ArrowDown' && (row || event.target === input)) {
      event.preventDefault();
      (row?.nextElementSibling?.querySelector('a') || first)?.focus();
    }
    if (event.key === 'ArrowUp' && row) {
      event.preventDefault();
      (row.previousElementSibling?.querySelector('a') || input).focus();
    }
  });
}

if (typeof document !== 'undefined') setupSearch();
