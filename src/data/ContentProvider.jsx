import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CONTENT_FILES, DEFAULT_CONTENT, PUBLIC_ROOT } from "./content";

const ContentContext = createContext(null);

const mergeSection = (fallback, loaded) => {
  if (!loaded || typeof loaded !== "object") return fallback;
  return Array.isArray(loaded) ? loaded : { ...fallback, ...loaded };
};

export const ContentProvider = ({ children }) => {
  const [raw, setRaw] = useState(DEFAULT_CONTENT);

  useEffect(() => {
    let cancelled = false;
    const loadAll = async () => {
      const results = await Promise.all(
        CONTENT_FILES.map(async (name) => {
          try {
            const res = await fetch(`${PUBLIC_ROOT}/content/${name}.json`, {
              cache: "no-cache"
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
        CONTENT_FILES.forEach((name, idx) => {
          if (results[idx]) {
            next[name] = mergeSection(prev[name], results[idx]);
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
    const sectionsAll = (raw.sections?.items || []).filter((s) => !s.hidden);
    const nav = sectionsAll
      .filter((s) => s.showInNav !== false)
      .map((s, idx) => ({
        id: s.id,
        label: s.navLabel,
        eyebrow: s.eyebrow,
        number: String(idx + 1).padStart(2, "0")
      }));

    // Lookup map for consistent section numbering & visibility across every component
    const sectionMeta = {};
    sectionsAll.forEach((s) => {
      const navEntry = nav.find((n) => n.id === s.id);
      sectionMeta[s.id] = {
        ...s,
        number: navEntry ? navEntry.number : ""
      };
    });

    const visibleWorkProjects = (raw.work?.projects || []).filter((p) => !p.hidden);
    const visibleStories = (raw.stories?.stories || []).filter((s) => !s.hidden);
    const visibleCapabilities = (raw.capabilities?.items || []).filter((c) => !c.hidden);
    const visibleExperience = (raw.experience?.entries || []).filter((e) => !e.hidden);
    const visibleMapWaypoints = (raw.map?.waypoints || []).filter((w) => !w.hidden);
    const visibleCourseworkItems = (raw.coursework?.items || []).filter((c) => !c.hidden);
    const visibleCampaigns = (raw.insights?.campaigns || []).filter((c) => !c.hidden);
    const publishedPosts = (raw.journal?.posts || [])
      .filter((p) => p && p.title && p.published !== false)
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    const visiblePressItems = (raw.press?.items || []).filter((p) => !p.hidden);

    return {
      ...raw,
      nav,
      sectionMeta,
      isSectionVisible: (id) => Boolean(sectionMeta[id]),
      work: { ...raw.work, projects: visibleWorkProjects },
      stories: { ...raw.stories, stories: visibleStories },
      capabilities: { ...raw.capabilities, items: visibleCapabilities },
      experience: { ...raw.experience, entries: visibleExperience },
      map: { ...raw.map, waypoints: visibleMapWaypoints },
      coursework: { ...raw.coursework, items: visibleCourseworkItems },
      insights: { ...raw.insights, campaigns: visibleCampaigns },
      journal: { ...raw.journal, posts: publishedPosts },
      press: { ...raw.press, items: visiblePressItems }
    };
  }, [raw]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export const useContent = () => useContext(ContentContext) || DEFAULT_CONTENT;
