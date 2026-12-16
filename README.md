# Warrior’s Lens — SSG Julio C. Hernandez

Layered portfolio site for **SSG Julio C. Hernandez** (U.S. Army Combat Camera & Public Affairs Specialist, currently assigned to the **5th Armored Brigade at Fort Bliss, Texas**).

Built with React, React Router, Tailwind CSS, and Sveltia CMS (Git-backed, zero database/server), deployed to GitHub Pages via `.github/workflows/deploy.yml`.

- **Live site:** https://jch00047-hue.github.io/warriorslens/
- **CMS Editor:** https://jch00047-hue.github.io/warriorslens/admin/

---

## Site Layers

- `/` — **Home**: Rotating Ken Burns Hero, Ticker, About & MOS Lineage, Featured Work Showcase, Off-Duty Spotlight (LA Chargers 2021 & Pershing Hill), Layer Directory, and Contact Brief.
- `/work` — **Operational Archive & Capabilities**: 66-frame filterable DVIDS archive + 4 capability cards.
- `/stories` & `/stories/:slug` — **Stories & Off-Duty**: 7 editorial Field Stories plus Off-Duty & Community galleries (**LA Chargers 2021**, **Creating Smiles — Pershing Hill Elementary**).
- `/service` — **Service & Field Map**: Interactive theater map (`MENA`, `N. AMERICA`, `WORLD`) and chronological deployment record.
- `/press` — **Press & Circulation**: 55 verified uses with coverage charts, category filters, and search.
- `/imc` — **WVU IMC & Coursework**: 3 strategy campaigns and 11 downloadable BS+MS deliverables.
- `/notes` & `/notes/:slug` — **Field Notes (Blog)**: Long-form essays, RSS feed, and email subscription.
- `/p/:slug` — **Custom Pages**: Standalone pages created directly in `/admin/`.

---

## Managing & Updating Content in `/admin/`

Open `/admin/` on the live site and sign in using a GitHub Personal Access Token (`Sign In Using Access Token`).

- **Add / hide Stories or Off-Duty projects:** Use **1 · Stories & Off-Duty** (`public/content/stories/*.json`) — click **+ New Story / Project**, or toggle `Visible on site` / `Show spotlight card on Home page`.
- **Publish / unpublish Blog Posts:** Use **2 · Blog Posts (Field Notes)** (`public/content/posts/*.json`) — click **+ New Blog Post** or toggle `Published`.
- **Add new Custom Sections or Standalone Pages:** Use **3 · Custom Sections & Pages** (`public/content/custom-sections/*.json`) — pick any page placement or `Standalone Page (/p/<slug>)`.
- **Update Homestation / Unit / Contact:** Use **4 · Identity & Homestation** (`public/content/site.json`). Updating `location`, `unitName`, `city`, `state`, `telemetryStation`, or `telemetryLine` updates the header, hero, contact, footer, and SEO/JSON-LD automatically.
- **Reorder or toggle top nav pages & Home blocks:** Use **5 · Layout & Navigation** (`public/content/pages.json`).

---

## Local Development

```bash
npm install
npm start          # Runs sync-content.mjs then starts http://localhost:3000
npm run build      # Validates JSON + assets, builds ./build
```
