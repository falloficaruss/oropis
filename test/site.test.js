import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { loadPosts, parsePost, escape } from '../src/posts.js';
import { origin } from '../src/pages.js';

const posts = loadPosts();
const read = path => readFileSync('dist' + path + (path.endsWith('/') ? 'index.html' : ''), 'utf8');
const home = read('/');
const index = read('/writing/');
const feed = read('/feed.xml');
const sitemap = read('/sitemap.xml');

test('each post has a reader page, a gallery entry, an index entry and a URL in the sitemap', () => {
  assert.equal((home.match(/class="entry"/g) || []).length, posts.length);
  assert.equal((sitemap.match(/<url>/g) || []).length, posts.length + 2);
  for (const post of posts) {
    const page = read(post.path);
    assert.ok(home.includes(`href="${post.path}"`));
    assert.ok(index.includes(`href="${post.path}"`));
    assert.ok(sitemap.includes(`<loc>${origin}${post.path}</loc>`));
    assert.ok(page.includes(`<h1>${escape(post.title)}</h1>`));
    assert.ok(page.includes(post.html));
    assert.ok(page.includes(`<link rel="canonical" href="${origin}${post.path}">`));
    assert.equal(page.match(/<h1>/g).length, 1);
  }
});

test('the feed lists the latest 20 or fewer posts once each, in order', () => {
  const urls = [...feed.matchAll(/<guid>(.*?)<\/guid>/g)].map(match => match[1]);
  assert.deepEqual(urls, posts.slice(0, 20).map(p => origin + p.path));
  assert.equal((feed.match(/<content:encoded>/g) || []).length, urls.length);
});

test('local links, images and section anchors resolve', () => {
  for (const path of ['/', '/writing/', '/404.html', ...posts.map(p => p.path)]) {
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

test('custom domain and shared artwork are present', () => {
  assert.equal(read('/CNAME').trim(), new URL(origin).hostname);
  for (const path of ['/', ...posts.map(p => p.path)]) {
    const image = read(path).match(/property="og:image" content="([^"]+)"/)[1];
    assert.ok(existsSync('dist' + new URL(image).pathname));
  }
});

test('plain Markdown works without a cover, with repeated headings and Windows line endings', () => {
  const draft = '# Tea & coffee\r\n\r\n*Oropis · February 1, 2027*\r\n\r\n## Tea\r\n\r\n*One* cup.\r\n\r\n## Tea\r\n\r\nTwo cups.';
  const post = parsePost('Tea-and-Coffee.md', draft);
  assert.equal(post.path, '/writing/tea-and-coffee/');
  assert.equal(post.iso, '2027-02-01');
  assert.equal(post.title, 'Tea & coffee');
  assert.equal(post.cover.image, 'cover');
  assert.match(post.html, /<h2 id="tea-2">Tea<\/h2>/);
  assert.match(post.html, /<em>One<\/em> cup\./);
  assert.throws(() => parsePost('bad.md', draft.replace('February 1', 'February 31')), /Invalid publication date/);
  assert.throws(() => parsePost('empty.md', '   '), /title/);
});
