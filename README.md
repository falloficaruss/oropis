# Oropis

[Oropis](https://oropis.com/) is a static blog. Each file in [posts/](posts/) becomes an essay at `/writing/<filename>/`. The homepage, [text index](https://oropis.com/writing/), [RSS feed](https://oropis.com/feed.xml), social previews and sitemap are built from those files.

## Publish an essay

1. Create a Markdown file in `posts/`. Use a short filename such as `The-Next-Question.md`. Keep it stable after publishing because it determines the URL.
2. Use the same heading and date format as the first six essays. No extra metadata is required.

   ```md
   # The Next Question

   *Oropis · January 2, 2027*

   The first paragraph goes here.

   ## A section heading

   Include [source links](https://example.org/) as usual.
   ```

3. Commit to `master`. [GitHub Actions](https://github.com/falloficaruss/oropis/actions/workflows/pages.yml) builds and checks the site before publishing to GitHub Pages. All Markdown files in `posts/` are published, including future dates. Use the ignored `drafts/` folder for local work and keep a private backup of drafts.

The newest essay automatically takes the lead spot on the homepage. Earlier essays appear in the [illustrated grid](https://oropis.com/#writing) in reverse date order, with ties sorted by filename. The RSS feed includes the latest 20 essays in full. Reading times use 225 words per minute.

Use the magnifying glass or press `/` to search titles, summaries and full text. Results open in a new tab and link to the relevant section where possible. The build regenerates `/search.json` from the same Markdown. The browser loads it when someone opens search and runs each query locally.

## Connect a newsletter

Set `newsletterUrl` in [src/pages.js](src/pages.js) to the public HTTPS signup page. Leave it empty until the publication is ready. The link opens in a new tab near the homepage footer and below every essay. No external scripts or account keys are needed. Update [About](pages/about.md) and [Privacy](pages/privacy.md) when activating a provider.

For [Substack](https://substack.com/resources/newsletters), use the [public signup link](https://support.substack.com/hc/en-us/articles/360037830631-How-do-readers-subscribe-to-my-Substack-publication) ending in `/subscribe`. The default publication address is sufficient. Leave the domain pointed at GitHub Pages.

Write a short introduction linking to the original essay. [Send a test email](https://support.substack.com/hc/en-us/articles/360037832371-How-do-I-send-a-test-email-of-a-post-on-Substack) to yourself before publishing the issue in Substack. Publishing to GitHub Pages never sends email.

## Add artwork

New essays use the pigeon painting and their opening text by default. For a custom cover, save a landscape WebP file in [art/](art/) and add an entry to [src/covers.js](src/covers.js) using the lowercase, hyphenated filename without `.md` as the key. Use a separate image name per cover. The current illustrations measure 1536 × 1024 pixels.

- `image` names the WebP without its extension.
- `alt` describes the image.
- `summary` supplies the homepage, index and social preview text.

The build creates responsive illustrations at a 3:2 aspect ratio and a 1200 × 630 JPEG for link previews. The two original logo files live in [art/brand/](art/brand/). The build creates the header wordmark and icons from them. See the [illustration notes](art/README.md) for the source prompts.

## Work locally

Use Node.js 24 and npm. The preview command also uses Python 3.

```sh
npm ci
npm run preview
```

Open [localhost:4321](http://127.0.0.1:4321/). After editing, run `npm run build` in another terminal and refresh. Run `npm test` to rebuild and check the generated links, sitemap, feed and post format.

Edit the [About page](pages/about.md), [privacy policy](pages/privacy.md) and [terms](pages/terms.md) as Markdown. Their titles and descriptions live in [src/build.js](src/build.js). Each second-level heading on the About page adds a link to the navigation at the top of that page.

The layout and motto live in [src/pages.js](src/pages.js). Styles and small browser enhancements are in [public/assets/](public/assets/). Gelasio and Courier Prime Sans are served from this site with their Open Font Licenses.

## Hosting

[The deployment workflow](.github/workflows/pages.yml) publishes only `dist/` from `master`. The GitHub Pages publishing source is **GitHub Actions** and the custom domain is `oropis.com`. The site assumes it is served at the domain root. If moving it, update both the Pages custom domain and the origin in `src/pages.js` plus `public/CNAME`.

The previous site is preserved in the commit history before the blog replacement. Reverting to the old Jekyll project would also require switching Pages back to the root of the `master` branch.
