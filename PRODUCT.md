# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS, and minimal vanilla JavaScript (`site/`) deployable on Cloudflare Pages, with bundled local fonts (`Fraunces 600` and `Inter 400`, `600`), zero frameworks, zero build step, zero tracking scripts, zero cookies, and zero third-party embeds.

## Users

Job seekers reading job postings in Chrome who want an honest match estimate against their existing resume, truthful line-by-line bullet tailoring, and structured interview story preparation without inflated claims.

## Product Purpose

Marketing, pricing, support, and legal website for **Smelt**, a Chrome extension that checks how well a resume matches a job post, tailors resume bullets truthfully, and prepares interview stories. Built to earn user trust and satisfy Chrome Web Store listing, Google OAuth verification, and Dodo Payments review requirements.

## Positioning

Honest by design: Smelt works strictly from the user's own resume, never invents experience, keeps unreviewed bullets in the user's original wording, explains the exact browser-to-API data flow in plain language, and refuses claims about "beating ATS" or guaranteeing interviews.

## Operating Context

- **In the browser:** Resume text, saved jobs, statuses, and settings live locally in the Chrome extension.
- **Transient checks (signed-out & signed-in):** Resume lines and job post text are sent to Smelt's server on Cloudflare and processed by Groq without storage or logging (user confirmation pending against extension codebase).
- **Account & billing:** Google sign-in via Supabase stores account ID, email, credit balance, and purchase records; credit packs are handled by Dodo Payments (user confirmation pending against extension codebase).
- **Marketing site:** Purely static; no login, no dashboard, and no web version of the extension.

## Capabilities and Constraints

- Confirmed pages: `/` (Home), `/pricing`, `/privacy`, `/terms`, `/refund`, `/support`, and `/404.html`, plus `_headers`, `robots.txt`, `sitemap.xml`, and `site/README.md`.
- Performance target: Lighthouse >= 95 across Performance, Accessibility, Best Practices, and SEO; total page weight under 300 KB excluding launch video.
- **Open placeholders / unconfirmed values (must NOT be invented):**
  - Domain, support email, Chrome Web Store URL (use `"Coming soon"` button state until supplied)
  - Credit pack size, USD price, INR price, credit costs per feature, and credit expiry rules
  - Daily anonymous match checks count and free sign-up credit count
  - Business/seller legal name, country, and governing law
  - Refund eligibility window and processing SLA
  - Launch demo video file/link (use accessible poster placeholder until supplied)
  - Unverified code-level privacy/provider/deletion/site-support statements flagged in Stage 0

## Brand Commitments

- **Wordmark & Tagline:** **smelt.** (lowercase `smelt` with accent period `.` in Fraunces 600; **Smelt** in prose) · `"Small edits. Better fit."`
- **Pinned Design System (from `docs/kit/SMELT-WEBSITE-PROMPT.md`):**
  - Light theme default (`#F4F1EA` ground, `#FFFFFF` surface, `#DDD8CC` divider, `#14281D` text, `#55635A` muted text, `#1F6F4A` forest accent, `#175A3B` accent link on `#DCEBE2` tint, `#F6DF8B` changed-word highlight, score colors `#B03226`/`#FBE6E3`, `#85590A`/`#FBF0D4`/`#D39A2C`, `#176B3C`, copper `#C9803A` for small details only)
  - Dark theme via `prefers-color-scheme: dark` (`#101914` ground, `#18241D` surface, `#28372E` divider, `#EEF2EC` text, `#A4B5AA` muted)
  - Typography: `Fraunces 600` (wordmark and large headings only) and `Inter 400` / `600` (all body/UI), type scale `13, 16, 18, 24, 40, 56` px, bundled locally
  - Visual style: calm, editorial, paper; generous whitespace; flat surfaces with thin dividers; 12 px card radius; pill buttons; CSS variables in `styles.css`; respect `prefers-reduced-motion`
- **Strict Prohibitions:** No gradients, sparkles, emoji, stock photos of people, `"AI-powered"` labels, fake logos, fake testimonials, user counts, ratings, countdown timers, fake scarcity, competitor names, promises of interviews/jobs/"beating ATS", or claims that resumes "never leave your browser".

## Evidence on Hand

- [docs/kit/SMELT-WEBSITE-PROMPT.md](docs/kit/SMELT-WEBSITE-PROMPT.md)
- [docs/kit/SMELT-WEBSITE-CHECKLIST.md](docs/kit/SMELT-WEBSITE-CHECKLIST.md)
- Finalized Smelt brand icons: `site/assets/icons/logo.svg`, `16.png`, `48.png`, `128.png`
- Missing from workspace: extension source code, launch demo video, verified commercial/legal values.

## Product Principles

1. **Truthfulness over hype:** Demonstrate exact mechanics using clearly labeled synthetic examples and never fabricate pricing, metrics, or legal commitments.
2. **User review is central:** Show clearly how edits preserve original wording until the candidate approves them.
3. **Calm editorial clarity:** Let generous paper whitespace, restrained color, and crisp hierarchy carry trust instead of visual noise.
4. **Plain-spoken privacy:** State where data lives locally and what crosses the wire without jargon or overclaiming.

## Accessibility & Inclusion

- WCAG AA contrast (>= 4.5:1 normal text, >= 3:1 large text) across light and dark modes.
- Full keyboard navigation, skip link, visible focus rings, semantic landmarks/tables/disclosures, `alt` text, and `prefers-reduced-motion` support.
- Tested across `320`, `375`, `768`, and `1280` px viewports.
