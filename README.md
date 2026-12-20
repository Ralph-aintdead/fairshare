# FairShare AI — Promotional Website

Zero-build-step static site matched to **Marcoslop's** developer signature (`Space Grotesk` + `Inter` + `JetBrains Mono`, sticky glass pill navbar, ambient grid + glowing orbs, Maya QR Ph support modal for `@ralphh20`, and AMOLED/Light + 6-color live accent switcher).

## Structure
- `index.html` — Landing page with interactive 4-screen phone carousel (`Home`, `Stats`, `AI Chat`, `Settings`), feature showcase, 3-step How It Works, 2-step BYOK Gemini guide, and Maya QR support modal.
- `styles.css` — True `#000000` AMOLED + Light mode tokens and FairShare's exact 6 accent themes (`Cyan`, `Emerald`, `Orange`, `Violet`, `Blue`, `Rose`).
- `app.js` — Theme/accent persistence (`localStorage`), interactive phone tab switcher + auto-carousel, and Maya modal with one-click handle copy.
- `assets/maya-qr.jpg` — Maya QR Ph image copied from `D:\marcoslop-web`.
- `assets/screenshots/` — Ready for your real app screenshots (`home.png`, `analytics.png`, `ai.png`, `settings.png`).

## Deploying to GitHub Pages
1. Push `D:\fairshare-web` to a GitHub repository (e.g., `ralphh20/fairshare-web`).
2. In GitHub: **Settings → Pages → Build and deployment → Deploy from branch (`main` / `/root`)**.
3. Update the `Download APK` release link in `index.html` once you publish your first APK release.
