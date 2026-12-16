# Values still to fill in

Run `node scripts/launch.mjs check` to list every line that still has a placeholder. Domain and email can be replaced in one command:

    node scripts/launch.mjs set domain=https://yourdomain.com email=support@yourdomain.com

Everything else needs a decision from you. Do not guess these.

| Value | Placeholder text | Where it appears | Who decides |
|---|---|---|---|
| Domain | `smelt.example` | canonical and OG tags on every page, `robots.txt`, `sitemap.xml` | you (script) |
| Support email | `support@[domain-pending]` | footer of every page, support, privacy, terms, refund | you (script) |
| Chrome Web Store URL | "coming soon" notice and install buttons | all pages, `assets/js/main.js` | after store approval |
| Free daily match checks | `(count pending)` | home table, pricing | you; must equal the Worker limit |
| Free sign-up credits | `(count pending)` | home table, pricing | you; must equal what the server grants |
| Credit pack size, USD price, INR price | `pending confirmation` | pricing, terms | you; must equal the Dodo product |
| Credits per feature | `Credit cost pending` | pricing | you; must equal the server |
| Credit expiry | `Expiry rules pending` | pricing, terms | you |
| Seller legal name, country, governing law | `[Seller legal name pending]` | footer, privacy, terms | you, with legal advice |
| Refund window, review SLA, partial-use rule | `[Days window pending ...]` | pricing, refund | you |
| Account deletion timeframe | `[timeframe pending ...]` | privacy, support | you; must match what you can actually do |
| Last-updated dates | `Pending launch date` | privacy, terms, refund | set on the day you publish |
| Walkthrough video and captions | "16:9 launch walkthrough slot" | home | after you record it; hide the section until then |
| Tested job boards | "Published at launch" / `(list pending confirmation)` | home FAQ (#4), support | after testing the extension |

## Statements to verify against the extension and server code before launch
1. Resume lines and job text are not stored or logged (check Worker logs and error handlers).
2. Failed runs restore credits automatically (test it).
3. Which browser storage keys the in-extension reset clears, and exactly what account deletion removes.
4. That every feature the site names (bullet edits, interview stories, follow-up drafts) is shipped in version 1. Remove any that are not.
5. Daily limits, pack size and prices on the site equal the server and Dodo settings.
6. The privacy policy lists every provider you actually use.
