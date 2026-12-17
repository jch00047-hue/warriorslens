import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Columns, HeartHandshake, LayoutGrid } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media } from "../data/content";
import PageBanner from "../components/common/PageBanner";
import LightboxModal from "../components/common/LightboxModal";
import ResponsivePicture from "../components/common/ResponsivePicture";
import CustomSectionList from "../components/common/CustomSectionList";
import NextLayerBar from "../components/common/NextLayerBar";
import FindOutMoreTabs from "../components/common/FindOutMoreTabs";

const StoryDetailView = ({ story }) => {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [viewMode, setViewMode] = useState("grid");

  const lightboxItems = useMemo(
    () =>
      (story.images || []).map((src, i) => ({
        src,
        title: `${story.title.split(":")[0]} — Frame ${i + 1}`,
        location: story.location || story.subtitle
      })),
    [story]
  );

  return (
    <>
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-20 bg-[#0a0a0a]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <Link
          to="/stories"
          onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
          className="inline-flex items-center gap-2 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] hover:text-[#c9a961] transition-colors mb-8"
        >
          <ArrowLeft size={12} /> ALL STORIES &amp; OFF-DUTY
        </Link>

        <div className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961] mb-3">
          {String(story.eyebrow || (story.group === "off-duty" ? "OFF-DUTY PROJECT" : "FIELD STORY")).toUpperCase()}
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#f1ecdf] leading-[1.02] tracking-tight mb-4">
          {story.title}
        </h1>
        {story.subtitle && (
          <p className="font-mono-x text-xs tracking-[0.2em] text-[#8a8275] mb-8">
            {story.subtitle.toUpperCase()}
          </p>
        )}

        <figure className="mb-10">
          <div className="w-full bg-black border border-white/10 flex items-center justify-center overflow-hidden">
            <ResponsivePicture
              src={story.lead}
              alt={story.title}
              sizes="95vw"
              loading="eager"
              className="w-auto max-w-full max-h-[68vh] object-contain"
            />
          </div>
        </figure>

        {story.meta && story.meta.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-white/10 mb-10">
            {story.meta.map((m, idx) => (
              <div
                key={m.k}
                className={`py-5 px-5 ${idx !== 0 ? "lg:border-l" : ""} ${
                  idx % 2 === 1 ? "border-l" : ""
                } border-white/10`}
              >
                <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
                  {m.k}
                </div>
                <div className="font-display text-base lg:text-lg text-[#f1ecdf] mt-1.5">
                  {m.v}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-8 space-y-5 text-[#bdb6a5] text-[16px] leading-relaxed">
            {(story.paragraphs || []).map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            {story.quote && (
              <blockquote className="pt-4 font-display text-lg lg:text-xl text-[#bdb6a5] italic">
                <span className="text-[#c9a961]">“</span>
                {story.quote}
                <span className="text-[#c9a961]">”</span>
                {story.quoteAttribution && (
                  <span className="ml-3 not-italic font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
                    — {story.quoteAttribution}
                  </span>
                )}
              </blockquote>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-white/10 p-6 bg-[#141414]">
              <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961] mb-4">
                COLLECTION META
              </div>
              <dl className="space-y-3 text-[13px]">
                <div>
                  <dt className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
                    FRAMES
                  </dt>
                  <dd className="text-[#e9e3d6]">{(story.images || []).length} photographs</dd>
                </div>
                {story.location && (
                  <div>
                    <dt className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
                      LOCATION
                    </dt>
                    <dd className="text-[#e9e3d6]">{story.location}</dd>
                  </div>
                )}
                {story.date && (
                  <div>
                    <dt className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
                      DATE
                    </dt>
                    <dd className="text-[#e9e3d6]">{story.date}</dd>
                  </div>
                )}
                {story.url && (
                  <div>
                    <dt className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
                      ARCHIVE LINK
                    </dt>
                    <dd>
                      <a
                        href={story.url}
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

        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">
            GALLERY ({(story.images || []).length}) — CLICK ANY FRAME
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-1.5 font-mono-x text-[10px] tracking-[0.2em] px-3 h-8 border transition-colors ${
                viewMode === "grid"
                  ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                  : "border-white/15 text-[#bdb6a5] hover:border-[#c9a961] hover:text-[#c9a961]"
              }`}
            >
              <LayoutGrid size={12} /> CONTACT SHEET
            </button>
            <button
              type="button"
              onClick={() => setViewMode("essay")}
              aria-pressed={viewMode === "essay"}
              className={`inline-flex items-center gap-1.5 font-mono-x text-[10px] tracking-[0.2em] px-3 h-8 border transition-colors ${
                viewMode === "essay"
                  ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                  : "border-white/15 text-[#bdb6a5] hover:border-[#c9a961] hover:text-[#c9a961]"
              }`}
            >
              <Columns size={12} /> ESSAY VIEW
            </button>
          </div>
        </div>

        {viewMode === "essay" ? (
          <div className="space-y-8 max-w-4xl mx-auto">
            {(story.images || []).map((src, i) => (
              <figure key={`${src}-${i}`} className="group">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(i)}
                  className="w-full block overflow-hidden bg-black border border-white/10 hover:border-[#c9a961]/60 transition-colors"
                  aria-label={`Open frame ${i + 1}`}
                >
                  <ResponsivePicture
                    src={src}
                    alt={`${story.title} — frame ${i + 1}`}
                    sizes="(max-width: 1024px) 95vw, 896px"
                    loading={i < 3 ? "eager" : "lazy"}
                    className="w-full max-h-[80vh] object-contain mx-auto"
                  />
                </button>
                <figcaption className="mt-2 flex items-center justify-between font-mono-x text-[10px] tracking-[0.22em] text-[#8a8275]">
                  <span>
                    FRAME {String(i + 1).padStart(2, "0")} /{" "}
                    {String((story.images || []).length).padStart(2, "0")}
                  </span>
                  <span className="text-[#c9a961] opacity-0 group-hover:opacity-100 transition-opacity">
                    CLICK TO INSPECT
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 lg:gap-3">
            {(story.images || []).map((src, i) => (
              <button
                key={`${src}-${i}`}
                type="button"
                onClick={() => setLightboxIdx(i)}
                className="cine-card relative aspect-square overflow-hidden bg-black border border-white/8 hover:border-[#c9a961]/60 transition-colors group"
                aria-label={`Open frame ${i + 1}`}
              >
                <ResponsivePicture
                  src={src}
                  alt={`${story.title} — frame ${i + 1}`}
                  loading={i < 8 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="w-full h-full object-cover cine-img"
                  style={{ objectPosition: "center 30%" }}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <LightboxModal
        items={lightboxItems}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onIndexChange={setLightboxIdx}
        footerNote={story.title.split(":")[0].toUpperCase()}
      />
      </section>
      <FindOutMoreTabs
        prompt="FIND OUT MORE"
        subtitle="Browse other stories, LA Chargers 2021, archive frames & field notes"
      />
    </>
  );
};

const StoriesPage = () => {
  const { slug } = useParams();
  const { stories } = useContent();

  const all = stories?.items || [];
  const fieldStories = stories?.fieldStories || [];
  const offDuty = stories?.offDutyStories || [];

  if (slug) {
    const match = all.find((s) => s.slug === slug);
    if (!match) {
      return (
        <section className="pt-40 pb-32 text-center bg-[#0a0a0a]">
          <div className="max-w-xl mx-auto px-6">
            <div className="font-mono-x text-xs tracking-[0.3em] text-[#c9a961] mb-4">
              COLLECTION NOT FOUND
            </div>
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 border border-[#c9a961] text-[#c9a961] px-5 h-10 font-mono-x text-xs tracking-[0.2em]"
            >
              <ArrowLeft size={13} /> BACK TO STORIES
            </Link>
          </div>
        </section>
      );
    }
    return <StoryDetailView story={match} />;
  }

  return (
    <>
      <PageBanner
        eyebrow={`Layer 02 / ${stories?.eyebrow || "Field Stories & Off-Duty"}`}
        title="Collections &"
        accent="off-duty."
        lead={stories?.intro}
        meta={`${fieldStories.length} FIELD STORIES · ${offDuty.length} OFF-DUTY`}
      />

      {/* Off-Duty & Community (LA Chargers 2021 + Pershing Hill Creating Smiles + any new off-duty) */}
      {offDuty.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#0c0c0c]">
          <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
            <div className="flex items-center gap-4 mb-10 reveal">
              <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961] inline-flex items-center gap-2">
                <HeartHandshake size={13} /> OFF-DUTY &amp; COMMUNITY PROJECTS
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <div className="grid md:grid-cols-2 gap-6 reveal">
              {offDuty.map((item, idx) => (
                <Link
                  key={item.slug}
                  to={`/stories/${item.slug}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                  className="group bg-[#141414] border border-white/10 hover:border-[#c9a961]/60 transition-colors overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <ResponsivePicture
                      src={item.lead}
                      alt={item.title}
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="w-full h-full object-cover cine-img"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/15 to-black/55" />
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4 max-w-[calc(100%-1.5rem)] font-mono-x text-[9.5px] sm:text-[10px] tracking-[0.2em] text-[#c9a961] bg-[#0a0a0a]/90 backdrop-blur-sm border border-[#c9a961]/30 px-2.5 py-1">
                      {String(idx + 1).padStart(2, "0")} /{" "}
                      {String(item.eyebrow || "OFF-DUTY").toUpperCase()}
                    </div>
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="font-display text-3xl text-[#f1ecdf] group-hover:text-[#c9a961] transition-colors leading-tight">
                        {item.title}
                      </h2>
                      {item.subtitle && (
                        <div className="font-mono-x text-[10px] tracking-[0.22em] text-[#8a8275] mt-2">
                          {item.subtitle.toUpperCase()}
                        </div>
                      )}
                      {item.paragraphs?.[0] && (
                        <p className="mt-4 text-sm text-[#bdb6a5] leading-relaxed line-clamp-3">
                          {item.paragraphs[0]}
                        </p>
                      )}
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between font-mono-x text-[10px] tracking-[0.25em]">
                      <span className="text-[#8a8275]">{(item.images || []).length} FRAMES</span>
                      <span className="text-[#c9a961] inline-flex items-center gap-1">
                        OPEN COLLECTION <ArrowUpRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Field Stories Grid */}
      <section className="py-16 lg:py-20 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-4 mb-10 reveal">
            <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
              FIELD STORIES — OPERATIONAL COLLECTIONS
            </span>
            <span className="h-px flex-1 bg-white/10" />
          </div>

          {fieldStories.length % 3 === 1 && fieldStories[0] && (
            <Link
              to={`/stories/${fieldStories[0].slug}`}
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
              className="group grid lg:grid-cols-12 bg-[#141414] border border-white/10 hover:border-[#c9a961]/60 transition-colors overflow-hidden mb-5 reveal"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={media(fieldStories[0].lead)}
                  alt={fieldStories[0].title}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/45" />
                <div className="absolute top-3 left-3 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] bg-[#0a0a0a]/85 backdrop-blur-sm border border-[#c9a961]/30 px-2.5 py-1">
                  01 / FEATURED COLLECTION
                </div>
              </div>
              <div className="lg:col-span-5 p-7 lg:p-9 flex flex-col justify-between">
                <div>
                  <div className="font-mono-x text-[10px] tracking-[0.22em] text-[#8a8275] mb-3">
                    {String(fieldStories[0].subtitle || "OPERATIONAL FIELD ESSAY").toUpperCase()}
                  </div>
                  <h3 className="font-display text-3xl lg:text-4xl text-[#f1ecdf] group-hover:text-[#c9a961] transition-colors leading-tight mb-4">
                    {fieldStories[0].title}
                  </h3>
                  {fieldStories[0].paragraphs?.[0] && (
                    <p className="text-sm text-[#bdb6a5] leading-relaxed line-clamp-4">
                      {fieldStories[0].paragraphs[0]}
                    </p>
                  )}
                </div>
                <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between font-mono-x text-[10px] tracking-[0.25em]">
                  <span className="text-[#8a8275]">
                    {(fieldStories[0].images || []).length} FRAMES
                  </span>
                  <span className="text-[#c9a961] inline-flex items-center gap-1">
                    OPEN COLLECTION <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {fieldStories.length % 3 === 2 && fieldStories.length >= 2 && (
            <div className="grid md:grid-cols-2 gap-5 mb-5 reveal">
              {fieldStories.slice(0, 2).map((story, idx) => (
                <Link
                  key={story.slug}
                  to={`/stories/${story.slug}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                  className="group bg-[#141414] border border-white/10 hover:border-[#c9a961]/60 transition-colors overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={media(story.lead)}
                      alt={story.title}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: "center 25%" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/50" />
                    <div className="absolute top-3 left-3 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] bg-[#0a0a0a]/85 backdrop-blur-sm border border-[#c9a961]/30 px-2.5 py-1">
                      {String(idx + 1).padStart(2, "0")} / FEATURED COLLECTION
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275] mb-2">
                        {String(story.subtitle || "OPERATIONAL FIELD ESSAY")
                          .replace(/^Description:\s*/i, "")
                          .toUpperCase()}
                      </div>
                      <h3 className="font-display text-2xl lg:text-3xl text-[#f1ecdf] group-hover:text-[#c9a961] transition-colors leading-tight mb-3">
                        {story.title}
                      </h3>
                      {story.paragraphs?.[0] && (
                        <p className="text-sm text-[#bdb6a5] leading-relaxed line-clamp-3">
                          {story.paragraphs[0].replace(/^Description:\s*/i, "")}
                        </p>
                      )}
                    </div>
                    <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between font-mono-x text-[10px] tracking-[0.25em]">
                      <span className="text-[#8a8275]">{(story.images || []).length} FRAMES</span>
                      <span className="text-[#c9a961] inline-flex items-center gap-1">
                        OPEN COLLECTION <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal">
            {(fieldStories.length % 3 === 1
              ? fieldStories.slice(1)
              : fieldStories.length % 3 === 2
                ? fieldStories.slice(2)
                : fieldStories
            ).map((story, idx) => {
              const offset =
                fieldStories.length % 3 === 1 ? 2 : fieldStories.length % 3 === 2 ? 3 : 1;
              const displayIdx = idx + offset;
              return (
                <Link
                  key={story.slug}
                  to={`/stories/${story.slug}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                  className="group relative text-left bg-[#141414] border border-white/8 hover:border-[#c9a961]/60 transition-colors overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-black">
                    <img
                      src={media(story.lead)}
                      alt={story.title}
                      loading={idx < 3 ? "eager" : "lazy"}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: "center 22%" }}
                    />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/55 opacity-95 transition" />
                      <div className="absolute top-3 left-3 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] bg-[#0a0a0a]/85 backdrop-blur-sm border border-[#c9a961]/25 px-2.5 py-1">
                        {String(displayIdx).padStart(2, "0")} / COLLECTION
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <h3 className="font-display text-xl lg:text-2xl text-[#f1ecdf] leading-tight tracking-tight">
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
                  </Link>
                );
              }
            )}
          </div>
        </div>
      </section>

      <CustomSectionList placement="stories" />
      <NextLayerBar
        prev={{
          path: "/work",
          title: "Visual Archive & Capabilities",
          subtitle: "DVIDS photos, video, graphics & news"
        }}
        next={{
          path: "/service",
          title: "Service & Field Map",
          subtitle: "Operational footprint & assignment record"
        }}
      />
    </>
  );
};

export default StoriesPage;
