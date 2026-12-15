# Deploying the Smelt website

Static HTML, CSS, and minimal vanilla JS website for the **Smelt** Chrome extension. No framework, no build step, no tracking scripts, no cookies, and local fonts (`Fraunces 600` and `Inter 400 / 600`).

---

## Structure

See the root `README.md`. Only the `site/` folder is deployed.

---

## Local Preview

- **VS Code Live Server:** Open `site/` (or `site/index.html` from the workspace root) and click links normally — directory routes (`pricing/`, `support/`, `privacy/`, `terms/`, `refund/`) resolve to `index.html` cleanly without `.html` extensions.
- **Python static server (matches root deployment):**
  ```bash
  python -m http.server 8080 --directory site
  ```
  Then visit `http://127.0.0.1:8080/`.

Note: `404.html` uses `/assets/...` root-relative links so Cloudflare Pages serves its styles correctly from any mistyped subpath.

---

## Deploying to Cloudflare Pages

1. Push the repository (or upload `site/` directly via **Workers & Pages -> Create -> Pages -> Direct Upload / Connect to Git**).
2. Configure build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `site`
3. Deploy and confirm `_headers` is active (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`). Do not add inline `<script>` blocks or `style="..."` attributes unless `_headers` is updated intentionally.

### Custom Domain, HTTPS, and `www` Redirect

1. In your Cloudflare Pages project -> **Custom domains -> Set up a custom domain**, add your apex domain (e.g., `yourdomain.com`). Cloudflare automatically provisions Universal SSL/HTTPS.
2. Add `www.yourdomain.com` in your DNS / Custom domains or set a Cloudflare **Bulk Redirect / Page Rule** (`www.yourdomain.com/* -> https://yourdomain.com/$1`, status `301`) so canonical URLs stay on one hostname.
3. Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

---

## Required Pre-Launch Edits (Placeholders & Confirmations)

Search `site/` for `TODO` or `[` before going live and replace every placeholder once confirmed:

| Item | Current placeholder | Where used |
|---|---|---|
| Production domain | `https://smelt.example` | `<link rel="canonical">`, `og:url`, `og:image`, `robots.txt`, `sitemap.xml` |
| Support & contact email | `support@[domain-pending]` | Footer on all pages, `/support/`, `/privacy/`, `/terms/`, `/refund/` |
| Chrome Web Store URL | Coming soon notice (`[data-install-trigger]`) | `"Add to Chrome"` buttons across all pages (`index.html`, `main.js`) |
| Daily free check count | `(count pending)` | `/` table, `/pricing/` |
| Free Google sign-up credits | `(count pending)` | `/` table, `/pricing/` |
| Credit pack size, USD price, INR price, expiry | `[pending confirmation]` | `/pricing/`, `/terms/` |
| Legal seller name, country, governing law | `[Seller legal name / Country pending]` | Footer, `/privacy/`, `/terms/` |
| Refund window, SLA, partial-use terms | `[Days / SLA pending confirmation]` | `/pricing/`, `/refund/` |
| Account deletion timeline (`timeframe`) | `[timeframe pending confirmation]` | `/privacy/`, `/support/` |
| Launch walkthrough video + `.vtt` captions | `16:9 launch walkthrough slot` | `/` (`#walkthrough`) |

### Statements Pending Confirmation Against Extension Codebase

The extension code was not included in this workspace. Verify these technical details directly in the extension & API code before Chrome Web Store, Google OAuth, and Dodo Payments reviews:
1. Transient non-storage/non-logging of resume lines and job post text in Cloudflare API and Groq requests.
2. Automatic credit restoration on failed or interrupted runs.
3. Complete list of Chrome storage keys cleared by the in-panel reset action and exact deletion steps/SLA for Supabase account removal.
4. Tested job board compatibility list for `/support/`.
