import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useContent } from "../../data/ContentProvider";
import { media, paragraphsOf } from "../../data/content";
import LightboxModal from "./LightboxModal";

const CustomSectionList = ({ placement }) => {
  const { customSections } = useContent();
  const [lightbox, setLightbox] = useState({ items: [], index: null, title: "" });

  const items = (customSections?.items || []).filter((c) => c.placement === placement);
  if (!items.length) return null;

  return (
    <>
      {items.map((sec) => {
        const paras = paragraphsOf(sec);
        const gallery = (sec.gallery || []).map((src, i) => ({
          src,
          title: `${sec.title} — Frame ${i + 1}`
        }));
        const isExternal = sec.ctaLink && /^https?:\/\//i.test(sec.ctaLink);

        return (
          <section
            key={sec.slug}
            id={sec.slug}
            className="py-20 lg:py-28 bg-[#0c0c0c] border-t border-white/5"
          >
            <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
              <div className="flex items-center gap-4 mb-10 reveal">
                <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
                  {String(sec.eyebrow || "FEATURE").toUpperCase()}
                </span>
                <span className="h-px flex-1 bg-white/10" />
              </div>

              <div className="grid lg:grid-cols-12 gap-10 items-start reveal">
                <div className={sec.image ? "lg:col-span-6" : "lg:col-span-12"}>
                  <h2 className="font-display text-4xl lg:text-6xl text-[#f1ecdf] leading-[0.95] tracking-tight mb-5">
                    {sec.title}
                  </h2>
                  {sec.summary && (
                    <p className="text-[#c9a961] font-display text-lg lg:text-xl leading-snug mb-6">
                      {sec.summary}
                    </p>
                  )}
                  <div className="space-y-4 text-[#bdb6a5] text-[15.5px] leading-relaxed max-w-2xl">
                    {paras.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  {sec.ctaLabel && sec.ctaLink && (
                    <div className="mt-8">
                      {isExternal ? (
                        <a
                          href={sec.ctaLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-mono-x text-[11px] tracking-[0.25em] px-6 h-11 bg-[#c9a961] hover:bg-[#d8b86b] text-[#0a0a0a]"
                        >
                          {sec.ctaLabel.toUpperCase()} <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <Link
                          to={sec.ctaLink}
                          className="inline-flex items-center gap-2 font-mono-x text-[11px] tracking-[0.25em] px-6 h-11 bg-[#c9a961] hover:bg-[#d8b86b] text-[#0a0a0a]"
                        >
                          {sec.ctaLabel.toUpperCase()} <ArrowUpRight size={14} />
                        </Link>
                      )}
                    </div>
                  )}
                </div>

                {sec.image && (
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden border border-white/10 bg-[#141414]">
                      <img
                        src={media(sec.image)}
                        alt={sec.title}
                        loading="lazy"
                        className="w-full aspect-[16/10] object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>

              {gallery.length > 0 && (
                <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 reveal">
                  {gallery.map((item, idx) => (
                    <button
                      key={`${item.src}-${idx}`}
                      type="button"
                      onClick={() =>
                        setLightbox({ items: gallery, index: idx, title: sec.title.toUpperCase() })
                      }
                      className="cine-card relative aspect-[4/3] overflow-hidden bg-[#141414] border border-white/8 hover:border-[#c9a961]/60"
                    >
                      <img
                        src={media(item.src)}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover cine-img"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      <LightboxModal
        items={lightbox.items}
        index={lightbox.index}
        onClose={() => setLightbox((prev) => ({ ...prev, index: null }))}
        onIndexChange={(idx) => setLightbox((prev) => ({ ...prev, index: idx }))}
        footerNote={lightbox.title}
      />
    </>
  );
};

export default CustomSectionList;
