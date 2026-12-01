# Pulsar OS downloads site

Site for **downloads-os.inled.es**, built with [Astro](https://astro.build). It is
mostly static: the pages, layout and translations are editable source files, and
the release data (editions, versions, filenames, sizes, checksums) is fetched at
runtime from `isos.json` and `releases.json`.

## Languages

| Language | URL |
| --- | --- |
| English | `/`, `/isos`, `/flash` |
| Spanish | `/es/`, `/es/isos`, `/es/flash` |
| French | `/fr/`, `/fr/isos`, `/fr/flash` |
| Italian | `/it/`, `/it/isos`, `/it/flash` |
| German | `/de/`, `/de/isos`, `/de/flash` |

All text lives in `src/i18n/ui.ts`. English is the reference dictionary; the
other four are typed against it, so a missing key fails the build. Adding a
language means adding it to `languages` plus a dictionary, and the `/[lang]`
routes pick it up automatically.

On the English pages a tiny inline script checks `navigator.languages` and sends
visitors whose browser is Spanish, French, Italian or German to the matching
translation. A URL that already contains a language prefix always wins, and the
language menu remembers the visitor's explicit choice in `localStorage`
(`pulsar-locale`), including "English", which disables the redirect.

## Layout

```
src/
  i18n/ui.ts              all translations
  layouts/Base.astro      header (logo, nav, Discord/Telegram, language menu), footer
  components/DownloadPage.astro   downloads and recovery pages
  components/FlashPage.astro      USB guide
  pages/                  English routes + [lang]/ localized routes
  scripts/site.js         renders editions/versions/cards + SHA-256 verifier + 10 s download modal
  styles/site.css         all styles
public/
  isos.json releases.json SHA256SUMS   release data (refreshed by CI)
  dino.html _headers
```

## Where the JSON comes from

The release manifests are **generated and committed by GitHub Actions in
[`Inled-Pulsar-OS/ISO`](https://github.com/Inled-Pulsar-OS/ISO)**, in `configs/`.
They are not maintained by hand here.

Before every deployment, `.github/workflows/deploy.yml` downloads
`configs/isos.json`, `configs/releases.json` and `configs/SHA256SUMS` from the
ISO repo (`main`) into `public/` and validates the JSON. If that download fails,
the committed copies are deployed instead. The deployment also runs every 15
minutes so new releases show up without a site edit.

To force a refresh immediately:

```sh
gh api repos/Inled-Pulsar-OS/downloads-os/dispatches -f event_type=manifests-updated
```

## Local development

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/
```

## Deploying

Cloudflare Pages project: `pulsaros-releases` (custom domain `downloads-os.inled.es`).
CI runs `npm ci && npm run build` and deploys `dist/`.

The workflow needs these repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
