import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { escape as html } from './posts.js';
import { imageWidths } from './covers.js';

export const origin = 'https://oropis.com';
export const blurb = 'Oropis is a collection of essays about the business of technology.';
const artwork = '/assets/art/';
const label = 'Oropis';
const version = file => createHash('sha256').update(readFileSync('public/assets/' + file)).digest('hex').slice(0, 10);
const cssVersion = version('site.css');
const jsVersion = version('site.js');
const searchVersion = version('search.js');
const instagram = 'https://www.instagram.com/oropismedia/';
// Only the part before .substack.com in the publication's public address.
export const substackPublication = 'oropismedia';
const tab = 'target="_blank" rel="noopener noreferrer" aria-describedby="new-tab"';
const wordmark = `<a class="brand" href="/" ${tab}><img src="/assets/oropis.webp" width="112" height="38" alt="Oropis"></a>`;
const monogram = '<img class="seal" src="/favicon-96.png" width="32" height="32" alt="">';
const camera = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/>
          <circle cx="12" cy="12" r="4.6"/>
          <circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none"/>
        </svg>`;
const magnifier = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="10.25" cy="10.25" r="7.25"/>
          <path d="m15.5 15.5 6 6" stroke-linecap="round"/>
        </svg>`;
const publisher = {
  '@type': 'Organization', name: label, url: origin + '/',
  logo: origin + '/apple-touch-icon.png', sameAs: [instagram],
};
const pageTypes = { '/': 'WebSite', '/about/': 'AboutPage', '/writing/': 'CollectionPage' };

function page({ path, title, description = blurb, article, cover = article?.cover, content, noindex = false }) {
  const name = title && path !== '/about/' ? title + ' · Oropis' : title || label;
  const url = origin + path;
  const share = origin + (cover ? artwork + cover.image + '.jpg' : '/assets/oropis.jpg');
  const structured = {
    '@context': 'https://schema.org',
    '@type': article ? 'BlogPosting' : pageTypes[path] || 'WebPage',
    name, url, description, image: share, publisher,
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
  <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">
  <link rel="preload" as="font" href="/assets/fonts/gelasio-normal.woff2" type="font/woff2" crossorigin>
  <link rel="preload" as="font" href="/assets/fonts/courier-prime-sans.woff2" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css?v=${cssVersion}">
  <meta property="og:type" content="${article ? 'article' : 'website'}">
  <meta property="og:site_name" content="Oropis">
  <meta property="og:title" content="${html(title || label)}">
  <meta property="og:url" content="${url}">
  <meta property="og:description" content="${html(description)}">
  <meta property="og:image" content="${share}">
  <meta property="og:image:alt" content="${html(cover?.alt ?? 'The Oropis wordmark in burnt orange on ivory.')}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  ${article ? `<meta property="article:published_time" content="${article.iso}">` : ''}
  ${noindex ? '' : `<script type="application/ld+json">${JSON.stringify(structured).replaceAll('<', '\\u003c')}</script>`}
  <script src="/assets/site.js?v=${jsVersion}" defer></script>
  <script src="/assets/search.js?v=${searchVersion}" type="module"></script>
</head>
<body id="top">
  <a class="skip" href="#main">Skip to content</a>
  <span id="new-tab" hidden>Opens in a new tab</span>
  <header class="masthead mono">
    ${wordmark}
    <nav aria-label="Main">
      <a href="/#writing" ${tab}>Writing</a>
      <a href="/writing/" ${tab}${path === '/writing/' ? ' aria-current="page"' : ''}>Index</a>
      <a href="/about/" ${tab}${path === '/about/' ? ' aria-current="page"' : ''}>About</a>
      <a class="instagram" href="${instagram}" ${tab} aria-label="Instagram, @oropismedia">${camera}</a>
      <button class="search-toggle" type="button" aria-label="Search essays" title="Search essays (/)" aria-controls="search" aria-haspopup="dialog" hidden>${magnifier}</button>
    </nav>
  </header>
  <main id="main">${content}</main>
  <footer class="colophon mono">
    <span>© ${new Date().getUTCFullYear()} Oropis</span>
    <div class="links">
      <a href="/privacy/" ${tab}>Privacy</a>
      <a href="/terms/" ${tab}>Terms</a>
    </div>
    <a href="#top">Back to top ↑</a>
  </footer>
  <dialog id="search" aria-label="Search essays">
    <div class="search-input">
      ${magnifier}
      <input type="text" role="searchbox" inputmode="search" id="query" placeholder="Search essays" aria-label="Search essays" autocomplete="off" maxlength="120" enterkeyhint="search" autofocus>
      <button type="button" class="clear-search mono">Clear</button>
      <button type="button" class="close-search" aria-label="Close search">
        <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg>
      </button>
    </div>
    <p id="matches" class="mono" role="status"></p>
    <ul id="results"></ul>
    <p class="search-fallback" hidden>Browse the <a href="/writing/" ${tab}>writing index</a>.</p>
  </dialog>
</body>
</html>
`;
}

function picture({ image, alt }, mode) {
  const file = artwork + image;
  const lazy = mode === 'thumb';
  const sizes = {
    feature: '(max-width: 860px) calc(100vw - 40px), min(58vw, 760px)',
    banner: '(max-width: 860px) calc(100vw - 40px), min(100vw - 80px, 1280px)',
    thumb: 'auto, (max-width: 480px) calc(100vw - 40px), (max-width: 860px) 48vw, min(46vw, 620px)',
  };
  const sources = imageWidths.map(w => `${file}-${w}.webp ${w}w`).join(', ');
  return `<div class="plate ${mode}">
    <img src="${file}-768.webp" srcset="${sources}"
      sizes="${sizes[mode]}" alt="${lazy ? '' : html(alt)}" width="1536" height="1024"
      ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>
  </div>`;
}

export function newsletter(publication = substackPublication) {
  if (!publication) return '';
  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(publication)) {
    throw new Error('Use only the publication name before .substack.com.');
  }
  // Version both URLs to avoid the cached 404 from before this publication existed.
  const base = `https://${publication}.substack.com`;
  return `<details id="newsletter">
          <summary>Get Oropis by email <span aria-hidden="true">+</span></summary>
          <template>
            <iframe title="Subscribe to the free Oropis newsletter on Substack" src="${base}/embed?v=1"
              width="480" height="150" referrerpolicy="no-referrer"></iframe>
          </template>
          <a class="mono" href="${base}/subscribe?v=1" ${tab}>Subscribe on Substack ↗</a>
        </details>`;
}

function gallery(posts) {
  return `<div class="gallery">
    ${posts.map(post => `<article class="entry">
      <a href="${post.path}" ${tab}>
        ${picture(post.cover, 'thumb')}
        <time class="mono" datetime="${post.iso}">${post.date}</time>
        <h3>${html(post.title)}</h3>
      </a>
    </article>`).join('\n    ')}
  </div>`;
}

export function home(posts) {
  const [latest, ...earlier] = posts;
  return page({
    path: '/',
    cover: latest.cover,
    content: `
    <article class="lead"${earlier.length ? '' : ' id="writing"'}>
      <a href="${latest.path}" ${tab}>
        <div class="lead-copy">
          <div class="dateline mono">
            <span>Latest essay</span>
            <time datetime="${latest.iso}">${latest.date}</time>
          </div>
          <h1>${html(latest.title)}</h1>
          <p>${html(latest.summary)}</p>
          <div class="read-line mono">
            <span id="read">Read essay <span aria-hidden="true">↗</span></span>
            <span>${latest.minutes} min read</span>
          </div>
        </div>
        ${picture(latest.cover, 'feature')}
      </a>
    </article>
    ${earlier.length ? `
    <section id="writing" class="section">
      <div class="section-head">
        <h2>Earlier essays</h2>
        <a class="mono" href="/writing/" ${tab}>Full index ↗</a>
      </div>
      ${gallery(earlier)}
    </section>` : ''}
    <section id="info" class="section" aria-label="About Oropis">
      <div class="welcome">
        ${monogram}
        <p>${blurb}</p>
        ${newsletter()}
        <div class="links mono">
          <a href="${instagram}" ${tab} aria-label="Instagram, @oropismedia">@oropismedia</a>
          <a href="/writing/" ${tab} data-random>Browse index</a>
          <a href="/feed.xml" ${tab}>RSS feed</a>
          <button type="button" data-copy="feed" hidden>Copy feed link</button>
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
      ${picture(post.cover, 'banner')}
      <div class="prose">
        ${post.html}
      </div>
      <footer class="post-end">
        ${monogram}
        ${newsletter()}
        <div class="links mono">
          <a href="/writing/" ${tab}>All writing</a>
          <button type="button" data-copy="essay" hidden>Copy link</button>
          <a href="/feed.xml" ${tab}>RSS feed</a>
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
        <a class="mono" href="/" ${tab}>Illustrated view ↗</a>
      </header>
      ${years.map(year => `<section class="year">
        <h2>${year}</h2>
        <ul>${posts.filter(p => p.iso.startsWith(year)).map(p => `
          <li><a href="${p.path}" ${tab}>
            <time class="mono" datetime="${p.iso}">${new Date(p.iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })}</time>
            <div><h3>${html(p.title)}</h3><p>${html(p.summary)}</p></div>
            <span class="mono">${p.minutes} min</span>
          </a></li>`).join('')}
        </ul>
      </section>`).join('\n')}
    </div>`,
  });
}

export function infoPage({ slug, title, description }, { html: body, sections }) {
  const isAbout = slug === 'about';
  return page({
    path: `/${slug}/`,
    title,
    description,
    content: `
    <article class="info-page">
      <header class="heading">
        ${monogram}
        <h1>${html(title)}</h1>
        ${isAbout ? `<nav class="links mono" aria-label="On this page">
          ${sections.map(({ id, title }) => `<a href="#${id}">${html(title)}</a>`).join('\n          ')}
        </nav>` : ''}
      </header>
      <div class="prose">
        ${body}
      </div>
    </article>`,
  });
}

export function notFound() {
  return page({
    path: '/404.html',
    title: 'Page not found',
    noindex: true,
    content: `
    <div class="welcome missing">
      ${monogram}
      <h1>Page not found</h1>
      <p>This page has moved or is no longer here.</p>
      <div class="links mono"><a href="/" ${tab}>Home</a><a href="/writing/" ${tab}>Writing index</a></div>
    </div>`,
  });
}
