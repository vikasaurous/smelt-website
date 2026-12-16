# Review notes (cleanup pass)

## Fixed
- Example bullet contradicted the site's own promise: the "after" text added "12 supplier accounts" and "escalated", which the "before" text never said. The example and its interview prompt now only use facts present in the original bullet (both in `site/index.html` and the regenerated `site/assets/img/og-image.png`).
- "Your resume stays in your browser" (home page, two places) contradicted the privacy policy. Now "Your resume is saved in your browser."
- `README.md` was inside `site/`, so it would have been published at `/README.md`. Moved to `docs/DEPLOY.md`.
- Removed two unused poster images from `site/assets/img/`.
- Mixed line endings (some files CRLF): all normalised to LF; added `.gitattributes` and `.editorconfig`.
- Added `Strict-Transport-Security` to `_headers`.
- Added `.gitignore`; screenshot folders (about 38 MB, many duplicates) are no longer part of the project or the zip.
- Added `scripts/launch.mjs` to list placeholders and replace domain and email in one step (normalizes missing `https://` and removes stale domain-only `TODO` comments when `domain` is set).
- Added mobile menu keyboard focus management and `Escape`-to-close in `site/assets/js/main.js`.
- Made every top-level section (`main > section`) across all pages full viewport width (`100%`) and `min-height: 100svh` sticky-stacking in `site/assets/css/styles.css` and `site/assets/js/main.js`, with dynamic `--sticky-top` calculation for sections taller than the viewport, `overflow-x: clip`, explicit opaque backgrounds, and unstuck `#hash` / `focusin` scroll handling.
- Added a thin (`2px`) top forest-green scroll progress line (`.scroll-progress`), a bottom-anchored (`28px`) floating 3D pill navbar (`.floating-pill`) with a circular logo emblem (`smelt.` wordmark kept in main `.site-header`) and 4 navigation links (`How it works`, `Pricing`, `Privacy`, `Support`), unified 3D tactile styling on `.btn-primary`/`.btn-secondary` buttons, hover-sliding link underlines, and calmer wheel/anchor scroll pacing in `site/assets/css/styles.css` and `site/assets/js/main.js`.
- Upgraded the home hero in `site/index.html`, `site/assets/css/styles.css`, and `site/assets/js/main.js` into a two-column editorial workbench (`.hero-workbench` with desktop divider border and `48px` copper `.hero-rule` below `<h1>`) paired with a live interactive example panel: 3 clickable role scenarios (`Ops Analyst` 68% amber, `Support Lead` 84% green, `Supply Planner` 46% red) with strictly fact-preserving bullet rewrites, `0% -> 68%` entrance ring sweep, proofreader highlight sweep, `Edited`/`Original` toggle, and an interactive `Approve line` button with single-line footer layout and `prefers-reduced-motion` support.
- Converted the `"Chrome Web Store listing coming soon."` install notice in `site/assets/css/styles.css` and `site/assets/js/main.js` from an expanding inline box into a fixed bottom-right dismissible toast (`#install-toast`) with close button (`×`), `Escape`/same-page-link dismissal, reduced-motion support, and responsive clearance above `.floating-pill` below `1280px`.
- Trimmed `#faq` in `site/index.html` from 11 questions to 6 (`Is it free?`, `Do you store my resume?`, `Does Smelt invent experience?`, `Which sites does it work on?`, `Can I get a refund?`, `Does it guarantee interviews?`) with <= 40-word answers folding account and resume-usage context into items 1 and 2 while keeping account deletion on Support and credit details on Pricing.
- Added `docs/PLACEHOLDERS.md` and `docs/TEST-REPORT.md` (headless Chrome responsive/theme/sticky/hero/toast/keyboard checks, link check, page weights, and WCAG contrast verification).

## Not fixed (needs you)
See `docs/PLACEHOLDERS.md`. The site is still a pre-launch draft (`https://app.smelt.workers.dev` and `support.smelt@gmail.com` applied; 49 lines still contain placeholders): the walkthrough video slot is still a placeholder, legal pages need a professional review, and Lighthouse was not run.
