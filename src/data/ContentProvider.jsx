import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CONTENT_ENDPOINTS, DEFAULT_CONTENT, PUBLIC_ROOT } from "./content";

const ContentContext = createContext(null);

const mergeSection = (fallback, loaded) => {
  if (!loaded || typeof loaded !== "object") return fallback;
  return Array.isArray(loaded) ? loaded : { ...fallback, ...loaded };
};

export const ContentProvider = ({ children }) => {
  const [raw, setRaw] = useState(DEFAULT_CONTENT);

  useEffect(() => {
    let cancelled = false;
    const entries = Object.entries(CONTENT_ENDPOINTS);
    const cacheBust = Date.now();
    const loadAll = async () => {
      const results = await Promise.all(
        entries.map(async ([, file]) => {
          try {
            const res = await fetch(`${PUBLIC_ROOT}/content/${file}?v=${cacheBust}`, {
              cache: "no-store"
            });
            if (!res.ok) return null;
            return await res.json();
          } catch {
            return null;
          }
        })
      );
      if (cancelled) return;
      setRaw((prev) => {
        const next = { ...prev };
        entries.forEach(([key], idx) => {
          if (results[idx]) {
            next[key] = mergeSection(prev[key], results[idx]);
          }
        });
        return next;
      });
    };
    loadAll();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => {
    const baseNav = (raw.pages?.navItems || []).filter((n) => !n.hidden);
    const standaloneCustom = (raw.customSections?.items || []).filter(
      (c) => c.published && c.placement === "page"
    );

    const nav = [
      ...baseNav.filter((n) => n.showInNav !== false),
      ...standaloneCustom.map((c) => ({
        id: `custom-${c.slug}`,
        path: `/p/${c.slug}`,
        label: c.title,
        showInNav: true
      }))
    ].map((item, idx) => ({
      ...item,
      number: String(idx + 1).padStart(2, "0")
    }));

    const visibleWorkProjects = (raw.work?.projects || []).filter((p) => !p.hidden);
    const visibleStories = (raw.stories?.items || [])
      .filter((s) => s.published !== false && !s.hidden)
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

    const fieldStories = visibleStories.filter((s) => s.group !== "off-duty");
    const offDutyStories = visibleStories.filter((s) => s.group === "off-duty");
    const spotlightOffDuty = visibleStories.filter((s) => s.featuredOnHome);

    const visibleCapabilities = (raw.capabilities?.items || []).filter((c) => !c.hidden);
    const visibleExperience = (raw.experience?.entries || []).filter((e) => !e.hidden);
    const visibleMapWaypoints = (raw.map?.waypoints || []).filter((w) => !w.hidden);
    const visibleCourseworkItems = (raw.coursework?.items || []).filter((c) => !c.hidden);
    const visibleCampaigns = (raw.insights?.campaigns || []).filter((c) => !c.hidden);
    const publishedPosts = (raw.journal?.posts || [])
      .filter((p) => p && p.title && p.published !== false)
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    const visiblePressItems = (raw.press?.items || []).filter((p) => !p.hidden);
    const publishedCustom = (raw.customSections?.items || [])
      .filter((c) => c.published)
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

    return {
      ...raw,
      nav,
      homeBlocks: raw.pages?.homeBlocks || {},
      work: { ...raw.work, projects: visibleWorkProjects },
      stories: {
        ...raw.stories,
        ...(raw.pages?.storiesPage || {}),
        items: visibleStories,
        fieldStories,
        offDutyStories,
        spotlightOffDuty
      },
      capabilities: { ...raw.capabilities, items: visibleCapabilities },
      experience: { ...raw.experience, entries: visibleExperience },
      map: { ...raw.map, waypoints: visibleMapWaypoints },
      coursework: { ...raw.coursework, items: visibleCourseworkItems },
      insights: { ...raw.insights, campaigns: visibleCampaigns },
      journal: { ...raw.journal, posts: publishedPosts },
      press: { ...raw.press, items: visiblePressItems },
      customSections: { items: publishedCustom }
    };
  }, [raw]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export const useContent = () => useContext(ContentContext) || DEFAULT_CONTENT;
