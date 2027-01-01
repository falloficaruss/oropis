import { escape as html } from './posts.js';
import { painting } from './covers.js';

export const origin = 'https://oropis.com';
export const blurb = 'Oropis is a collection of essays about the business of technology.';
const artwork = '/assets/art/';
const label = 'Oropis';

function page({ path, title, description = blurb, article, content, noindex = false }) {
  const name = title ? title + ' · Oropis' : label;
  const cover = article?.cover ?? painting;
  const url = origin + path;
  const share = origin + artwork + cover.image + '.jpg';
  const structured = {
    '@context': 'https://schema.org',
    '@type': article ? 'BlogPosting' : 'WebSite',
    name, url, description, image: share,
    ...(article && {
      headline: article.title,
      author: { '@type': 'Organization', name: article.author, url: origin + '/' },
      datePublished: article.iso,
      wordCount: article.wordCount,
    }),
  };
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${html(name)}</title>
  <meta name="description" content="${html(description)}">
  <meta name="author" content="${html(article?.author || label)}">
  ${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
  <link rel="alternate" type="application/rss+xml" title="Oropis" href="/feed.xml">
  <link rel="icon" href="/mark.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" as="font" href="/assets/fonts/gelasio-normal.woff2" type="font/woff2" crossorigin>
  <link rel="preload" as="font" href="/assets/fonts/courier-prime-sans.woff2" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  <meta property="og:type" content="${article ? 'article' : 'website'}">
  <meta property="og:site_name" content="Oropis">
  <meta property="og:title" content="${html(title || label)}">
  <meta property="og:url" content="${url}">
  <meta property="og:description" content="${html(description)}">
  <meta property="og:image" content="${share}">
  <meta property="og:image:alt" content="${html(cover.alt)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  ${article ? `<meta property="article:published_time" content="${article.iso}">` : ''}
  ${noindex ? '' : `<script type="application/ld+json">${JSON.stringify(structured).replaceAll('<', '\\u003c')}</script>`}
  <script src="/assets/site.js" defer></script>
</head>
<body id="top">
  <a class="skip" href="#main">Skip to content</a>
  <header class="masthead mono">
    ${path === '/' ? '<h1><a href="/">Oropis</a></h1>' : '<a href="/">Oropis</a>'}
    <nav aria-label="Main">
      <a href="/#writing">Writing</a>
      <a href="/writing/"${path === '/writing/' ? ' aria-current="page"' : ''}>Index</a>
      <a href="/#info">Info</a>
    </nav>
  </header>
  <main id="main">${content}</main>
  <footer class="colophon mono">
    <span>© ${new Date().getUTCFullYear()} Oropis</span>
    <a href="#top">Back to top ↑</a>
  </footer>
</body>
</html>
`;
}

function picture(cover, mode, slug = '') {
  const { image, color, alt, size } = cover;
  const file = artwork + image;
  const lazy = mode === 'thumb';
  const sizes = {
    painting: '(max-width: 699px) 57vw, min(28vw, 360px)',
    banner: '(max-width: 540px) 60vw, min(41vw, 540px)',
    thumb: '(max-width: 480px) 54vw, (max-width: 860px) 26vw, min(18vw, 224px)',
  };
  return `<div class="plate ${mode}" style="--paper:${color};--size:${size}%;${slug ? `--plate:panel-${slug};--object:object-${slug}` : ''}">
    <img src="${file}-480.webp" srcset="${file}-240.webp 240w, ${file}-480.webp 480w, ${file}-800.webp 800w, ${file}-1120.webp 1120w"
      sizes="${sizes[mode]}" alt="${lazy ? '' : html(alt)}" width="1120" height="1120"
      ${lazy ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"'}>
  </div>`;
}

function gallery(posts) {
  return `<div class="gallery">
    ${posts.map(post => `<article class="entry">
      <a href="${post.path}">
        ${picture(post.cover, 'thumb', post.slug)}
        <time class="mono" datetime="${post.iso}">${post.iso.slice(0, 4)}</time>
        <h3>${html(post.title)}</h3>
      </a>
    </article>`).join('\n    ')}
  </div>`;
}

export function home(posts) {
  const start = posts.find(p => p.slug === 'the-trouble-with-a-good-title') || posts[0];
  const missed = posts.find(p => p.slug === 'whats-a-missed-call-worth');
  return page({
    path: '/',
    content: `
    <div class="intro">
      <div class="welcome">
        <img class="seal" src="/mark.svg" width="24" height="24" alt="">
        <p>${blurb} The stories start small, with ${missed ? `<a href="${missed.path}">a missed call</a>` : 'a missed call'} in India or a box of cold medicine in Shanghai.</p>
        <div class="links mono">
          <a href="${start.path}">Start here</a>
          <a href="/writing/" data-random>Browse index</a>
          <a href="/feed.xml">RSS feed</a>
        </div>
      </div>
      ${picture(painting, 'painting')}
    </div>
    <section id="writing" class="section">
      <h2>Writing</h2>
      ${gallery(posts)}
    </section>
    <section id="info" class="section">
      <h2>Info</h2>
      <div class="info-columns">
        <div>
          <h3 class="mono">About Oropis</h3>
          <p>What’s a robot worth to a pharmacist who already runs the night shift alone? Who buys twenty years of electricity for a computer you can rent by the day?</p>
          <p>Oropis follows questions like these through company filings, instruction manuals, and the occasional footnote.</p>
        </div>
        <div>
          <h3 class="mono">Reading</h3>
          <p>Browse the <a href="/writing/">full index</a> or add <a href="/feed.xml">Oropis</a> to your feed reader. Each new essay arrives in full.</p>
          <div class="links mono">
            <a href="/feed.xml">RSS feed</a>
            <button type="button" data-copy="feed" hidden>Copy feed link</button>
          </div>
        </div>
      </div>
    </section>`,
  });
}

export function essay(post, related) {
  return page({
    path: post.path,
    title: post.title,
    description: post.summary,
    article: post,
    content: `
    <article class="post">
      <header class="heading">
        <h1>${html(post.title)}</h1>
        <time class="mono" datetime="${post.iso}">${post.date}</time>
      </header>
      ${picture(post.cover, 'banner', post.slug)}
      <div class="prose">
        ${post.html}
      </div>
      <footer class="post-end">
        <img class="seal" src="/mark.svg" alt="" width="24" height="24" loading="lazy">
        <div class="links mono">
          <a href="/#writing">All writing</a>
          <button type="button" data-copy="essay" hidden>Copy link</button>
          <a href="/feed.xml">RSS feed</a>
        </div>
      </footer>
    </article>
    ${related.length ? `<section class="section"><h2>More writing</h2>${gallery(related)}</section>` : ''}`,
  });
}

export function indexPage(posts) {
  const years = [...new Set(posts.map(p => p.iso.slice(0, 4)))];
  return page({
    path: '/writing/',
    title: 'Writing index',
    description: 'An index of all essays published on Oropis, organised by year.',
    content: `
    <div class="catalogue">
      <header class="heading">
        <h1>Writing index</h1>
        <a class="mono" href="/#writing">View as grid</a>
      </header>
      ${years.map(year => `<section class="year">
        <h2>${year}</h2>
        <ul>${posts.filter(p => p.iso.startsWith(year)).map(p => `
          <li><a href="${p.path}">
            <time class="mono" datetime="${p.iso}">${new Date(p.iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })}</time>
            <div><h3>${html(p.title)}</h3><p>${html(p.summary)}</p></div>
            <span class="mono">${p.minutes} min</span>
          </a></li>`).join('')}
        </ul>
      </section>`).join('\n')}
    </div>`,
  });
}

export function notFound() {
  return page({
    path: '/404.html',
    title: 'Page not found',
    noindex: true,
    content: `
    <div class="welcome missing">
      <img class="seal" src="/mark.svg" alt="" width="24" height="24">
      <h1>Page not found</h1>
      <p>This page has moved or is no longer here.</p>
      <div class="links mono"><a href="/">Home</a><a href="/writing/">Writing index</a></div>
    </div>`,
  });
}
