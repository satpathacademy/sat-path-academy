# Deployment
**Method:** GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`). All links are relative, so the site works at `https://user.github.io/repo/` and at a domain root.
1. Repo → upload all files (show hidden files first) → commit to `main`.
2. Settings → Pages → Build and deployment → Source = **GitHub Actions**.
3. Watch the Actions tab; the live URL is shown on the finished run.
4. Custom domain: create `CNAME` (domain only), configure DNS (A records to GitHub Pages IPs or a CNAME record for `www`), set the domain in Settings → Pages, enable HTTPS.
5. Before launch: confirm `robots.txt`/`sitemap.xml`/canonicals show the real domain after deploy.
6. Superprofile: paste live product URLs in `assets/js/config.js`. WhatsApp: change `whatsapp` (digits, with country code).
7. Newsletter, booking link and social URLs are empty until supplied; no such feature is shown as working.
Fallback without Actions: Source = “Deploy from a branch”, then replace `https://YOUR-DOMAIN.com` manually in HTML/XML/TXT files.
