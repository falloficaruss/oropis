import { cpSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { loadPosts, renderProse, escape } from './posts.js';
import { home, essay, indexPage, infoPage, notFound, origin, blurb } from './pages.js';
import { imageWidths } from './covers.js';

const posts = loadPosts();
const output = '.building';
const pages = [
  {
    slug: 'about', title: 'About Oropis',
    description: 'About Abhishek Shinde and the essays he writes on the business of technology.',
  },
  {
    slug: 'privacy', title: 'Privacy policy',
    description: 'How Oropis handles visits, external links and correspondence.',
  },
  {
    slug: 'terms', title: 'Terms of use',
    description: 'Reading, sharing and republishing Oropis essays and illustrations.',
  },
];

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

async function renderArt({ image }) {
  const base = output + '/assets/art/' + image;
  const source = sharp(`art/${image}.webp`);
  const { width: w, height: h } = await source.metadata();
  for (const width of imageWidths) {
    if (w === width && h === Math.round(width * 2 / 3)) {
      cpSync(`art/${image}.webp`, `${base}-${width}.webp`);
      continue;
    }
    await source.clone().resize(width, Math.round(width * 2 / 3))
      .webp({ quality: 84, smartSubsample: true })
      .toFile(`${base}-${width}.webp`);
  }
  await source.resize(1200, 630).jpeg({ quality: 90 }).toFile(base + '.jpg');
}

// Keep the last complete preview available while the artwork is being processed.
rmSync(output, { recursive: true, force: true });
cpSync('public', output, { recursive: true });
mkdirSync(output + '/assets/art', { recursive: true });
// Use the original brand files as inputs. Only the web-sized versions are published.
const monogram = sharp('art/brand/o.png');
const logo = sharp('art/brand/oropis.png');
const wordmark = await logo.clone().resize(760).png().toBuffer();
await Promise.all([
  logo.resize(448).webp({ lossless: true }).toFile(output + '/assets/oropis.webp'),
  sharp({ create: { width: 1200, height: 630, channels: 3, background: '#fffaf1' } })
    .composite([{ input: wordmark }]).jpeg({ quality: 94 }).toFile(output + '/assets/oropis.jpg'),
  monogram.clone().resize(32).png().toFile(output + '/favicon-32.png'),
  monogram.clone().resize(96).png().toFile(output + '/favicon-96.png'),
  monogram.clone().resize(180).png().toFile(output + '/apple-touch-icon.png'),
]);
const images = new Map(posts.map(({ cover }) => [cover.image, cover]));
await Promise.all([...images.values()].map(renderArt));

write('/', home(posts));
write('/writing/', indexPage(posts));
write('/search.json', JSON.stringify(posts.map(({ path, title, date, summary, passages }) =>
  ({ path, title, date, summary, passages }))));
for (const page of pages) {
  const prose = renderProse(readFileSync(`pages/${page.slug}.md`, 'utf8'));
  write(`/${page.slug}/`, infoPage(page, prose));
}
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
const paths = ['/', '/writing/', ...pages.map(p => `/${p.slug}/`), ...posts.map(p => p.path)];
write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${paths.map(path => `<url><loc>${origin}${path}</loc></url>`).join('\n  ')}
</urlset>
`);
write('/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
rmSync('dist', { recursive: true, force: true });
renameSync(output, 'dist');
console.log(`Built Oropis with ${posts.length} essays in dist/.`);
