# theicayurveda.com

Plain HTML site, hosted on Cloudflare Pages (no build step; output directory `/`).

- `index.html`, `about.html`, `intensives.html`, `contact.html`: the pages
- `privacy-policy.html`, `terms.html`, `refund-policy.html`: legal pages (drafts, pending legal review)
- `signup.js`: mailing-list signup form (Kit)
- `styles.css`: all styling
- Cloudflare serves `/about` from `about.html` automatically.

To change the site, ask Claude to edit these files and push to `main`; Cloudflare publishes within a couple of minutes.
