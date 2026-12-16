import React, { useMemo, useState } from "react";
import { HeartHandshake } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import CollapsibleSection from "./common/CollapsibleSection";
import ResponsivePicture from "./common/ResponsivePicture";
import LightboxModal from "./common/LightboxModal";

const Volunteer = () => {
  const { volunteer, sectionMeta } = useContent();
  const num = sectionMeta?.volunteer?.number || "05";
  const [openIdx, setOpenIdx] = useState(null);

  const allFrames = useMemo(() => {
    const list = [];
    if (volunteer.hero) {
      list.push({
        src: volunteer.hero,
        title: `${volunteer.title || "Creating Smiles"} — Project Cover`,
        location: "Pershing Hill Elementary"
      });
    }
    (volunteer.images || []).forEach((src, i) => {
      list.push({
        src,
        title: `${volunteer.title || "Creating Smiles"} — Frame ${i + 2}`,
        location: "Pershing Hill Elementary"
      });
    });
    return list;
  }, [volunteer.hero, volunteer.images, volunteer.title]);

  if (volunteer?.hidden || !allFrames.length) return null;

  const coverButton = (
    <button
      type="button"
      onClick={() => setOpenIdx(0)}
      className="block w-full cine-card relative overflow-hidden bg-[#141414] aspect-[21/8] mb-3 group"
    >
      <ResponsivePicture
        src={volunteer.hero}
        alt="Creating Smiles — principal-led volunteer rebeautification at Pershing Hill Elementary"
        sizes="(max-width: 1024px) 100vw, 1500px"
        className="absolute inset-0 w-full h-full object-cover cine-img"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
      <div className="absolute bottom-0 inset-x-0 p-4 lg:p-6 flex items-end justify-between">
        <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
          FRAME 01 · PROJECT COVER
        </div>
        <span className="hidden md:inline-flex font-mono-x text-[9px] tracking-[0.2em] text-[#bdb6a5] border border-white/15 group-hover:border-[#c9a961] group-hover:text-[#c9a961] px-3 h-7 items-center">
          VIEW GALLERY
        </span>
      </div>
    </button>
  );

  return (
    <CollapsibleSection
      targetId="volunteer"
      eyebrow={`${num} / ${volunteer.eyebrow || "Featured Project / Off-Duty"}`}
      title={`${volunteer.title || "Creating Smiles"} — Pershing Hill Elementary`}
      subtitle={volunteer.body?.[0]}
      meta={`${allFrames.length} frames`}
      preview={coverButton}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 pb-16 lg:pb-20">
        <div className="flex items-center gap-3 mb-6 reveal">
          <div className="inline-flex items-center gap-2 px-2.5 h-6 border border-[#c9a961]/40 text-[#c9a961] font-mono-x text-[9px] tracking-[0.25em]">
            <HeartHandshake size={11} /> PRO BONO · PARENT VOLUNTEER
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 py-3 border-y border-white/10 mb-6 reveal font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
          {(volunteer.meta || []).map((m) => (
            <span key={m.k}>
              <span className="text-[#c9a961] mr-2">{m.k}</span>
              <span className="text-[#e9e3d6]">{m.v}</span>
            </span>
          ))}
          <span className="ml-auto text-[#c9a961]">{allFrames.length} FRAMES</span>
        </div>

        <div className="reveal">{coverButton}</div>

        <div className="grid grid-cols-3 lg:grid-cols-5 auto-rows-[140px] sm:auto-rows-[170px] lg:auto-rows-[180px] gap-2 lg:gap-3 reveal">
          {(volunteer.images || []).map((src, i) => {
            const span = i === 0 ? "col-span-2 row-span-2" : i === 7 ? "row-span-2" : "";
            return (
              <button
                key={src}
                type="button"
                onClick={() => setOpenIdx(i + 1)}
                className={`cine-card relative overflow-hidden bg-[#141414] ${span}`}
              >
                <ResponsivePicture
                  src={src}
                  alt={`Volunteer photography frame ${i + 2} — Pershing Hill Elementary rebeautification`}
                  sizes="(max-width: 640px) 33vw, (max-width: 1024px) 33vw, 20vw"
                  className="absolute inset-0 w-full h-full object-cover cine-img"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/0 hover:ring-[#c9a961]/60 transition-colors" />
              </button>
            );
          })}
        </div>

        {volunteer.quote && (
          <p className="mt-8 max-w-3xl font-display text-base lg:text-lg leading-snug text-[#bdb6a5] italic reveal">
            <span className="text-[#c9a961]">“</span>
            {volunteer.quote}
            <span className="text-[#c9a961]">”</span>
            {volunteer.quoteAttribution && (
              <span className="ml-3 not-italic font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
                — {volunteer.quoteAttribution}
              </span>
            )}
          </p>
        )}
      </div>

      <LightboxModal
        items={allFrames}
        index={openIdx}
        onClose={() => setOpenIdx(null)}
        onIndexChange={setOpenIdx}
        footerNote="PERSHING HILL ELEMENTARY"
      />
    </CollapsibleSection>
  );
};

export default Volunteer;
