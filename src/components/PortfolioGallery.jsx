import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  GalleryHorizontal,
  Layers,
  LayoutGrid,
  MapPin,
  Play
} from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media } from "../data/content";
import LightboxModal from "./common/LightboxModal";

const MediaTypeBadge = ({ type }) => {
  const kind = type || "image";
  return (
    <div className="absolute top-3 right-3 font-mono-x text-[9px] tracking-[0.2em] text-[#c9a961] bg-[#0a0a0a]/70 border border-[#c9a961]/40 px-1.5 py-0.5 inline-flex items-center gap-1">
      {kind === "video" && <Play size={9} fill="currentColor" />}
      {kind === "graphic" && <Layers size={9} />}
      {kind === "news" && <FileText size={9} />}
      {kind.toUpperCase()}
    </div>
  );
};

const ArchiveCardContent = ({ p, idx }) => (
  <>
    <img
      src={media(p.src)}
      alt={p.title}
      loading={idx < 4 ? "eager" : "lazy"}
      className="absolute inset-0 w-full h-full object-cover cine-img"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-transparent opacity-90 group-hover:opacity-100" />
    <div className="absolute inset-0 ring-1 ring-inset ring-white/0 group-hover:ring-[#c9a961]/60 transition-colors" />
    <div className="absolute top-3 left-3 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
      {String(idx + 1).padStart(2, "0")}
    </div>
    {p.dvidsUrl && <MediaTypeBadge type={p.type} />}
    {p.type === "video" && (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-14 h-14 rounded-full bg-[#0a0a0a]/55 border border-[#c9a961]/70 grid place-items-center backdrop-blur-sm">
          <Play size={20} className="text-[#c9a961] ml-0.5" fill="currentColor" />
        </div>
      </div>
    )}
    <div className="absolute bottom-0 inset-x-0 p-4 lg:p-5">
      <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#bdb6a5] mb-1">
        {String(p.category || "").toUpperCase()} • {p.year}
      </div>
      <div className="font-display text-lg lg:text-xl text-[#f1ecdf] leading-tight">
        {p.title}
      </div>
      <div className="font-mono-x text-[10px] text-[#8a8275] mt-1">{p.location}</div>
    </div>
  </>
);

const PortfolioGallery = ({ featuredOnly = false, embedded = false }) => {
  const { work } = useContent();
  const num = "01";
  const allProjects = useMemo(() => work?.projects || [], [work?.projects]);
  const categories = useMemo(() => work?.categories || ["All"], [work?.categories]);

  const featured = useMemo(() => {
    const marked = allProjects.filter((p) => p.featured);
    return marked.length ? marked : allProjects.slice(0, 5);
  }, [allProjects]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [openIdx, setOpenIdx] = useState(null);
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [layoutMode, setLayoutMode] = useState("sheet");
  const [showAllGrid, setShowAllGrid] = useState(false);

  const timerRef = useRef(null);
  const railRef = useRef(null);
  const dragRef = useRef(null);
  const draggedRef = useRef(false);

  const items = useMemo(
    () =>
      activeCategory === "All"
        ? allProjects
        : allProjects.filter((p) => p.category === activeCategory),
    [activeCategory, allProjects]
  );

  useEffect(() => {
    if (!featured.length) return undefined;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setFeaturedIdx((i) => (i + 1) % featured.length);
    }, 5500);
    return () => clearInterval(timerRef.current);
  }, [featured.length]);

  const goFeatured = useCallback(
    (next) => {
      if (!featured.length) return;
      setFeaturedIdx((next + featured.length) % featured.length);
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setFeaturedIdx((i) => (i + 1) % featured.length);
      }, 8500);
    },
    [featured.length]
  );

  const currentFeatured = featured[featuredIdx] || featured[0];

  const endDrag = () => {
    dragRef.current = null;
    setTimeout(() => {
      draggedRef.current = false;
    }, 50);
  };

  return (
    <section
      id="work"
      className={`${embedded ? "py-12 lg:py-16" : "py-20 lg:py-24"} bg-[#0a0a0a]`}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        {!embedded && (
          <div className="flex items-end justify-between gap-6 mb-10 reveal">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
                  {num} / SELECTED WORK
                </span>
              </div>
              <h2 className="font-display text-5xl lg:text-7xl leading-[0.95] text-[#f1ecdf] tracking-tight">
                Operational <br className="hidden sm:block" />
                <span className="italic font-light text-[#c9a961]">archive.</span>
              </h2>
            </div>
            <p className="hidden md:block max-w-sm text-sm text-[#8a8275] leading-relaxed">
              DVIDS-released photos, video, graphics, and news — plus original Pershing Hill volunteer frames. Every operational asset links directly to its DVIDS record with caption, date, location, and unit preserved as released.
            </p>
          </div>
        )}

        {/* Featured showcase */}
        {currentFeatured && (
          <div className="relative grid lg:grid-cols-12 gap-0 mb-16 lg:mb-20 reveal border border-white/10 bg-[#0c0c0c]">
            <div className="lg:col-span-8 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#141414]">
              {featured.map((item, idx) => (
                <img
                  key={item.id}
                  src={media(item.src)}
                  alt={item.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    idx === featuredIdx ? "opacity-100" : "opacity-0"
                  }`}
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-4 left-4 font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961] bg-[#0a0a0a]/70 border border-white/10 px-3 py-1.5">
                FEATURED {String(featuredIdx + 1).padStart(2, "0")} /{" "}
                {String(featured.length).padStart(2, "0")}
              </div>
              <button
                type="button"
                aria-label="previous featured frame"
                onClick={() => goFeatured(featuredIdx - 1)}
                className="absolute top-1/2 left-3 -translate-y-1/2 w-10 h-10 grid place-items-center bg-[#0a0a0a]/70 border border-white/15 text-[#e9e3d6] hover:text-[#c9a961] hover:border-[#c9a961]"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="next featured frame"
                onClick={() => goFeatured(featuredIdx + 1)}
                className="absolute top-1/2 right-3 -translate-y-1/2 w-10 h-10 grid place-items-center bg-[#0a0a0a]/70 border border-white/15 text-[#e9e3d6] hover:text-[#c9a961] hover:border-[#c9a961]"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="lg:col-span-4 p-7 lg:p-10 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-white/10">
              <div>
                <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961] mb-3">
                  {String(currentFeatured.category || "").toUpperCase()}
                </div>
                <h3 className="font-display text-2xl lg:text-3xl text-[#f1ecdf] leading-tight tracking-tight mb-4">
                  {currentFeatured.title}
                </h3>
                <div className="space-y-1.5 mb-5">
                  <div className="flex items-center gap-2 font-mono-x text-[11px] tracking-[0.2em] text-[#bdb6a5]">
                    <Calendar size={11} className="text-[#c9a961]" />
                    <span>{currentFeatured.dateLabel || currentFeatured.year}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono-x text-[11px] tracking-[0.2em] text-[#bdb6a5]">
                    <MapPin size={11} className="text-[#c9a961]" />
                    <span>{currentFeatured.location}</span>
                  </div>
                  {currentFeatured.unit && (
                    <div className="flex items-center gap-2 font-mono-x text-[11px] tracking-[0.2em] text-[#bdb6a5]">
                      <Camera size={11} className="text-[#c9a961]" />
                      <span>{currentFeatured.unit}</span>
                    </div>
                  )}
                </div>
                <p className="text-[#bdb6a5] text-[14px] leading-relaxed">
                  {currentFeatured.caption}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const idx = items.findIndex((x) => x.id === currentFeatured.id);
                    if (idx >= 0) setOpenIdx(idx);
                    else {
                      setActiveCategory("All");
                      const allIdx = allProjects.findIndex((x) => x.id === currentFeatured.id);
                      if (allIdx >= 0) setOpenIdx(allIdx);
                    }
                  }}
                  className="font-mono-x text-[10px] tracking-[0.25em] px-4 h-10 border border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961] hover:text-[#0a0a0a] transition-colors inline-flex items-center gap-2"
                >
                  OPEN FRAME <ArrowUpRight size={13} />
                </button>
                {currentFeatured.dvidsUrl && (
                  <a
                    href={currentFeatured.dvidsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-x text-[10px] tracking-[0.25em] px-4 h-10 border border-white/15 text-[#bdb6a5] hover:border-[#c9a961] hover:text-[#c9a961] transition-colors inline-flex items-center gap-2"
                  >
                    DVIDS <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>

            <div
              className={`lg:col-span-12 grid border-t border-white/10 ${
                featured.slice(0, 9).length === 9
                  ? "grid-cols-3 lg:grid-cols-9"
                  : featured.slice(0, 9).length === 4
                    ? "grid-cols-2 sm:grid-cols-4"
                    : "grid-cols-3 sm:grid-cols-5"
              }`}
            >
              {featured.slice(0, 9).map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goFeatured(idx)}
                  aria-label={`show featured ${idx + 1}`}
                  className={`relative aspect-[16/10] overflow-hidden border-l first:border-l-0 border-white/10 group ${
                    idx === featuredIdx ? "ring-1 ring-inset ring-[#c9a961]" : ""
                  }`}
                >
                  <img
                    src={media(item.src)}
                    alt={item.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    className={`absolute inset-0 transition-colors ${
                      idx === featuredIdx
                        ? "bg-transparent"
                        : "bg-[#0a0a0a]/55 group-hover:bg-[#0a0a0a]/25"
                    }`}
                  />
                  <div className="absolute bottom-2 left-2 font-mono-x text-[9px] tracking-[0.25em] text-[#e9e3d6] drop-shadow-md">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Archive filter bar & carousel (full archive page) */}
        {featuredOnly ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 reveal">
            <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
              SHOWING {featured.length} FEATURED FRAMES · {allProjects.length} TOTAL IN ARCHIVE
            </div>
            <Link
              to="/work"
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
              className="inline-flex items-center gap-3 font-display tracking-[0.22em] text-sm text-[#0a0a0a] bg-[#c9a961] hover:bg-[#d8b86b] px-6 h-11 w-fit"
            >
              EXPLORE FULL ARCHIVE ({allProjects.length}) <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-4 mb-8 reveal">
          <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961] hidden sm:inline">
            FULL ARCHIVE
          </span>
          <span className="hidden sm:block h-px w-10 bg-white/15" />
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setShowAllGrid(false);
                }}
                className={`font-mono-x text-[10px] tracking-[0.25em] px-3.5 h-8 border transition-colors ${
                  activeCategory === cat
                    ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                    : "text-[#bdb6a5] border-white/15 hover:border-[#c9a961] hover:text-[#c9a961]"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
          <span className="ml-auto font-mono-x text-[10px] tracking-[0.25em] text-[#5a5446] hidden sm:inline whitespace-nowrap">
            {String(items.length).padStart(2, "0")} FRAMES
          </span>
        </div>

        {/* Archive contact sheet grid / horizontal strip */}
        <div className="relative reveal">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
              {layoutMode === "sheet" ? "CONTACT SHEET" : "EDITORIAL STRIP"} ·{" "}
              {String(items.length).padStart(2, "0")} FRAMES
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLayoutMode("sheet")}
                aria-pressed={layoutMode === "sheet"}
                className={`inline-flex items-center gap-1.5 font-mono-x text-[10px] tracking-[0.2em] px-3 h-9 border transition-colors ${
                  layoutMode === "sheet"
                    ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                    : "border-white/15 text-[#bdb6a5] hover:border-[#c9a961] hover:text-[#c9a961]"
                }`}
              >
                <LayoutGrid size={13} /> CONTACT SHEET
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode("strip")}
                aria-pressed={layoutMode === "strip"}
                className={`inline-flex items-center gap-1.5 font-mono-x text-[10px] tracking-[0.2em] px-3 h-9 border transition-colors ${
                  layoutMode === "strip"
                    ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                    : "border-white/15 text-[#bdb6a5] hover:border-[#c9a961] hover:text-[#c9a961]"
                }`}
              >
                <GalleryHorizontal size={13} /> FILMSTRIP
              </button>
              {layoutMode === "strip" && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      railRef.current?.scrollBy({
                        left: -0.85 * railRef.current.clientWidth,
                        behavior: "smooth"
                      })
                    }
                    aria-label="scroll archive left"
                    className="w-9 h-9 grid place-items-center border border-white/15 text-[#e9e3d6] hover:text-[#c9a961] hover:border-[#c9a961]"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      railRef.current?.scrollBy({
                        left: 0.85 * railRef.current.clientWidth,
                        behavior: "smooth"
                      })
                    }
                    aria-label="scroll archive right"
                    className="w-9 h-9 grid place-items-center border border-white/15 text-[#e9e3d6] hover:text-[#c9a961] hover:border-[#c9a961]"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>
          </div>

          {layoutMode === "sheet" ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {(showAllGrid ? items : items.slice(0, 16)).map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setOpenIdx(idx)}
                    className="cine-card group relative overflow-hidden bg-[#141414] aspect-[4/3] text-left"
                  >
                    <ArchiveCardContent p={p} idx={idx} />
                  </button>
                ))}
              </div>
              {items.length > 16 && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllGrid((v) => !v)}
                    className="font-mono-x text-[10px] tracking-[0.25em] px-6 h-11 border border-[#c9a961]/60 text-[#c9a961] hover:bg-[#c9a961] hover:text-[#0a0a0a] transition-colors"
                  >
                    {showAllGrid
                      ? "SHOW COMPACT SHEET (16)"
                      : `LOAD ALL ${items.length} FRAMES`}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div
              ref={railRef}
              onMouseDown={(e) => {
                if (!railRef.current) return;
                dragRef.current = {
                  x: e.pageX - railRef.current.offsetLeft,
                  scrollLeft: railRef.current.scrollLeft
                };
                draggedRef.current = false;
              }}
              onMouseMove={(e) => {
                if (!dragRef.current || !railRef.current) return;
                e.preventDefault();
                const delta = e.pageX - railRef.current.offsetLeft - dragRef.current.x;
                if (Math.abs(delta) > 5) draggedRef.current = true;
                railRef.current.scrollLeft = dragRef.current.scrollLeft - delta;
              }}
              onMouseUp={endDrag}
              onMouseLeave={endDrag}
              className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-thin pb-2 cursor-grab active:cursor-grabbing select-none"
              style={{ scrollbarWidth: "thin" }}
            >
              {items.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={(e) => {
                    if (draggedRef.current) e.preventDefault();
                    else setOpenIdx(idx);
                  }}
                  className="cine-card group relative overflow-hidden bg-[#141414] text-left snap-start shrink-0 w-[78%] sm:w-[44%] lg:w-[28%] aspect-[4/3]"
                >
                  <ArchiveCardContent p={p} idx={idx} />
                  <div className="absolute inset-0 bg-[#0a0a0a]/0 group-hover:bg-[#0a0a0a]/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] border border-[#c9a961]/60 bg-[#0a0a0a]/80 px-3 py-1.5">
                      VIEW FRAME <ArrowUpRight size={12} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
          </>
        )}
      </div>

      <LightboxModal
        items={items}
        index={openIdx}
        onClose={() => setOpenIdx(null)}
        onIndexChange={setOpenIdx}
      />
    </section>
  );
};

export default PortfolioGallery;
