# Smelt website

Static marketing and legal site for the Smelt Chrome extension. Plain HTML, CSS and a little JavaScript. No build step, no trackers, no cookies.

## Layout

    site/                 the only folder that gets deployed (Cloudflare Pages output directory)
      index.html          home
      pricing/ support/ privacy/ terms/ refund/
      404.html  robots.txt  sitemap.xml  _headers
      assets/             css, js, fonts, icons, img
    docs/
      DEPLOY.md           deploy and domain steps
      PLACEHOLDERS.md     every value still to fill in
      REVIEW-NOTES.md     what changed in the cleanup pass
      TEST-REPORT.md      static, contrast, responsive, and keyboard test results
      kit/                the original prompt and checklist
    scripts/launch.mjs    placeholder check and domain/email replacement
    PRODUCT.md            product context for the design agent
    .impeccable/surfaces  agent notes (review screenshots are git-ignored)

## Preview

    python -m http.server 8080 --directory site

## Before launch

    node scripts/launch.mjs check
    node scripts/launch.mjs set domain=https://yourdomain.com email=support@yourdomain.com

Then read `docs/PLACEHOLDERS.md`.
