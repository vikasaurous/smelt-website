# Pre-launch test report

Static and headless Chrome verification run against `site/` before launch.

## Summary

| Check | Result | Scope / notes |
|---|---|---|
| Internal links & fragments | Pass (0 broken) | All `href` / `src` paths and `#id` anchors across all 7 HTML files |
| Page weight (< 300 KB target) | Pass (173.2–194.4 KB) | HTML + CSS + JS + `fraunces-600.woff2` + `inter-latin.woff2` + `logo.svg` + `favicon-32x32.png` |
| WCAG AA text contrast | Pass (min 5.13:1) | All 32 light & dark CSS token pairs >= 4.5:1 |
| Full-viewport sticky sections | Pass (0 failures) | All `main > section` elements across all 7 routes at `320`, `375`, `768`, `1280` px (`width === 100%`, `height >= 100svh`, opaque bg, `position: sticky`) |
| Scroll progress, 3D pill & pacing | Pass | Top `2px` forest-green `scaleX` progress bar, bottom-anchored (`28px`) 3D floating pill navbar with rounded logo badge + 4 links + `Add to Chrome`, consistent 3D button styling across all buttons, hover sliding link underlines, unified closing CTA + footer screen, damped wheel pacing (`0.55x`), eased anchor scroll |
| Responsive layout & themes | Pass (0 overflows) | All 7 routes at `320`, `375`, `768`, `1280` px in `light` and `dark` (`prefers-color-scheme`) |
| Fonts, assets & console | Pass (0 errors) | Local `Fraunces` & `Inter` loaded, all images `naturalWidth > 0`, `og-image.png` is `1200x630`, 0 JS runtime exceptions |
| Interactive JS & keyboard nav | Pass | Hero workbench (`Ops Analyst` 68% / `Support Lead` 84% / `Supply Planner` 46% role switch, `0% -> 68%` entrance ring sweep, highlight sweep, `Edited`/`Original` toggle, `Approve line` state, `prefers-reduced-motion` path), bottom-right dismissible Chrome Web Store toast (`#install-toast`, close button / `Escape` / hash-link dismiss, pill clearance at `320`–`1280` px), mobile menu & pill drawer focus + `Escape`, FAQ `<details>` sticky resize sync, backward `#hash` & `focusin` reveal |
| HTML / ARIA / metadata | Pass | 0 duplicate IDs, 0 missing `aria-labelledby`/`aria-controls` targets, valid JSON-LD, canonical == `og:url` |
| Placeholders (`launch.mjs check`) | Pending (49 lines) | Expected pre-launch placeholders listed in `docs/PLACEHOLDERS.md` (domain `https://app.smelt.workers.dev` and email `support.smelt@gmail.com` set) |
| Walkthrough video | Not added | Placeholder slot remains in `site/index.html` (`#walkthrough`) |
| Lighthouse audit | Not run | Lighthouse CLI is not installed in this offline environment; run before launch |

## Page weights (excluding `og-image.png` and video)

- `404.html`: 173.2 KB (4,994 B HTML + shared assets)
- `refund/index.html`: 182.1 KB (14,101 B HTML + shared assets)
- `pricing/index.html`: 182.7 KB (14,650 B HTML + shared assets)
- `support/index.html`: 183.9 KB (15,945 B HTML + shared assets)
- `terms/index.html`: 184.7 KB (16,719 B HTML + shared assets)
- `privacy/index.html`: 187.6 KB (19,694 B HTML + shared assets)
- `index.html`: 194.4 KB (26,662 B HTML + shared assets)

Shared assets total 170,334 B (`styles.css` 46,895 B, `main.js` 35,712 B, `fraunces-600.woff2` 35,164 B, `inter-latin.woff2` 48,368 B, `logo.svg` 4,195 B) plus `favicon-32x32.png` (2,057 B).

## Contrast minimums verified

- Light mode lowest text pair: `#55635A` (`--text-muted`) on `#ECE7DC` (`--bg-inset`) = `5.13:1`
- Dark mode lowest text pair: `#FFFFFF` (`--on-accent`) on `#22784F` (`--accent-hover`) = `5.43:1`
- Changed-word highlight (`#14281D` on `#F6DF8B`): `11.73:1` in both light and dark modes
