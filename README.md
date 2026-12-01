# Pulsar OS downloads site

Static site for **downloads-os.inled.es**. It is a plain HTML/CSS/JS site: edit the files here directly and push to `main`. No page generator runs in CI, so your edits are never overwritten.

## Pages

| File | URL | Data source |
| --- | --- | --- |
| `index.html` | `/` | `isos.json` |
| `isos.html` | `/isos` | `releases.json` |
| `flash.html` | `/flash` | static guide |
| `dino.html` | `/dino.html` | static game |

`assets/site.css` and `assets/site.js` are shared by both download pages. The JS renders editions, versions, cards and the SHA-256 verifier from the JSON at runtime, and shows the 10-second pre-download warning.

## Where the JSON comes from

The release manifests are **generated and committed by GitHub Actions in
[`Inled-Pulsar-OS/ISO`](https://github.com/Inled-Pulsar-OS/ISO)**, in `configs/`.
They are not maintained by hand here.

Before every deployment, `.github/workflows/deploy.yml` downloads
`configs/isos.json`, `configs/releases.json` and `configs/SHA256SUMS` from the
ISO repo (`main`) and validates the JSON. If that download fails, the committed
copies are deployed instead. The deployment also runs every 15 minutes so new
releases show up without a site edit.

To force a refresh immediately:

```sh
gh api repos/Inled-Pulsar-OS/downloads-os/dispatches -f event_type=manifests-updated
```

## Deploying

Cloudflare Pages project: `pulsaros-releases` (custom domain `downloads-os.inled.es`).

The workflow needs these repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

## Local preview

Any static server works, for example:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. The pages fetch `/isos.json` and
`/releases.json` from the site root.
