# Changelog
- Replaced Tailwind CDN with locally compiled `assets/css/styles.css`.
- Converted root-absolute paths to relative paths (GitHub Pages subpath safe).
- Central `assets/js/config.js`; WhatsApp number read from config; mobile-menu handler with Escape support.
- Added 404.html, .nojekyll, .gitignore, favicon, GitHub Actions deploy workflow that sets the real site URL.
- Removed .htaccess and .env.example (not applicable to GitHub Pages / no backend secrets).
- Added focus-visible and reduced-motion styles.
