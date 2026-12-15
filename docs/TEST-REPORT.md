# Pre-launch test report

Static and headless Chrome verification run against `site/` before launch.

## Summary

| Check | Result | Scope / notes |
|---|---|---|
| Internal links & fragments | Pass (0 broken) | All `href` / `src` paths and `#id` anchors across all 7 HTML files |
| Page weight (< 300 KB target) | Pass (164.8–188.7 KB) | HTML + CSS + JS + `fraunces-600.woff2` + `inter-latin.woff2` + `logo.svg` + `favicon-32x32.png` |
| WCAG AA text contrast | Pass (min 5.13:1) | All 32 light & dark CSS token pairs >= 4.5:1 |
| Full-viewport sticky sections | Pass (0 failures) | All `main > section` elements across all 7 routes at `320`, `375`, `768`, `1280` px (`width === 100%`, `height >= 100svh`, opaque bg, `position: sticky`) |
| Scroll progress, 3D pill & pacing | Pass | Top `2px` forest-green `scaleX` progress bar, bottom-anchored (`28px`) 3D floating pill navbar with rounded logo badge + 4 links + `Add to Chrome`, consistent 3D button styling across all buttons, hover sliding link underlines, unified closing CTA + footer screen, damped wheel pacing (`0.55x`), eased anchor scroll |
| Responsive layout & themes | Pass (0 overflows) | All 7 routes at `320`, `375`, `768`, `1280` px in `light` and `dark` (`prefers-color-scheme`) |
| Fonts, assets & console | Pass (0 errors) | Local `Fraunces` & `Inter` loaded, all images `naturalWidth > 0`, `og-image.png` is `1200x630`, 0 JS runtime exceptions |
| Interactive JS & keyboard nav | Pass | Hero workbench (`Ops Analyst` 68% / `Support Lead` 84% / `Supply Planner` 46% role switch, `0% -> 68%` entrance ring sweep, highlight sweep, `Edited`/`Original` toggle, `Approve line` state, `prefers-reduced-motion` path), install triggers, mobile menu & pill drawer focus + `Escape`, FAQ `<details>` sticky resize sync, backward `#hash` & `focusin` reveal |
| HTML / ARIA / metadata | Pass | 0 duplicate IDs, 0 missing `aria-labelledby`/`aria-controls` targets, valid JSON-LD, canonical == `og:url` |
| Placeholders (`launch.mjs check`) | Pending (90 lines) | Expected pre-launch placeholders listed in `docs/PLACEHOLDERS.md` |
| Walkthrough video | Not added | Placeholder slot remains in `site/index.html` (`#walkthrough`) |
| Lighthouse audit | Not run | Lighthouse CLI is not installed in this offline environment; run before launch |

## Page weights (excluding `og-image.png` and video)

- `404.html`: 164.8 KB (4,995 B HTML + shared assets)
- `refund/index.html`: 173.8 KB (14,170 B HTML + shared assets)
- `pricing/index.html`: 174.3 KB (14,715 B HTML + shared assets)
- `support/index.html`: 175.5 KB (16,012 B HTML + shared assets)
- `terms/index.html`: 176.3 KB (16,786 B HTML + shared assets)
- `privacy/index.html`: 179.2 KB (19,763 B HTML + shared assets)
- `index.html`: 188.7 KB (29,519 B HTML + shared assets)

Shared assets total 161,694 B (`styles.css` 44,123 B, `main.js` 29,844 B, `fraunces-600.woff2` 35,164 B, `inter-latin.woff2` 48,368 B, `logo.svg` 4,195 B) plus `favicon-32x32.png` (2,057 B).

## Contrast minimums verified

- Light mode lowest text pair: `#55635A` (`--text-muted`) on `#ECE7DC` (`--bg-inset`) = `5.13:1`
- Dark mode lowest text pair: `#FFFFFF` (`--on-accent`) on `#22784F` (`--accent-hover`) = `5.43:1`
- Changed-word highlight (`#14281D` on `#F6DF8B`): `11.73:1` in both light and dark modes
