import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media } from "../data/content";
import LightboxModal from "./common/LightboxModal";

const Stories = () => {
  const { stories: storiesData, sectionMeta } = useContent();
  const num = sectionMeta?.stories?.number || "02";
  const list = useMemo(() => storiesData?.stories || [], [storiesData?.stories]);

  const [openSlug, setOpenSlug] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const railRef = useRef(null);
  const dragRef = useRef(null);
  const draggedRef = useRef(false);

  const activeStory = useMemo(
    () => (openSlug ? list.find((s) => s.slug === openSlug) : null),
    [list, openSlug]
  );

  const lightboxItems = useMemo(() => {
    if (!activeStory) return [];
    return (activeStory.images || []).map((src, i) => ({
      src,
      title: `${activeStory.title.split(":")[0]} — Frame ${i + 1}`
    }));
  }, [activeStory]);

  useEffect(() => {
    if (!activeStory || lightboxIdx !== null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpenSlug(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeStory, lightboxIdx]);

  if (!list.length) return null;

  const endDrag = () => {
    dragRef.current = null;
    setTimeout(() => {
      draggedRef.current = false;
    }, 50);
  };

  const titleWords = String(storiesData?.title || "Seven collections, one mission set.").split(" ");
  const splitIdx = Math.max(1, titleWords.length - 3);
  const head = titleWords.slice(0, splitIdx).join(" ");
  const tail = titleWords.slice(splitIdx).join(" ");

  return (
    <section id="stories" className="relative py-20 lg:py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 reveal">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
                {num} / {String(storiesData?.eyebrow || "Field Stories").toUpperCase()}
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
            <div className="font-display text-[#c9a961] text-lg tracking-[0.18em] mb-3">
              {String(storiesData?.kicker || "PORTFOLIO COLLECTIONS — WARRIOR’S LENS").toUpperCase()}
            </div>
            <h2 className="font-display text-5xl lg:text-7xl leading-[0.92] tracking-tight text-[#f1ecdf]">
              {head} <span className="italic font-light text-[#c9a961]">{tail}</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-6">
            <p className="text-[#bdb6a5] leading-relaxed text-[15px]">{storiesData?.intro}</p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4 reveal">
          <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
            DRAG OR USE ARROWS · {String(list.length).padStart(2, "0")} COLLECTIONS
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                railRef.current?.scrollBy({
                  left: -0.85 * railRef.current.clientWidth,
                  behavior: "smooth"
                })
              }
              aria-label="scroll collections left"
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
              aria-label="scroll collections right"
              className="w-9 h-9 grid place-items-center border border-white/15 text-[#e9e3d6] hover:text-[#c9a961] hover:border-[#c9a961]"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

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
          className="flex gap-4 lg:gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-thin pb-2 cursor-grab active:cursor-grabbing select-none reveal"
          style={{ scrollbarWidth: "thin" }}
        >
          {list.map((story, idx) => (
            <button
              key={story.slug}
              type="button"
              onClick={() => {
                if (!draggedRef.current) {
                  setOpenSlug(story.slug);
                  setLightboxIdx(null);
                }
              }}
              className="group relative text-left bg-[#141414] border border-white/8 hover:border-[#c9a961]/60 transition-colors overflow-hidden flex flex-col snap-start shrink-0 w-[78%] sm:w-[44%] lg:w-[28%]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-black">
                <img
                  src={media(story.lead)}
                  alt={story.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-95 transition" />
                <div className="absolute top-3 left-3 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
                  {String(idx + 1).padStart(2, "0")} / COLLECTION
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-5">
                  <h3 className="font-display text-lg lg:text-xl text-[#f1ecdf] leading-tight tracking-tight">
                    {story.title.split(":")[0]}
                  </h3>
                  {story.title.includes(":") && (
                    <p className="font-mono-x text-[10px] tracking-[0.18em] text-[#bdb6a5] mt-1.5 leading-snug">
                      {story.title.split(":").slice(1).join(":").trim().toUpperCase()}
                    </p>
                  )}
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#8a8275]">
                      {(story.images || []).length} FRAMES
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-[#c9a961] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Story detail modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm overflow-y-auto"
          onClick={() => setOpenSlug(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeStory.title}
        >
          <div
            className="min-h-full max-w-[1100px] mx-auto px-6 lg:px-10 py-12 lg:py-16"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpenSlug(null)}
              className="sticky top-4 ml-auto flex items-center gap-2 font-mono-x text-[10px] tracking-[0.3em] text-[#bdb6a5] hover:text-[#c9a961] z-10 px-3 py-2 bg-[#141414]/90 border border-white/10"
            >
              CLOSE <X size={14} />
            </button>

            <div className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961] mb-3">
              FIELD STORY — WARRIOR’S LENS
            </div>
            <h2 className="font-display text-3xl lg:text-5xl text-[#f1ecdf] leading-[1.05] tracking-tight mb-6">
              {activeStory.title}
            </h2>

            <figure className="mb-10">
              <div className="w-full bg-black border border-white/10 flex items-center justify-center">
                <img
                  src={media(activeStory.lead)}
                  alt={activeStory.title}
                  className="w-auto max-w-full max-h-[60vh] object-contain"
                />
              </div>
            </figure>

            <div className="grid lg:grid-cols-12 gap-10 mb-12">
              <div className="lg:col-span-8 space-y-5 text-[#bdb6a5] text-[15.5px] leading-relaxed">
                {(activeStory.paragraphs || []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <aside className="lg:col-span-4">
                <div className="border border-white/10 p-5 bg-[#141414]">
                  <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961] mb-3">
                    COLLECTION META
                  </div>
                  <dl className="space-y-3 text-[13px]">
                    <div>
                      <dt className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
                        FRAMES
                      </dt>
                      <dd className="text-[#e9e3d6]">
                        {(activeStory.images || []).length} photographs
                      </dd>
                    </div>
                    {activeStory.url && (
                      <div>
                        <dt className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
                          ARCHIVE LINK
                        </dt>
                        <dd>
                          <a
                            href={activeStory.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#c9a961] hover:underline underline-offset-4 inline-flex items-center gap-1"
                          >
                            Original Collection <ArrowUpRight size={12} />
                          </a>
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </aside>
            </div>

            <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961] mb-4">
              GALLERY ({(activeStory.images || []).length})
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 lg:gap-3">
              {(activeStory.images || []).map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => setLightboxIdx(i)}
                  className="relative aspect-square overflow-hidden bg-black border border-white/8 hover:border-[#c9a961]/60 transition-colors group"
                  aria-label={`Open frame ${i + 1}`}
                >
                  <img
                    src={media(src)}
                    alt={`${activeStory.title} — frame ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: "center 30%" }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <LightboxModal
        items={lightboxItems}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onIndexChange={setLightboxIdx}
        footerNote={activeStory ? activeStory.title.split(":")[0].toUpperCase() : ""}
      />
    </section>
  );
};

export default Stories;
