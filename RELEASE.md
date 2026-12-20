# Ratrak 2.0 release checklist

## Before approval

- [ ] Owner approves both languages, project copy, sharing artwork, links and public assets. Check LinkedIn in a normal browser. Review Safari, Firefox and a physical phone.
- [ ] Meta Pixel has been removed. Check the generated files for tracking scripts, identifiers and fallback images. In a clean browser profile, record network activity from the first request with JavaScript enabled, then disabled. Verify that neither mode attempts any advertising requests, including blocked requests.
- [ ] After owner approval, commit the reviewed changes and confirm the release revision with `git rev-parse HEAD`. Require a clean `git status --short`. Record the previous working revision too.
- [ ] Run `npm run build` and `npm run preview`. Check the 22 content pages, seven redirect documents, sitemap.xml, robots.txt, social.png and favicons. Check for draft names, private data and unapproved assets in dist.

## Manual Websupport deployment

- [ ] Confirm the actual document root for `www.ratrak.sk`, the bare-domain mapping, HTTPS certificates, directory indexes and any existing host, cache or redirect rules. Back up the entire current site including hidden files and hosting rules outside the web root. Verify that the backup can be restored.
- [ ] Upload the **contents** of dist into the confirmed root. Prefer staging and switching directories when supported. Otherwise upload _astro, ratrak and other assets first, then nested HTML, homepages and redirect documents, then sitemap.xml and robots.txt. Keep previous hashed assets during cache turnover. Do not upload source, tooling, credentials or backups. Preserve unrelated hosting files.
- [ ] Configure the following permanent redirects separately in Websupport after checking for conflicts. Test temporarily before making them permanent. Use 301 or 308, match exact paths with or without a trailing slash, preserve queries and avoid redirect loops. Keep generated HTML fallbacks.

| Incoming path | Destination on https://www.ratrak.sk |
| --- | --- |
| / | /sk/ |
| /sk/teaching | /sk/#about |
| /en/teaching and /teaching | /en/#about |
| /sk/logbook | /sk/ |
| /en/logbook and /logbook | /en/ |

- [ ] Send HTTP and bare-domain traffic to HTTPS www, preserving paths. Where possible combine host and legacy rules into one redirect. Keep canonical directory URLs ending in a slash. Do not redirect the separate medzi.ratrak.sk application.
- [ ] Smoke-test both languages, project deep links and back links, contact, external links, language switching, drawer focus, keyboard controls, mascot and mobile layout. Verify legacy Location headers including About fragments, TLS, canonical tags, share image, icons, sitemap, robots, console and zero advertising requests with JavaScript enabled and disabled. Check for old files still reachable at retired paths.
- [ ] If checks fail, restore the previous directory and hosting rules from backup, purge affected caches and repeat smoke tests. Keep the failed build outside the public root for diagnosis.
- [ ] Only after successful deployment and authorization, tag the exact deployed commit using `git tag -a v2.0.0 <deployed-commit> -m "Ratrak 2.0"`. Publish the tag only with approval.

## Monthly content maintenance

1. Edit src/content/lab.ts or src/content/beyond.ts. Keep IDs stable. Update both languages together. The short description feeds listings and project metadata. Separate paragraphs in detail with `\n\n`. The first paragraph becomes the lead. Use approved facts and preserve collaboration and development status.
2. Keep drafts unpublished. Only published internal projects receive detail routes. Check featured, currentlyBuilding where applicable, order and navigation. Only use approved public links.
3. Before adding photos, verify permission, remove location metadata and obscure private details such as registration plates. Keep private originals outside the repo. Import sanitized files from a local folder such as src/content/images (create it when needed). Files in public are always copied to dist. Review the generated output even for unpublished entries.
4. Use the existing Artwork structure in src/content/project.ts. Astro reads dimensions from the import. Supply localized alt text and optional captions. The cover also becomes the social image, so review its crop and prefer landscape photography suitable for sharing. Without a cover, public/social.png is used.
5. Add updates in the intended display order with real ISO dates. The following field patterns use variables representing approved copy and imports.

```ts
const photo = { src: importedPhoto, alt: { sk: altSk, en: altEn } };
// In the project record
cover: photo,
gallery: [anotherPhoto],
updates: [{
  date: actualDate, // YYYY-MM-DD
  title: { sk: titleSk, en: titleEn },
  description: { sk: textSk, en: textEn },
  images: [progressPhoto],
}],
```

6. Rebuild and preview both languages on desktop and mobile. Verify links, images, dates, alt text, social previews and publication exclusions. Repeat the approval, backup, upload and rollback checks above.
