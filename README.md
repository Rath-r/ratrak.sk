# Ratrak

Independent software development & creative technology.

Ratrak is Lucia’s personal portfolio and independent creative space. It brings together professional software development, experimental technology and creative projects.

**Website** [www.ratrak.sk](https://www.ratrak.sk)

## Three pillars

- **Studio** — professional software development, websites, interactive applications and technical collaboration.
- **Lab** — independent software, games, hardware and experimental projects.
- **Beyond the code** — automotive projects, visual design and physical making.

## Features

- Slovak and English pages with language switching that preserves the current project.
- Centralized portfolio data and reusable project pages with optional galleries and development updates.
- An interactive pixel-art snowcat with a hidden keyboard game.
- Localized search and sharing metadata, structured data and an automatically generated sitemap.
- Static HTML with no advertising tracking.

## Technology

Astro generates static HTML from reusable components and typed project data. TypeScript defines the content models, JavaScript handles interactions and native CSS provides responsive layouts and reduced-motion styles.

## Local development

Use Node.js and npm. From the repository root, install dependencies and start the development server.

```sh
npm install
npm run dev
```

Build the static site into `dist/` and preview that build locally.

```sh
npm run build
npm run preview
```

## Project structure

```text
public/          Static files copied directly into the build
src/
├── components/  Navigation, collections, project pages and metadata
├── content/     Bilingual copy, project data and shared types
├── layouts/     Shared HTML layout and mascot markup
├── pages/       Localized routes, redirects, sitemap and robots.txt
├── scripts/     Mascot, drawer and keyboard controls
└── styles/      Global CSS
```

## Content maintenance

| File | Purpose |
| --- | --- |
| `src/content/portfolio.ts` | Professional work and archive records |
| `src/content/lab.ts` | Independent projects, development status and currently building list |
| `src/content/beyond.ts` | Creative projects and collections |
| `src/content/project.ts` | Shared project, image and update types |
| `src/content/studio.js` | Studio services, introduction and contact copy |
| `src/content/seo.ts` | Localized metadata and indexable sitemap paths |
| `src/content/ratrak-dialogue.js` | Mascot dialogue by interaction and language |

Keep IDs stable and edit both `sk` and `en` together. Use `description` for listings and `detail` for longer project copy. Set `published` only after approval. Use `featured` for homepage previews and `currentlyBuilding` for active Lab work. Development status is independent of publication.

For Lab and Beyond the code, set `navigation` to `internal` for a detail page, `external` for an approved `publicApp` URL or `listing` for an unlinked entry.

Import approved local images with bilingual alt text and optional captions. Add dated updates with localized titles, descriptions and optional images. Keep private originals outside the repository and drafts out of `public/`.

## Deployment

The static site is deployed manually to Websupport using the contents of `dist/`. See the [release checklist](RELEASE.md) for approval, backup, upload, verification, rollback and monthly maintenance.

## Author

Lucia — Ratrak
