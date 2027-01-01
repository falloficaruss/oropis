import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import sharp from 'sharp';
import { loadPosts, parsePost, escape } from '../src/posts.js';
import { blurb, home as renderHome, newsletter, substackPublication, origin } from '../src/pages.js';
import { imageWidths } from '../src/covers.js';
import { search } from '../public/assets/search.js';

const posts = loadPosts();
const read = path => readFileSync('dist' + path + (path.endsWith('/') ? 'index.html' : ''), 'utf8');
const home = read('/');
const index = read('/writing/');
const feed = read('/feed.xml');
const sitemap = read('/sitemap.xml');
const infoPages = ['/about/', '/terms/', '/privacy/'];
const pages = ['/', '/writing/', ...infoPages, '/404.html', ...posts.map(p => p.path)];

test('the newest essay leads the homepage once, followed by the others in publication order', () => {
  const lead = home.match(/<article class="lead"[\s\S]*?<\/article>/)[0];
  const latest = posts[0];
  assert.ok(lead.includes(`href="${latest.path}"`));
  assert.ok(lead.includes(escape(latest.title)));
  assert.ok(lead.includes(`datetime="${latest.iso}"`));
  assert.ok(lead.includes(`/assets/art/${latest.cover.image}-`));
  assert.ok(home.includes(`<p>${blurb}</p>`));
  assert.equal((home.match(/class="entry"/g) || []).length, posts.length - 1);
  const order = [...home.matchAll(/<article [^>]*>\s*<a href="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(order, posts.map(p => p.path));
  assert.deepEqual(posts.map(p => p.iso), posts.map(p => p.iso).sort().reverse());
  const single = renderHome([latest]);
  assert.ok(single.includes('id="writing"'));
  assert.ok(!single.includes('Earlier essays'));
});

test('each post has a reader page, an index entry and a URL in the sitemap', () => {
  assert.equal((sitemap.match(/<url>/g) || []).length, pages.length - 1);
  for (const post of posts) {
    const page = read(post.path);
    assert.ok(home.includes(`href="${post.path}"`));
    assert.ok(index.includes(`href="${post.path}"`));
    assert.ok(sitemap.includes(`<loc>${origin}${post.path}</loc>`));
    assert.ok(page.includes(`<h1>${escape(post.title)}</h1>`));
    assert.ok(page.includes(`datetime="${post.iso}">${post.date}</time>`));
    assert.ok(page.includes(`property="article:published_time" content="${post.iso}"`));
    assert.ok(page.includes(post.html));
    assert.ok(page.includes(`<link rel="canonical" href="${origin}${post.path}">`));
    assert.equal(page.match(/<h1>/g).length, 1);
  }
});

test('the About page and reading policies are linked and separate from the essay feed', () => {
  const about = read('/about/');
  assert.ok(about.includes('Abhishek Shinde'));
  assert.match(about, /Junior Research Scientist at <a [^>]*>Cradle<\/a>/);
  assert.match(about, /Research Intern at <a [^>]*>Stability AI<\/a>/);
  assert.match(about, /maintainer of <a [^>]*>Project Mesa<\/a>/);
  assert.ok(about.includes('Google Summer of Code in 2026'));
  assert.ok(about.includes('href="mailto:abhishek.shinde@oropis.com"'));
  assert.ok(about.includes('href="#author"'));
  assert.ok(about.includes('href="#contact"'));
  for (const path of infoPages) {
    assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`));
    assert.ok(home.includes(`href="${path}"`));
    assert.ok(!feed.includes(`<guid>${origin}${path}</guid>`));
    assert.equal(read(path).match(/<h1>/g).length, 1);
  }
});

test('the feed lists the latest 20 or fewer posts once each, in order', () => {
  const urls = [...feed.matchAll(/<guid>(.*?)<\/guid>/g)].map(match => match[1]);
  assert.deepEqual(urls, posts.slice(0, 20).map(p => origin + p.path));
  assert.equal((feed.match(/<content:encoded>/g) || []).length, urls.length);
  const dates = [...feed.matchAll(/<pubDate>(.*?)<\/pubDate>/g)].map(match => match[1]);
  assert.deepEqual(dates, posts.slice(0, 20).map(p => new Date(p.iso).toUTCString()));
});

test('the Substack form starts inactive and has a direct signup link', () => {
  assert.equal(newsletter(''), '');
  const signup = newsletter('example-newsletter');
  assert.match(signup, /<details id="newsletter">\s*<summary>Get Oropis by email/);
  const frame = signup.match(/<template>\s*(<iframe [^>]*><\/iframe>)\s*<\/template>/)?.[1];
  assert.ok(frame?.includes('src="https://example-newsletter.substack.com/embed?v=1"'));
  assert.ok(frame.includes('title="Subscribe to the free Oropis newsletter on Substack"'));
  assert.ok(frame.includes('referrerpolicy="no-referrer"'));
  assert.ok(signup.includes('href="https://example-newsletter.substack.com/subscribe?v=1"'));
  assert.ok(signup.includes('target="_blank" rel="noopener noreferrer"'));
  assert.doesNotMatch(signup, /<form|<script/);
  for (const invalid of ['@name', 'https://example.org/', 'name.substack.com', 'a/subscribe',
    'name?token=123', 'name" onload="x', '-invalid', 'invalid-', 'a'.repeat(64)]) {
    assert.throws(() => newsletter(invalid), /publication name/);
  }
});

test('only the homepage and essay footers offer the configured signup form', () => {
  for (const path of pages) {
    const page = read(path);
    const enabled = Boolean(substackPublication) && (path === '/' || posts.some(p => p.path === path));
    assert.equal((page.match(/id="newsletter"/g) || []).length, enabled ? 1 : 0);
    assert.equal((page.match(/<iframe/g) || []).length, enabled ? 1 : 0);
    if (enabled) assert.ok(page.includes(newsletter()));
  }
  assert.doesNotMatch(feed, /<iframe|&lt;iframe/);
  if (substackPublication) {
    assert.ok(read('/about/').includes('href="/#newsletter"'));
    assert.ok(read('/privacy/').includes('href="https://substack.com/privacy"'));
  }
});

test('navigation, social links, and Markdown citations open in new tabs', () => {
  for (const path of pages) {
    const page = read(path);
    assert.ok(page.includes('href="https://www.instagram.com/oropismedia/"'));
    for (const [link, href] of page.matchAll(/<a [^>]*?href="([^"]*)"[^>]*>/g)) {
      if (href.startsWith('#')) {
        assert.ok(!link.includes('target='), link);
        continue;
      }
      assert.ok(link.includes('target="_blank"'), link);
      assert.ok(link.includes('rel="noopener noreferrer"'), link);
    }
  }
});

test('local links, images and section anchors resolve', () => {
  for (const path of pages) {
    const page = read(path);
    const ids = [...page.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, `Duplicate ID on ${path}`);
    const urls = [...page.matchAll(/ (?:href|src)="([^"]+)"/g)].map(m => m[1]);
    for (const [, sources] of page.matchAll(/ srcset="([^"]+)"/g)) {
      urls.push(...sources.split(',').map(pair => pair.trim().split(' ')[0]));
    }
    for (const link of urls) {
      const url = new URL(link, origin + path);
      if (url.origin !== origin) continue;
      const file = url.pathname + (url.pathname.endsWith('/') ? 'index.html' : '');
      assert.ok(existsSync('dist' + file), `Missing ${link} on ${path}`);
      if (url.hash && file.endsWith('.html')) {
        assert.ok(read(file).includes(`id="${url.hash.slice(1)}"`), `Missing ${link} on ${path}`);
      }
    }
  }
});

test('search covers the essay text and links to valid sections', () => {
  const library = JSON.parse(read('/search.json'));
  assert.deepEqual(library.map(entry => entry.path), posts.map(p => p.path));
  for (const entry of library) {
    assert.ok(entry.passages.some(section => section.text.length));
    for (const section of entry.passages) {
      if (section.id) assert.ok(read(entry.path).includes(`id="${section.id}"`));
    }
    assert.ok(search(library, entry.title).some(hit => hit.path === entry.path));
  }
});

test('search recognises apostrophes, matches short terms as words and ranks titles first', () => {
  const stories = [
    { title: 'Who’s in charge?', summary: 'A question.', path: '/one/', passages: [
      { id: 'accounts', text: 'The buyer paid the entire cost of the electricity.' },
    ] },
    { title: 'AI and electricity', summary: 'Two ideas.', path: '/two/', passages: [] },
  ];
  assert.equal(search(stories, 'electricity')[0].path, '/two/');
  assert.equal(search(stories, 'BUYER electricity')[0].path, '/one/#accounts');
  assert.equal(search(stories, "Who's")[0].path, '/one/');
  assert.equal(search(stories, 'ai').length, 1);
  assert.deepEqual(search(stories, '.*[]'), []);
  assert.deepEqual(search(stories, 'hydrogen'), []);
});

test('the supplied wordmark, icons, and illustrations have responsive sizes', async () => {
  for (const path of pages) assert.ok(read(path).includes('src="/assets/oropis.webp"'));
  for (const [file, width] of [['favicon-32.png', 32], ['favicon-96.png', 96], ['apple-touch-icon.png', 180]]) {
    const meta = await sharp('dist/' + file).metadata();
    assert.deepEqual([meta.width, meta.height], [width, width]);
  }
  for (const { cover } of posts) {
    for (const width of imageWidths) {
      const meta = await sharp(`dist/assets/art/${cover.image}-${width}.webp`).metadata();
      assert.deepEqual([meta.width, meta.height], [width, Math.round(width * 2 / 3)]);
    }
  }
});

test('the custom domain and shared artwork are present', async () => {
  assert.equal(read('/CNAME').trim(), new URL(origin).hostname);
  for (const path of pages) {
    const image = read(path).match(/property="og:image" content="([^"]+)"/)[1];
    const meta = await sharp('dist' + new URL(image).pathname).metadata();
    assert.deepEqual([meta.width, meta.height], [1200, 630]);
  }
});

test('plain Markdown works without a cover, with repeated headings and Windows line endings', () => {
  const draft = '# Tea & coffee\r\n\r\n*Oropis · February 1, 2027*\r\n\r\n## Tea\r\n\r\n*One* cup.\r\n\r\n## Tea\r\n\r\nTwo cups.';
  const post = parsePost('Tea-and-Coffee.md', draft);
  assert.equal(post.path, '/writing/tea-and-coffee/');
  assert.equal(post.iso, '2027-02-01');
  assert.equal(post.title, 'Tea & coffee');
  assert.equal(post.summary, 'One cup.');
  assert.equal(search([post], 'two cups')[0].path, '/writing/tea-and-coffee/#tea-2');
  assert.equal(post.cover.image, 'cover');
  assert.match(post.html, /<h2 id="tea-2">Tea<\/h2>/);
  assert.match(post.html, /<em>One<\/em> cup\./);
  assert.throws(() => parsePost('bad.md', draft.replace('February 1', 'February 31')), /Invalid publication date/);
  assert.throws(() => parsePost('empty.md', '   '), /title/);
});
