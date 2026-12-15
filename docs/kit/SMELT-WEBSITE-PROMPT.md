# Prompt: build the Smelt website (give this to your coding agent)

Paste everything below the line into the agent. Fill in the FILL IN items first.

---

You are building the marketing and legal website for **Smelt**, a Chrome extension that checks how well a resume matches a job post, tailors resume bullets truthfully, and prepares interview stories. Read AGENTS.md, PRODUCT.md and DESIGN.md first if they exist.

Work in stages. **Stage 0: plan only.** Show a sitemap, a text wireframe for each page at 375 px and 1280 px, the file structure, and a list of questions. Wait for my approval before writing code.

## FILL IN (ask me for anything still missing)
- Domain: ______
- Support email: ______
- Chrome Web Store URL: ______ (use a "coming soon" button until it exists)
- Credit pack: size ______, price in USD ______, price in INR ______
- Free allowance: ______ anonymous match checks a day; ______ free credits on sign-up
- Business or seller name and country for the legal pages: ______
- Launch demo video file or link: ______ (use a placeholder until it exists)
- Logo files: use the finalized Smelt logo from the extension (icons/ folder)

## Goals
1. Look credible enough that someone will install the extension and pay.
2. Satisfy the review needs of the Chrome Web Store, Google OAuth verification and Dodo Payments (a clear business description, pricing, refund, terms and privacy pages, and a contact address).
3. Be fast, accessible and static. No login, no dashboard, no web version of the tool.

## Tech rules
- Plain HTML and CSS with a small amount of vanilla JavaScript. No framework, no build step unless I approve one, no tracking scripts, no cookies, no third-party embeds.
- Deployable as static files on Cloudflare Pages. Include a `_headers` file with security headers (Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, frame protection), `robots.txt`, `sitemap.xml` and a 404 page.
- Fonts bundled locally (Fraunces 600 for the wordmark and large headings only; Inter 400 and 600 for everything else). No remote fonts.
- Pinned dependencies only if any are needed, at least two weeks old.
- No secrets, keys or private URLs anywhere in the files.

## Design system (must match the extension)
Light theme default, dark theme via `prefers-color-scheme`.
- Background #F4F1EA, surface #FFFFFF, divider #DDD8CC
- Text #14281D, muted text #55635A
- Accent (forest) #1F6F4A; accent link #175A3B on tint #DCEBE2
- Highlight for "changed words" #F6DF8B
- Score colours: red #B03226 on #FBE6E3, amber #85590A on #FBF0D4 (ring #D39A2C), green #176B3C
- Copper accent for small details only: #C9803A
- Dark mode: ground #101914, surface #18241D, divider #28372E, text #EEF2EC, muted #A4B5AA. All text at least 4.5:1 contrast.
- Style: calm, editorial, "paper". Generous whitespace, flat surfaces with thin dividers, one accent colour, 12 px card radius, pill buttons. Type sizes 13, 16, 18, 24, 40, 56.
- Banned: gradients, sparkles, emoji, stock photos of people, "AI-powered" labels, fake logos or fake testimonials, countdown timers and fake scarcity.
- Define everything as CSS variables in one `styles.css`. Respect `prefers-reduced-motion`.

## Pages
1. **Home (`/`)**
   - Header: logo, wordmark, links (How it works, Pricing, Privacy), "Add to Chrome" button.
   - Hero: promise in one sentence, with the tagline "Small edits. Better fit." as a supporting line; primary button "Add to Chrome, it's free to check"; a static product mockup built in HTML and CSS using the real panel design (score ring, gaps, a before and after bullet).
   - How it works in three steps: Check your match (free), Tailor honestly, Get interview-ready.
   - "Honest by design" section: no invented experience, you review every line, unreviewed bullets use your original wording.
   - A before and after example using a made-up resume (clearly labelled as an example).
   - Free vs paid table.
   - Privacy summary in plain words with a link to the full policy.
   - FAQ (8 to 10 questions, see below).
   - Final call to action and footer (privacy, terms, refund, contact).
2. **Pricing (`/pricing`)**: free match check, credit pack with what one credit buys (tailoring, stories, follow-up drafts), what happens when credits run out, refund link. State the prices in USD and INR from the FILL IN list.
3. **Privacy policy (`/privacy`)**: see "Privacy policy contents".
4. **Terms of use (`/terms`)**
5. **Refund policy (`/refund`)**
6. **Support (`/support`)**: contact email, how to delete your account, how to report a bug, common fixes.
7. **404 page**

## Copy rules
- Plain, specific, calm. No hype.
- Never promise interviews, jobs or "beating ATS". Say "match estimate", "weak match", "likely gaps".
- Say clearly that Smelt works from your own resume and does not invent experience, and that users must check every line before sending it.
- Don't claim that the resume "never leaves your browser". Say it is saved in the browser, and that when you run a check, its text is sent to our server and an AI provider to process and is not stored.
- Don't mention competitors by name.
- Don't use customer quotes, user counts or ratings until they are real.

## FAQ to include
Is it free? How is my resume used? Do you store my resume? Does Smelt invent experience? Do I need an account? What is a credit? What if I run out? Can I get a refund? Which sites does it work on? How do I delete my account? Does it guarantee interviews? (No, and say why.)

## Privacy policy contents (draft; I will have it reviewed)
Describe the real data flow:
- Stored in the browser: resume text, saved jobs, statuses, settings.
- Signed-out and signed-in checks: resume lines and job text are sent to our server and processed by an AI provider, and are not stored or logged.
- Account: Google sign-in provides email and name; stored: account ID, email, credit balance, purchase records.
- Providers: list each (hosting and API on Cloudflare, database and authentication on Supabase, AI processing by Groq, payments by Dodo Payments), what each receives and why.
- No ads, no selling data, no analytics unless I add one (if so, describe it).
- Retention, account deletion (what is removed and how long it takes), how to request data, children (not intended for under 18), changes to the policy, contact email, last updated date.
- Chrome Web Store limited-use statement: data is used only to provide the features described.
Flag every statement you cannot verify from the code and list them for me to confirm.

## Terms and refund contents (draft; I will have them reviewed)
- Terms: what the service is, acceptable use, user responsibility for checking all output, no guarantee of results, credits (no cash value, expiry rules if any), service changes, limits of liability, governing law (FILL IN), contact.
- Refund: define conditions (for example, unused credits within a set number of days; failed runs are refunded automatically), how to ask, and processing time. Use my FILL IN values, and do not invent policy numbers.

## SEO, sharing and metadata
Unique title and description per page, canonical URLs, Open Graph and Twitter card tags with an OG image (1200x630) in the palette, favicon set from the logo, structured data (SoftwareApplication) only with true values, `lang` attribute, semantic headings.

## Accessibility and performance
- WCAG AA, keyboard navigation, skip link, visible focus, labelled controls, alt text, `prefers-reduced-motion`.
- Mobile first, tested at 320, 375, 768 and 1280 px, light and dark.
- Lighthouse 95 or higher for performance, accessibility, best practices and SEO. Page weight under 300 KB excluding the video. Video lazy-loaded, with a poster image and captions.

## Deliverables
1. The static site in `/site`.
2. `site/README.md` with deploy steps for Cloudflare Pages and custom domain setup.
3. A list of every placeholder still to fill in and every claim that needs my confirmation.
4. Screenshots of every page at 375 and 1280 px in light and dark.
5. A short test report (links, Lighthouse, contrast, keyboard).

Stop after Stage 0 and after each page group (home, pricing, legal, support) for my approval.
