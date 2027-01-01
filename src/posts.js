import { readdirSync, readFileSync } from 'node:fs';
import MarkdownIt from 'markdown-it';
import { covers, painting } from './covers.js';

const md = new MarkdownIt();
// Set link behavior when rendering so citations work without JavaScript.
md.renderer.rules.link_open = (tokens, i, options, env, renderer) => {
  const link = tokens[i];
  if (!link.attrGet('href').startsWith('#')) {
    link.attrSet('target', '_blank');
    link.attrSet('rel', 'noopener noreferrer');
    if (!link.attrGet('title')) link.attrSet('title', 'Opens in a new tab');
  }
  return renderer.renderToken(tokens, i, options);
};
export const escape = md.utils.escapeHtml;
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

function slugify(text) {
  return text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function renderProse(body) {
  const tokens = md.parse(body, {});
  const ids = new Set(['main', 'top', 'new-tab', 'search', 'query', 'results', 'matches',
    'newsletter']);
  const sections = [];
  const passages = [{ id: '', text: '' }];
  let opening = '';
  for (const [index, token] of tokens.entries()) {
    if (token.type === 'inline') {
      const text = token.children.map(t => t.type.endsWith('break') ? ' ' : t.content)
        .join('').replace(/\s+/g, ' ').trim();
      if (!opening && tokens[index - 1]?.type === 'paragraph_open') opening = text;
      const current = passages.at(-1);
      current.text = (current.text + ' ' + text).trim();
    }
    if (token.type !== 'heading_open') continue;
    const title = tokens[index + 1].content;
    const base = slugify(title) || 'section';
    let id = base;
    for (let i = 2; ids.has(id); i++) id = base + '-' + i;
    ids.add(id);
    token.attrSet('id', id);
    passages.push({ id, text: '' });
    if (token.tag === 'h2') sections.push({ id, title });
  }
  return { passages, sections, opening, html: md.renderer.render(tokens, md.options, {}) };
}

export function parsePost(file, markdown) {
  const text = markdown.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim();
  const match = text.match(/^# +(.+?)\n\s*\*([^·\n]+?) · ([A-Z][a-z]+ \d{1,2}, \d{4})\*\s*\n([\s\S]+)$/);
  if (!match) throw new Error(`${file} needs a # title, *Oropis · January 1, 2027* and body text.`);
  const [, title, author, date, body] = match;
  const timestamp = new Date(date + ' UTC');
  if (!Number.isFinite(+timestamp) || dateFormat.format(timestamp) !== date) {
    throw new Error(`Invalid publication date in ${file}: ${date}`);
  }
  const slug = slugify(file.slice(0, -3));
  if (!slug) throw new Error(`Please use an alphanumeric filename for ${file}.`);
  const cover = covers[slug] ?? painting;
  const { passages, html, opening } = renderProse(body);
  const plain = passages.map(p => p.text).join(' ').trim();
  const intro = opening || plain;
  const summary = cover.summary ?? (intro.length > 155 ? intro.slice(0, 155).replace(/\s+\S*$/, '') + '…' : intro);
  const wordCount = plain.split(/\s+/).length;
  return {
    slug, title, author, date, cover, summary, wordCount,
    path: '/writing/' + slug + '/',
    iso: timestamp.toISOString().slice(0, 10),
    minutes: Math.max(1, Math.round(wordCount / 225)),
    html, passages,
  };
}

export function loadPosts() {
  const posts = readdirSync('posts').filter(file => file.endsWith('.md'))
    .map(file => parsePost(file, readFileSync('posts/' + file, 'utf8')));
  if (!posts.length) throw new Error('No essays found in posts/.');
  if (new Set(posts.map(post => post.slug)).size !== posts.length) {
    throw new Error('Two filenames produce the same URL. Rename one of the files.');
  }
  return posts.sort((a, b) => b.iso.localeCompare(a.iso) || a.slug.localeCompare(b.slug));
}
