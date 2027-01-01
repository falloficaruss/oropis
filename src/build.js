import { cpSync, mkdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { loadPosts, escape } from './posts.js';
import { home, essay, indexPage, notFound, origin, blurb } from './pages.js';
import { painting } from './covers.js';

const posts = loadPosts();
const output = '.building';

function write(path, body) {
  const file = output + path + (path.endsWith('/') ? 'index.html' : '');
  mkdirSync(file.slice(0, file.lastIndexOf('/')), { recursive: true });
  writeFileSync(file, body);
}

function feedItem(p) {
  const url = origin + p.path;
  const content = p.html.replace(/(href|src)="(?!https?:|mailto:)([^"]+)"/g, (_, attr, value) =>
    `${attr}="${new URL(value, url).href}"`);
  return `<item>
      <title>${escape(p.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(p.iso).toUTCString()}</pubDate>
      <description>${escape(p.summary)}</description>
      <content:encoded>${escape(content)}</content:encoded>
    </item>`;
}

async function renderArt({ image, color, size }) {
  const base = output + '/assets/art/' + image;
  const source = sharp(`art/${image}.webp`);
  const meta = await source.metadata();
  if (meta.width !== meta.height) throw new Error(`Use a square image for ${image}.`);
  for (const width of [240, 480, 800, 1120]) {
    await source.clone().resize(width).webp({ quality: 85, smartSubsample: true })
      .toFile(`${base}-${width}.webp`);
  }
  const object = await source.resize(Math.round(630 * size / 100)).png().toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: color } })
    .composite([{ input: object }]).jpeg({ quality: 90 }).toFile(base + '.jpg');
}

// Keep the last complete preview available while the artwork is being processed.
rmSync(output, { recursive: true, force: true });
cpSync('public', output, { recursive: true });
mkdirSync(output + '/assets/art', { recursive: true });
await sharp('public/mark.svg', { density: 300 }).resize(180).flatten({ background: 'white' })
  .png().toFile(output + '/apple-touch-icon.png');
const images = new Map([painting, ...posts.map(p => p.cover)].map(cover => [cover.image, cover]));
await Promise.all([...images.values()].map(renderArt));

write('/', home(posts));
write('/writing/', indexPage(posts));
write('/404.html', notFound());
posts.forEach((post, i) => {
  const next = posts.slice(i + 1).concat(posts.slice(0, i)).slice(0, 3);
  write(post.path, essay(post, next));
});

write('/feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Oropis</title>
    <link>${origin}/</link>
    <atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escape(blurb)}</description>
    <language>en</language>
    ${posts.slice(0, 20).map(feedItem).join('\n    ')}
  </channel>
</rss>
`);
const paths = ['/', '/writing/', ...posts.map(p => p.path)];
write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${paths.map(path => `<url><loc>${origin}${path}</loc></url>`).join('\n  ')}
</urlset>
`);
write('/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
rmSync('dist', { recursive: true, force: true });
renameSync(output, 'dist');
console.log(`Built Oropis with ${posts.length} essays in dist/.`);
