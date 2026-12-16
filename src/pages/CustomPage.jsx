import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media, paragraphsOf } from "../data/content";
import PageBanner from "../components/common/PageBanner";
import LightboxModal from "../components/common/LightboxModal";

const CustomPage = () => {
  const { slug } = useParams();
  const { customSections } = useContent();
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const page = (customSections?.items || []).find(
    (c) => c.slug === slug && c.placement === "page"
  );

  if (!page) {
    return (
      <section className="pt-40 pb-32 text-center bg-[#0a0a0a]">
        <div className="max-w-xl mx-auto px-6">
          <div className="font-mono-x text-xs tracking-[0.3em] text-[#c9a961] mb-4">
            PAGE NOT FOUND
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-[#c9a961] text-[#c9a961] px-5 h-10 font-mono-x text-xs tracking-[0.2em]"
          >
            <ArrowLeft size={13} /> BACK TO HOME
          </Link>
        </div>
      </section>
    );
  }

  const gallery = (page.gallery || []).map((src, i) => ({
    src,
    title: `${page.title} — Frame ${i + 1}`
  }));
  const isExternal = page.ctaLink && /^https?:\/\//i.test(page.ctaLink);

  return (
    <>
      <PageBanner
        eyebrow={page.eyebrow || "Custom Page"}
        title={page.title}
        lead={page.summary}
      />

      <section className="py-16 lg:py-24 bg-[#0a0a0a]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          {page.image && (
            <figure className="mb-10 border border-white/10 overflow-hidden bg-black">
              <img
                src={media(page.image)}
                alt={page.title}
                className="w-full max-h-[65vh] object-cover"
              />
            </figure>
          )}

          <div className="space-y-5 text-[#bdb6a5] text-[16px] leading-relaxed max-w-3xl">
            {paragraphsOf(page).map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {page.ctaLabel && page.ctaLink && (
            <div className="mt-8">
              {isExternal ? (
                <a
                  href={page.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono-x text-[11px] tracking-[0.25em] px-6 h-11 bg-[#c9a961] hover:bg-[#d8b86b] text-[#0a0a0a]"
                >
                  {page.ctaLabel.toUpperCase()} <ArrowUpRight size={14} />
                </a>
              ) : (
                <Link
                  to={page.ctaLink}
                  className="inline-flex items-center gap-2 font-mono-x text-[11px] tracking-[0.25em] px-6 h-11 bg-[#c9a961] hover:bg-[#d8b86b] text-[#0a0a0a]"
                >
                  {page.ctaLabel.toUpperCase()} <ArrowUpRight size={14} />
                </Link>
              )}
            </div>
          )}

          {gallery.length > 0 && (
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {gallery.map((item, idx) => (
                <button
                  key={`${item.src}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="cine-card aspect-[4/3] overflow-hidden bg-[#141414] border border-white/8 hover:border-[#c9a961]/60"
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

      <LightboxModal
        items={gallery}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onIndexChange={setLightboxIdx}
        footerNote={page.title.toUpperCase()}
      />
    </>
  );
};

export default CustomPage;
