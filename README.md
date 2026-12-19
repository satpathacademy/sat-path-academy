# SAT Path Academy website
Static HTML/CSS/JS site (no framework, no server). Styling is compiled Tailwind (`assets/css/styles.css`); no CDN dependency except Google Fonts.

## Deploy on GitHub Pages
1. Create a GitHub repo (e.g. `sat-path-academy`). 2. Upload **all** extracted files, including the hidden `.github` folder, `.nojekyll`, `.gitignore` (drag-and-drop in the web UI works; or use git). 3. Repo **Settings → Pages → Source: GitHub Actions**. 4. Push to `main`; the *Deploy* workflow runs and the live URL appears in Settings → Pages and the Actions run. 
The workflow replaces `https://YOUR-DOMAIN.com` (canonicals, sitemap, robots) with your real URL: `https://<user>.github.io/<repo>` or, if a `CNAME` file exists, your custom domain.

## Custom domain
Add a `CNAME` file at the root containing only your domain (e.g. `www.example.com`), set Settings → Pages → Custom domain, point DNS to GitHub Pages, tick Enforce HTTPS, and push. See DEPLOYMENT.md.

## Business configuration: `assets/js/config.js`
WhatsApp number, email, booking/newsletter URLs, social links and Superprofile product URLs. Empty Superprofile URL = “Buy Now” opens a prefilled WhatsApp enquiry (no fake checkout). Forms open WhatsApp with the entered details; nothing is stored or sent by the site.

## Updating
Edit HTML directly. If you add new Tailwind classes: `npm install && npm run build:css`, then commit `assets/css/styles.css`.
