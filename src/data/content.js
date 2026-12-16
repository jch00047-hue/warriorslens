// Unified content loader and path normalization helpers.
//
// Single source of truth: `public/content/*.json` and folder collections under
// `public/content/{stories,posts,custom-sections}/*.json`.
// `scripts/sync-content.mjs` validates assets and builds `src/data/generated.json`
// plus runtime bundle files before `start` and `build`.

import generated from "./generated.json";

export const PUBLIC_ROOT = (process.env.PUBLIC_URL || "").replace(/\/+$/, "");

/**
 * Resolve any content media or document path cleanly across dev (`localhost:3000`)
 * and production (`/warriorslens/`).
 */
export const media = (src) => {
  if (!src) return "";
  const value = String(src).trim();
  if (/^(https?:|data:|blob:)/i.test(value)) return value;
  let relative = value.replace(/^\/?warriorslens\/?/i, "").replace(/^\/+/, "");
  if (relative.startsWith("pershing/")) relative = `assets/${relative}`;
  if (relative.startsWith("chargers-2021/")) relative = `assets/${relative}`;
  return `${PUBLIC_ROOT}/${relative}`;
};

/** Build responsive WebP srcset for consolidated local Pershing & Archive images. */
export const webpSrcSet = (src) => {
  if (!src || /^(https?:|data:|blob:)/i.test(src)) return null;
  const resolved = media(src);
  if (!/\/assets\/(pershing|wix-archive)\//.test(resolved)) return null;
  if (!/\.(jpe?g|png)$/i.test(resolved)) return null;
  const base = resolved.replace(/\.(jpe?g|png)$/i, "");
  return `${base}-320.webp 320w, ${base}-640.webp 640w, ${base}-1024.webp 1024w, ${base}-1600.webp 1600w`;
};

/** Split a post/custom body into paragraphs on blank lines. */
export const paragraphsOf = (post) => {
  if (!post) return [];
  if (Array.isArray(post.paragraphs) && post.paragraphs.length) {
    return post.paragraphs.filter(Boolean);
  }
  return String(post.body || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
};

export const CONTENT_ENDPOINTS = {
  site: "site.json",
  pages: "pages.json",
  hero: "hero.json",
  marquee: "marquee.json",
  about: "about.json",
  work: "work.json",
  capabilities: "capabilities.json",
  experience: "experience.json",
  map: "map.json",
  coursework: "coursework.json",
  insights: "insights.json",
  press: "press.json",
  stories: "stories-bundle.json",
  journal: "posts-bundle.json",
  customSections: "custom-sections-bundle.json"
};

export const DEFAULT_CONTENT = generated;
