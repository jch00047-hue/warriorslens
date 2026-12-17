import React, { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Compass } from "lucide-react";
import { useContent } from "../../data/ContentProvider";

/**
 * Reusable "FIND OUT MORE" tab pool — surfaces every portfolio layer and
 * signature collection as 1-click pills with zero hidden dropdowns.
 */
const FindOutMoreTabs = ({
  prompt = "FIND OUT MORE",
  subtitle = "Explore operations, assignments, off-duty photography, press & writing",
  compact = false,
  onSelect
}) => {
  const { work, stories, press, coursework, journal, customSections, nav } = useContent();
  const location = useLocation();

  const hiddenIds = useMemo(() => {
    const visibleIds = new Set((nav || []).map((n) => n.id));
    return (id) => !visibleIds.has(id);
  }, [nav]);

  const tabs = useMemo(() => {
    const workCount = (work?.projects || []).length;
    const pressCount = (press?.items || []).length;
    const courseworkCount = (coursework?.items || []).length;
    const postsCount = (journal?.posts || []).length;
    const storiesCount = (stories?.items || []).length;
    const chargers = (stories?.items || []).find((s) => s.slug === "chargers-2021-season-opener");
    const blissStory = (stories?.items || []).find(
      (s) => s.slug === "5th-armored-brigade-fort-bliss-2026"
    );
    const smiles = (stories?.items || []).find((s) => s.slug === "creating-smiles-pershing-hill");
    const customPages = (customSections?.items || []).filter(
      (c) => c.published && c.placement === "page"
    );

    return [
      { label: "Overview", path: "/", badge: "HOME" },
      !hiddenIds("work") && {
        label: "Visual Archive",
        path: "/work",
        badge: `${workCount}`
      },
      !hiddenIds("stories") && {
        label: "Stories & Off-Duty",
        path: "/stories",
        badge: `${storiesCount}`
      },
      blissStory && {
        label: "Fort Bliss 2026",
        path: `/stories/${blissStory.slug}`,
        badge: `${(blissStory.images || []).length}`
      },
      chargers && {
        label: "LA Chargers 2021",
        path: `/stories/${chargers.slug}`,
        badge: `${(chargers.images || []).length}`
      },
      smiles && {
        label: "Creating Smiles",
        path: `/stories/${smiles.slug}`,
        badge: `${(smiles.images || []).length}`
      },
      !hiddenIds("service") && {
        label: "Service & Field Map",
        path: "/service",
        badge: "MAP"
      },
      !hiddenIds("press") && {
        label: "Press & Media",
        path: "/press",
        badge: `${pressCount}`
      },
      !hiddenIds("imc") && {
        label: "WVU IMC & Coursework",
        path: "/imc",
        badge: `${courseworkCount}`
      },
      !hiddenIds("notes") && {
        label: "Field Notes Blog",
        path: "/notes",
        badge: `${postsCount}`
      },
      ...customPages.map((c) => ({
        label: c.title,
        path: `/p/${c.slug}`,
        badge: "PAGE"
      })),
      { label: "Request Support", path: "/contact", badge: "BRIEF" }
    ].filter(Boolean);
  }, [work, stories, press, coursework, journal, customSections, hiddenIds]);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path;
  };

  return (
    <div
      className={
        compact
          ? ""
          : "bg-[#0d0d0d] border-y border-white/10 py-6 lg:py-7"
      }
    >
      <div className={compact ? "" : "max-w-[1500px] mx-auto px-6 lg:px-10"}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div className="inline-flex items-center gap-2 font-mono-x text-[10px] tracking-[0.28em] text-[#c9a961]">
            <Compass size={12} />
            <span>{prompt}</span>
          </div>
          {subtitle && (
            <span className="font-mono-x text-[9.5px] tracking-[0.2em] text-[#8a8275] hidden sm:inline">
              {subtitle.toUpperCase()}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="navigation" aria-label="Find out more tab pool">
          {tabs.map((tab) => {
            const active = isActive(tab.path);
            return (
              <Link
                key={tab.path}
                to={tab.path}
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "auto" });
                  onSelect?.();
                }}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-2 px-3.5 py-2 border font-mono-x text-[10px] tracking-[0.18em] transition-colors ${
                  active
                    ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                    : "bg-[#121212] border-white/12 text-[#bdb6a5] hover:border-[#c9a961] hover:text-[#c9a961]"
                }`}
              >
                <span>{tab.label.toUpperCase()}</span>
                {tab.badge && (
                  <span
                    className={`text-[9px] px-1.5 py-0.5 border ${
                      active
                        ? "border-[#0a0a0a]/30 text-[#0a0a0a]"
                        : "border-white/15 text-[#c9a961]"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
                <ArrowUpRight size={10} className="opacity-70" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FindOutMoreTabs;
