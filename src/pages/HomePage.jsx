import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Camera, Compass, FileText, Layers, MapPin, Newspaper } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media } from "../data/content";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import About from "../components/About";
import PortfolioGallery from "../components/PortfolioGallery";
import Contact from "../components/Contact";
import CustomSectionList from "../components/common/CustomSectionList";
import FindOutMoreTabs from "../components/common/FindOutMoreTabs";

const HomePage = () => {
  const { homeBlocks, stories, work, press, coursework, experience, journal } = useContent();

  const spotlight = stories?.spotlightOffDuty || [];
  const allStories = stories?.items || [];
  const [hoverSlug, setHoverSlug] = useState(null);
  const previewStory =
    allStories.find((s) => s.slug === hoverSlug) || spotlight[0] || allStories[0];

  const layers = [
    {
      num: "01",
      title: "Operational Archive",
      subtitle: `${(work?.projects || []).length} DVIDS frames, video, graphics & capabilities`,
      path: "/work",
      icon: Camera
    },
    {
      num: "02",
      title: "Stories & Off-Duty",
      subtitle: `${(stories?.items || []).length} collections — field essays, LA Chargers 2021 & Pershing Hill`,
      path: "/stories",
      icon: Layers
    },
    {
      num: "03",
      title: "Service & Field Map",
      subtitle: `${(experience?.entries || []).length} assignments & interactive theater footprint`,
      path: "/service",
      icon: MapPin
    },
    {
      num: "04",
      title: "Press & Circulation",
      subtitle: `${(press?.items || []).length} verified media uses with analytics`,
      path: "/press",
      icon: Newspaper
    },
    {
      num: "05",
      title: "WVU IMC & Coursework",
      subtitle: `3 strategy campaigns & ${(coursework?.items || []).length} BS+MS deliverables`,
      path: "/imc",
      icon: Compass
    },
    {
      num: "06",
      title: "Field Notes (Blog)",
      subtitle: `${(journal?.posts || []).length} long-form essays on craft & gear`,
      path: "/notes",
      icon: FileText
    }
  ];

  return (
    <>
      {homeBlocks?.showHero !== false && <Hero />}
      {homeBlocks?.showMarquee !== false && <Marquee />}
      <FindOutMoreTabs
        prompt="FIND OUT MORE"
        subtitle="Jump directly to archive frames, Fort Bliss 2026, LA Chargers 2021, press & blog"
      />
      {homeBlocks?.showAbout !== false && <About />}
      {homeBlocks?.showFeaturedWork !== false && <PortfolioGallery featuredOnly />}

      {/* Off-Duty Spotlight (Chargers 2021 + Pershing Hill) */}
      {homeBlocks?.showOffDutySpotlight !== false && spotlight.length > 0 && (
        <section className="py-20 lg:py-24 bg-[#0c0c0c] border-t border-white/5">
          <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
                    02 / OFF-DUTY &amp; COMMUNITY
                  </span>
                </div>
                <h2 className="font-display text-4xl lg:text-6xl leading-[0.95] text-[#f1ecdf] tracking-tight">
                  Beyond the <span className="italic font-light text-[#c9a961]">uniform.</span>
                </h2>
              </div>
              <Link
                to="/stories"
                onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] hover:text-[#d8b86b] inline-flex items-center gap-2 border-b border-[#c9a961]/40 pb-1 w-fit"
              >
                ALL STORIES &amp; OFF-DUTY ({(stories?.items || []).length}){" "}
                <ArrowUpRight size={12} />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-6 reveal">
              {spotlight.map((item) => (
                <Link
                  key={item.slug}
                  to={`/stories/${item.slug}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                  className="group bg-[#141414] border border-white/10 hover:border-[#c9a961]/60 transition-colors overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={media(item.lead)}
                      alt={item.title}
                      loading="eager"
                      className="w-full h-full object-cover cine-img"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/15 to-black/50" />
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4 max-w-[calc(100%-1.5rem)] font-mono-x text-[9.5px] sm:text-[10px] tracking-[0.2em] text-[#c9a961] bg-[#0a0a0a]/90 backdrop-blur-sm border border-[#c9a961]/30 px-2.5 py-1">
                      {String(item.eyebrow || "OFF-DUTY").toUpperCase()}
                    </div>
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-2xl lg:text-3xl text-[#f1ecdf] group-hover:text-[#c9a961] transition-colors leading-tight">
                        {item.title}
                      </h3>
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
                        OPEN GALLERY <ArrowUpRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Story Index-to-Preview (Documentary portfolio table) */}
      {allStories.length > 0 && (
        <section className="py-16 lg:py-24 bg-[#0a0a0a] border-t border-white/5">
          <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10 reveal">
              <div>
                <div className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961] mb-3">
                  CURATED INDEX · PHOTO ESSAYS &amp; OFF-DUTY
                </div>
                <h2 className="font-display text-4xl lg:text-5xl text-[#f1ecdf] tracking-tight leading-[0.95]">
                  Every story in <span className="italic font-light text-[#c9a961]">sequence.</span>
                </h2>
              </div>
              <Link
                to="/stories"
                onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] hover:text-[#d8b86b] inline-flex items-center gap-2 border-b border-[#c9a961]/40 pb-1"
              >
                VIEW STORIES PAGE ({allStories.length}) <ArrowUpRight size={12} />
              </Link>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start reveal">
              <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
                {allStories.map((story, idx) => {
                  const isActive = previewStory?.slug === story.slug;
                  return (
                    <Link
                      key={story.slug}
                      to={`/stories/${story.slug}`}
                      onMouseEnter={() => setHoverSlug(story.slug)}
                      onFocus={() => setHoverSlug(story.slug)}
                      onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                      className={`group flex items-center justify-between gap-4 py-4 px-2 transition-colors ${
                        isActive ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-mono-x text-[11px] text-[#c9a961] w-6 shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`font-display text-lg lg:text-xl leading-snug truncate transition-colors ${
                              isActive
                                ? "text-[#c9a961]"
                                : "text-[#f1ecdf] group-hover:text-[#c9a961]"
                            }`}
                          >
                            {story.title}
                          </div>
                          <div className="font-mono-x text-[9.5px] tracking-[0.18em] text-[#8a8275] truncate mt-0.5">
                            {String(story.subtitle || story.location || "COLLECTION")
                              .replace(/^Description:\s*/i, "")
                              .toUpperCase()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 shrink-0 font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
                        <span className="hidden sm:inline">
                          {(story.images || []).length} FRAMES
                        </span>
                        <ArrowUpRight
                          size={14}
                          className="text-[#c9a961] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>

              {previewStory && (
                <Link
                  to={`/stories/${previewStory.slug}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                  className="hidden lg:block lg:col-span-5 sticky top-28 bg-[#141414] border border-white/10 hover:border-[#c9a961]/60 transition-colors overflow-hidden"
                >
                  <div className="aspect-[4/3] bg-black overflow-hidden relative">
                    <img
                      src={media(previewStory.lead)}
                      alt={previewStory.title}
                      loading="eager"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: "center 22%" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 font-mono-x text-[9.5px] tracking-[0.22em] text-[#c9a961] bg-[#0a0a0a]/90 border border-[#c9a961]/30 px-2.5 py-1">
                      {(previewStory.images || []).length} FRAMES
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="font-mono-x text-[10px] tracking-[0.22em] text-[#8a8275] mb-2">
                      {String(previewStory.eyebrow || "STORY PREVIEW").toUpperCase()}
                    </div>
                    <h3 className="font-display text-2xl text-[#f1ecdf] leading-snug mb-2">
                      {previewStory.title}
                    </h3>
                    {previewStory.paragraphs?.[0] && (
                      <p className="text-xs text-[#bdb6a5] leading-relaxed line-clamp-2">
                        {previewStory.paragraphs[0]}
                      </p>
                    )}
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Layered Directory */}
      {homeBlocks?.showLayerDirectory !== false && (
        <section className="py-20 lg:py-24 bg-[#0a0a0a] border-t border-white/5">
          <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
            <div className="flex items-center gap-4 mb-12 reveal">
              <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
                03 / EXPLORE PORTFOLIO LAYERS
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 reveal">
              {layers.map((layer) => {
                const Icon = layer.icon;
                return (
                  <Link
                    key={layer.path}
                    to={layer.path}
                    onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                    className="group bg-[#0a0a0a] hover:bg-[#111] transition-colors p-7 lg:p-8 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">
                          LAYER {layer.num}
                        </span>
                        <Icon
                          size={16}
                          className="text-[#5a5446] group-hover:text-[#c9a961] transition-colors"
                        />
                      </div>
                      <h3 className="font-display text-2xl lg:text-3xl text-[#f1ecdf] group-hover:text-[#c9a961] transition-colors leading-tight">
                        {layer.title}
                      </h3>
                      <p className="mt-3 text-sm text-[#bdb6a5] leading-relaxed">
                        {layer.subtitle}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] group-hover:text-[#c9a961]">
                      <span>OPEN LAYER</span>
                      <ArrowUpRight size={13} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <CustomSectionList placement="home" />
      {homeBlocks?.showContact !== false && <Contact />}
    </>
  );
};

export default HomePage;
