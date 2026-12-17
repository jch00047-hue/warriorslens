import React, { useMemo, useState } from "react";
import { ArrowUpRight, Newspaper, Search } from "lucide-react";
import { useContent } from "../data/ContentProvider";

const CATEGORIES = [
  "All",
  "DoD / Official",
  "Major Press / Policy",
  "Defense / Independent",
  "International"
];

const CATEGORY_COLORS = {
  "DoD / Official": "#c9a961",
  "Major Press / Policy": "#e9e3d6",
  "Defense / Independent": "#8a8275",
  International: "#6f5d3a"
};

const categorizePublication = (pub, explicit) => {
  if (explicit) return explicit;
  const t = String(pub || "").toLowerCase();
  if (
    t.includes("centcom") ||
    t.includes("inherent resolve") ||
    t.includes("navy") ||
    t.includes("coast guard") ||
    t.includes("joint base") ||
    t.includes("darnall") ||
    t.includes("ohio national guard") ||
    t.includes("u.s. army") ||
    t.includes("fort hood media center")
  ) {
    return "DoD / Official";
  }
  if (
    t.includes("stripes") ||
    t.includes("military times") ||
    t.includes("army times") ||
    t.includes("air force times") ||
    t.includes("newsweek") ||
    t.includes("national review") ||
    t.includes("reason") ||
    t.includes("wilson center") ||
    t.includes("washington institute") ||
    t.includes("middle east institute") ||
    t.includes("breaking defense") ||
    t.includes("the war zone") ||
    t.includes("homeland security")
  ) {
    return "Major Press / Policy";
  }
  if (
    t.includes("euronews") ||
    t.includes("ria fan") ||
    t.includes("izvestia") ||
    t.includes("πτήση") ||
    t.includes("ir-ia") ||
    t.includes("all arab") ||
    t.includes("all israel")
  ) {
    return "International";
  }
  return "Defense / Independent";
};

const PressCharts = ({ items, onCategoryClick }) => {
  const { byYear, byCat, totalYears } = useMemo(() => {
    const yearMap = {};
    const catMap = {};
    items.forEach((item) => {
      const y = item.date ? String(item.date).slice(0, 4) : "n/a";
      yearMap[y] = (yearMap[y] || 0) + 1;
      const cat = categorizePublication(item.publication, item.category);
      catMap[cat] = (catMap[cat] || 0) + 1;
    });
    const years = Object.keys(yearMap)
      .filter((y) => /^\d{4}$/.test(y))
      .sort();
    return {
      byYear: years.map((year) => ({ year, count: yearMap[year] })),
      byCat: Object.entries(catMap)
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => ({ name, count })),
      totalYears: years.length
    };
  }, [items]);

  const maxYear = Math.max(...byYear.map((x) => x.count), 1);
  const maxCat = Math.max(...byCat.map((x) => x.count), 1);

  return (
    <div className="grid lg:grid-cols-2 gap-4 mb-10 reveal">
      <div className="bg-[#0d0d0d] border border-white/8 p-6 lg:p-7">
        <div className="flex items-center justify-between mb-5">
          <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
            COVERAGE BY YEAR
          </div>
          <div className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
            {totalYears} YEARS
          </div>
        </div>
        <div className="flex items-end gap-3 h-44">
          {byYear.map((row) => {
            const h = Math.max(6, Math.round((row.count / maxYear) * 120));
            return (
              <div
                key={row.year}
                className="flex-1 flex flex-col items-center justify-end gap-2 group h-full"
              >
                <div className="text-[10px] font-mono-x text-[#8a8275] group-hover:text-[#c9a961] tabular-nums">
                  {row.count}
                </div>
                <div
                  className="w-full bg-[#c9a961]/80 hover:bg-[#c9a961] bar-grow"
                  style={{ height: `${h}px` }}
                  title={`${row.year}: ${row.count} articles`}
                />
                <div className="text-[10px] font-mono-x tracking-[0.15em] text-[#8a8275] group-hover:text-[#e9e3d6]">
                  {row.year}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-[#0d0d0d] border border-white/8 p-6 lg:p-7">
        <div className="flex items-center justify-between mb-5">
          <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
            BY CATEGORY — CLICK TO FILTER
          </div>
          <div className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
            {byCat.length} GROUPS
          </div>
        </div>
        <div className="space-y-3">
          {byCat.map((row) => {
            const pct = (row.count / maxCat) * 100;
            const color = CATEGORY_COLORS[row.name] || "#c9a961";
            return (
              <button
                key={row.name}
                type="button"
                onClick={() => onCategoryClick?.(row.name)}
                className="w-full text-left group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] text-[#bdb6a5] group-hover:text-[#c9a961] transition-colors">
                    {row.name}
                  </span>
                  <span className="font-mono-x text-[11px] text-[#c9a961] tabular-nums">
                    {row.count}
                  </span>
                </div>
                <div className="h-[6px] bg-white/5 overflow-hidden">
                  <div
                    className="h-full transition-all"
                    style={{ width: `${pct}%`, background: color, transformOrigin: "left" }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const Press = ({ embedded = false }) => {
  const { press, site } = useContent();
  const num = "01";
  const items = useMemo(() => press?.items || [], [press?.items]);

  const [activeCat, setActiveCat] = useState(embedded ? "All" : null);
  const [query, setQuery] = useState("");

  const effectiveCat = query.trim() ? activeCat || "All" : activeCat;

  const counts = useMemo(() => {
    const map = { All: items.length };
    items.forEach((item) => {
      const cat = categorizePublication(item.publication, item.category);
      map[cat] = (map[cat] || 0) + 1;
    });
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    if (!effectiveCat) return [];
    let list = items.map((item) => ({
      ...item,
      _cat: categorizePublication(item.publication, item.category)
    }));
    if (effectiveCat !== "All") {
      list = list.filter((item) => item._cat === effectiveCat);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (item) =>
          (item.title || "").toLowerCase().includes(q) ||
          (item.publication || "").toLowerCase().includes(q) ||
          (item.summary || "").toLowerCase().includes(q)
      );
    }
    return list;
  }, [effectiveCat, query, items]);

  if (!items.length) return null;

  const toggleCat = (cat) => setActiveCat((prev) => (prev === cat ? null : cat));

  const titleWords = String(press?.title || "Imagery in circulation.").split(" ");
  const tail = titleWords.pop();
  const head = titleWords.join(" ");

  return (
    <section
      id="press"
      className={`relative ${embedded ? "py-12 lg:py-16" : "py-24 lg:py-32 border-t border-white/5"} bg-[#0a0a0a]`}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        {!embedded && (
          <div className="grid lg:grid-cols-12 gap-10 mb-12 reveal">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-5">
                <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
                  {num} / {String(press?.eyebrow || "PRESS").toUpperCase()}
                </span>
                <span className="h-px flex-1 bg-white/10" />
              </div>
              <div className="font-display text-[#c9a961] text-lg tracking-[0.18em] mb-3">
                FEATURED IN PRINT, POLICY &amp; INTERNATIONAL MEDIA
              </div>
              <h2 className="font-display text-5xl lg:text-7xl leading-[0.92] tracking-tight text-[#f1ecdf]">
                {head} <span className="italic font-light text-[#c9a961]">{tail}</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pt-6">
              <div className="inline-flex items-center gap-2 px-3 h-7 border border-[#c9a961]/40 text-[#c9a961] font-mono-x text-[10px] tracking-[0.25em] mb-4">
                <Newspaper size={12} /> {items.length} VERIFIED USES
              </div>
              <p className="text-[#bdb6a5] leading-relaxed text-[15px]">{press?.subtitle}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between mb-10 reveal">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const pressed = effectiveCat === cat;
              const count = counts[cat] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCat(cat)}
                  aria-pressed={pressed}
                  className={`font-mono-x text-[10px] tracking-[0.2em] px-3 py-2 border transition-colors ${
                    pressed
                      ? "border-[#c9a961] text-[#0a0a0a] bg-[#c9a961]"
                      : "border-white/15 text-[#bdb6a5] hover:border-[#c9a961]/60 hover:text-[#c9a961]"
                  }`}
                >
                  {cat.toUpperCase()} <span className="opacity-60 ml-1">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a8275]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, publication…"
              className="w-full bg-[#141414] border border-white/10 focus:border-[#c9a961] focus:outline-none text-[#e9e3d6] text-[13px] py-2 pl-9 pr-3 font-mono-x tracking-wide placeholder:text-[#5a5a55]"
            />
          </div>
        </div>

        <PressCharts items={items} onCategoryClick={toggleCat} />

        <div className="reveal">
          {effectiveCat ? (
            filtered.length === 0 ? (
              <div className="flex items-center justify-between gap-4 py-6 px-5 border border-white/8 bg-[#0d0d0d]">
                <div className="text-[#8a8275] font-mono-x text-[12px] tracking-[0.2em]">
                  NO ARTICLES MATCH YOUR FILTER
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCat(null);
                    setQuery("");
                  }}
                  className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] hover:underline"
                >
                  RESET
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-5">
                  <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
                    {effectiveCat.toUpperCase()} — {filtered.length}{" "}
                    {filtered.length === 1 ? "ARTICLE" : "ARTICLES"}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCat(null);
                      setQuery("");
                    }}
                    className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] hover:text-[#c9a961] transition-colors"
                  >
                    [ COLLAPSE ]
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                  {filtered.map((item, idx) => {
                    let host = "";
                    try {
                      host = new URL(item.url).hostname.replace(/^www\./, "");
                    } catch {
                      host = "";
                    }
                    const favicon = host
                      ? `https://www.google.com/s2/favicons?domain=${host}&sz=64`
                      : null;

                    return (
                      <a
                        key={`${item.url}-${idx}`}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col bg-[#101010] border border-white/10 hover:border-[#c9a961]/60 transition-colors overflow-hidden"
                      >
                        <div className="flex items-center gap-2 px-3 h-9 bg-[#16140f] border-b border-white/8">
                          <span className="w-2 h-2 rounded-full bg-[#3a3a3a]" />
                          <span className="w-2 h-2 rounded-full bg-[#3a3a3a]" />
                          <span className="w-2 h-2 rounded-full bg-[#3a3a3a]" />
                          <div className="flex-1 mx-2 h-5 bg-[#0a0a0a] border border-white/10 rounded-sm flex items-center px-2 gap-2 overflow-hidden">
                            {favicon && (
                              <img
                                src={favicon}
                                alt=""
                                loading="lazy"
                                className="w-3.5 h-3.5 shrink-0 opacity-90"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            )}
                            <span className="font-mono-x text-[10px] tracking-[0.05em] text-[#8a8275] truncate">
                              {host || item.url}
                            </span>
                          </div>
                          <ArrowUpRight
                            size={13}
                            className="text-[#8a8275] group-hover:text-[#c9a961] shrink-0"
                          />
                        </div>

                        <div className="flex-1 flex flex-col p-5 lg:p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="font-mono-x text-[9px] tracking-[0.25em] text-[#c9a961] border border-[#c9a961]/40 px-2 py-0.5">
                              {item._cat.toUpperCase()}
                            </span>
                            {item.date && (
                              <span className="font-mono-x text-[9px] tracking-[0.2em] text-[#8a8275]">
                                {item.date}
                              </span>
                            )}
                          </div>
                          <div className="font-display text-[15px] text-[#c9a961] leading-tight mb-2 truncate">
                            {item.publication}
                          </div>
                          <h3 className="font-display text-[19px] lg:text-[21px] text-[#f1ecdf] group-hover:text-[#c9a961] transition-colors leading-snug mb-3">
                            {item.title || "(Untitled article)"}
                          </h3>
                          {item.summary && (
                            <p className="text-[#bdb6a5] text-[13px] leading-relaxed line-clamp-4">
                              {item.summary}
                            </p>
                          )}
                          <div className="mt-4 pt-4 border-t border-white/8 flex items-center justify-between">
                            <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] group-hover:text-[#c9a961] transition-colors">
                              OPEN ARTICLE
                            </span>
                            <ArrowUpRight
                              size={14}
                              className="text-[#bdb6a5] group-hover:text-[#c9a961] transition-colors"
                            />
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </>
            )
          ) : (
            <div className="text-center py-16 lg:py-20 border border-white/8 bg-[#0d0d0d]">
              <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961] mb-3">
                SELECT A CATEGORY TO VIEW ARTICLES
              </div>
              <div className="text-[#8a8275] text-[13px] max-w-md mx-auto px-6">
                Tap a chip above or click a category bar in the chart to open that group.{" "}
                {items.length} verified uses across {Object.keys(counts).length - 1} categories.
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 text-[#5a5a55] font-mono-x text-[10px] tracking-[0.25em]">
          ALL IMAGERY ORIGINALLY RELEASED VIA{" "}
          <a
            href={site.socials?.dvids || "https://www.dvidshub.net/portfolio/1685082/julio-hernandez"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c9a961] hover:underline"
          >
            DVIDS
          </a>{" "}
          — PUBLIC DOMAIN, U.S. ARMY PHOTOGRAPHY BY SGT./STAFF SGT. JULIO HERNANDEZ.
        </div>
      </div>
    </section>
  );
};

export default Press;
