# AudioVault — accessibility fork

A deliberately plain, black-and-white fork of the [AudioVault website](https://audio-vault.app), built as a
test of how far pure semantics can go: no JavaScript, no external fonts or icons, no decoration. Same content,
different skeleton.

**Live:** <https://piotrlo.github.io/audiovault-a11y/>

Target: **WCAG 2.2 Level AA** — identical to ISO/IEC 40500:2025 and to clause 9 of EN 301 549 V4.1.1.

## What is here

- `index.html`, `pricing.html`, `accessibility.html` — three pages, shared `styles.css`
- `ZASADY.md` — the ten rules the pages are built against (in Polish), each with its WCAG criteria and test
- `CONTENT.md` — the source text, copied from the production site
- `tests/a11y.mjs` — Playwright + axe-core check over all three pages
- `.github/workflows/` — Pages deployment and the axe gate

## Checks

| Check | Result |
| --- | --- |
| Nu HTML Checker (W3C, 26.11.27) | 0 errors on all pages |
| axe-core 4.14, desktop viewport | 0 violations |
| Keyboard only | all controls reachable, visible focus ring, skip link first |
| Reflow at 320 px / 400% zoom | no horizontal scrolling |
| External requests | none besides Cartesia audio hosted by Cartesia |

Automated tools cover part of WCAG only. Reading order, label clarity and link purpose were reviewed by hand;
no screen-reader session is claimed.

## Run locally

```sh
python3 -m http.server 8080
```

Then open <http://127.0.0.1:8080/>.

## Run the checks

```sh
npm install --no-save playwright axe-core
npx playwright install chromium
node tests/a11y.mjs
```

## References

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [EN 301 549 V4.1.1](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [WCAG-EM Report Tool](https://www.w3.org/WAI/eval/report-tool/)
