<p align="center">
  <img alt="Zoorik. Unified Kubernetes Infrastructure Optimization." src=".github/brand/zoorik-banner-2560x640.jpg" width="100%">
</p>

# zoorik.com

The source of [zoorik.com](https://zoorik.com), the website of Zoorik. Zoorik keeps Kubernetes
clusters on AKS and EKS secure and reduces their cost, autonomously without downtime.

The site is built with [Next.js](https://nextjs.org) and served by
[OpenNext](https://opennext.js.org/cloudflare) on Cloudflare Workers. Every page is prerendered at
build. Plain CSS sheets in `src/styles/` give the site its look.

## Run it

You need Node.js 22.

```sh
npm ci
npm run dev
```

The site opens at http://localhost:3000.

## Check a change

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

To serve the production build on the Workers runtime, as the live site runs it:

```sh
npm run preview
```

## Where things are

| Path | What it holds |
|---|---|
| `src/app/(design)/` | One folder per page in the site's design, with the words it prints; plus the home page and the two sign-in pages |
| `src/design/` | What those pages are made of: `kit.tsx` (the pieces), `pages.ts` (every page's title, description and place), the header, the footer, the icons and the scripts |
| `src/styles/design/` | Their styles |
| `src/app/(classic)/` | The pages that keep the site's first design: the Learn articles, the glossary, Amoeba, comparisons and install guides |
| `src/content/`, `src/features/`, `src/components/`, `src/styles/` | The words, sections, shared parts and styles of those pages |
| `src/content/learn/articles/` | One file per Learn article, named by its slug; a new file is a new page at `/learn/<slug>` |
| `src/config/` | Addresses, share cards and structured data for every page |
| `scripts/` | `gen-learn-index.mjs`, which lists the Learn articles before dev, typecheck, test and build; `learn-from-draft.mjs`, which writes an article and its diagrams from its draft; and `gen-authors.mjs`, which writes `src/content/authors.ts`; the last two share `curly-quotes.mjs` |
| `public/` | Files served as they are: pictures, the logo, PDFs and share cards |

The two groups never share a style sheet. Every link is a plain anchor, so each page is a full load
and only its own styles are on it.

## Deploy

A merge to `main` deploys the site. The [deploy workflow](.github/workflows/deploy.yml) runs the
typecheck and lint, builds the OpenNext bundle and deploys it to Cloudflare Workers.

## Contributing

Issues and pull requests are welcome. Run the checks above before you open a pull request.

To report a security issue, follow [zoorik.com/security](https://zoorik.com/security) or
[security.txt](https://zoorik.com/.well-known/security.txt). Please don't open a public issue
for it.

## Licence

The code is licensed under the [Apache License 2.0](LICENSE). The Zoorik, Coral and Amoeba names
and marks, and the site's content (its text, films, images and PDFs), are not covered by the
licence; see [NOTICE](NOTICE).

---

<p align="center"><sub><a href="https://zoorik.com">zoorik.com</a> · <a href="https://zoorik.com/docs">Docs</a> · <a href="https://zoorik.com/security">Security</a> · <a href="https://github.com/getzoorik">Zoorik on GitHub</a></sub></p>
<p align="center"><sub>The Zoorik, Coral and Amoeba names and logos belong to Zoorik Private Limited.</sub></p>
