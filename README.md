# Warrior’s Lens — SSG Julio C. Hernandez

Portfolio site for **SSG Julio C. Hernandez** (U.S. Army Combat Camera & Public Affairs Specialist, currently assigned to the **5th Armored Brigade at Fort Bliss, Texas**).

Built with React, Tailwind CSS, and Sveltia CMS (Git-backed, zero database/server), deployed to GitHub Pages via `.github/workflows/deploy.yml`.

- **Live site:** https://jch00047-hue.github.io/warriorslens/
- **CMS Editor:** https://jch00047-hue.github.io/warriorslens/admin/

---

## Managing & Updating Content (No Code Required)

Open `/admin/` on the live site and sign in with a GitHub Personal Access Token (`repo` scope or fine-grained `Contents: Read and write`).

### Common Tasks
- **Update homestation / unit / telemetry / contact:** Open **1 · Identity & homestation** (`public/content/site.json`). Updating `location`, `unitName`, `city`, `state`, `telemetryStation`, `telemetryLine`, or `heroBannerLeft` updates the header telemetry bar, hero, contact block, footer, and build-time SEO / JSON-LD automatically. Also toggle `current: true` on your active duty station under **10 · Field map** and add your assignment under **9 · Service history**.
- **Add or take down content without deleting it:** Nearly every collection (`hero`, `work`, `stories`, `capabilities`, `volunteer`, `experience`, `map`, `coursework`, `insights`, `press`) has a `hidden` toggle (`published` for blog posts in **13 · Field notes**). Unchecking/toggling takes items down cleanly on the next build while keeping them archived in JSON.
- **Show, hide, or reorder sections:** Open **2 · Sections & navigation** (`public/content/sections.json`) to toggle entire sections on/off, reorder them, or rename nav labels — section numbers (`01`–`11`) recalculate automatically.
- **Upload imagery:** Uploaded images are stored in `public/uploads/` and normalized automatically by `media()` across local dev and `/warriorslens/`.

---

## Repository Structure

```text
.github/workflows/deploy.yml   # CI/CD: validates content + assets, builds ./build, deploys to Pages
public/
  admin/                       # Sveltia CMS (index.html + config.yml)
  assets/                      # Self-hosted portfolio imagery (pershing/, wix-archive/, chargers-2021/, wl-logo.svg)
  content/                     # Single source of truth: 15 modular JSON files
  files/                       # Downloadable coursework documents (.docx / .pptx)
  uploads/                     # CMS image uploads
  index.html                   # HTML shell with auto-synced SEO/JSON-LD block
scripts/
  sync-content.mjs             # Validates content/*.json & local asset paths, builds src/data/generated.json, syncs SEO & RSS/JSON feeds
src/
  components/
    common/                    # Shared CollapsibleSection, LightboxModal, ResponsivePicture
    ...                        # Modular section components wired to ContentProvider
  data/
    content.js                 # Media & paragraph helpers
    ContentProvider.jsx        # Context provider + section registry & visibility filtering
    generated.json             # Auto-generated build-time fallback from public/content/*.json
```

---

## Local Development & Verification

```bash
npm install
npm start          # Runs sync-content.mjs then starts http://localhost:3000
```

Production build:

```bash
npm run build      # Runs sync-content.mjs (validates assets + JSON) then outputs ./build
```

> **GitHub Pages setting:** Make sure **Settings → Pages → Source** is set to **GitHub Actions** so every push or CMS save to `main` builds `./build` cleanly instead of serving static root files.
