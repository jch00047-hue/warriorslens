import React from "react";
import { useContent } from "../data/ContentProvider";
import CollapsibleSection from "./common/CollapsibleSection";

const Experience = ({ defaultOpen = false }) => {
  const { experience } = useContent();
  const num = "02";
  const entries = experience?.entries || [];

  const preview = (
    <div className="grid sm:grid-cols-2 gap-3">
      {entries.slice(0, 2).map((item, idx) => (
        <div
          key={`${item.year}-${idx}`}
          className="border border-white/10 bg-[#0e0e0e] hover:border-[#c9a961]/50 transition-colors p-4"
        >
          <div className="flex items-baseline justify-between gap-3 mb-1">
            <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
              {item.year}
            </span>
            <span className="font-mono-x text-[9px] tracking-[0.25em] text-[#8a8275] truncate">
              {String(item.location || "").toUpperCase()}
            </span>
          </div>
          <div className="font-display text-[15px] lg:text-base text-[#f1ecdf] leading-snug tracking-tight">
            {item.role}
          </div>
          <div className="text-[#8a8275] text-[11.5px] leading-snug mt-1">{item.org}</div>
        </div>
      ))}
    </div>
  );

  return (
    <CollapsibleSection
      targetId="experience"
      eyebrow={`${num} / Deployment Record`}
      defaultOpen={defaultOpen}
      title="Service history."
      subtitle="Thirteen years across military police, multimedia, and public affairs — from Fort Polk patrols to Combat Camera Team Lead and brigade Public Affairs."
      meta={`${entries.length} postings`}
      preview={preview}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 pb-12 lg:pb-16">
        <ol className="grid md:grid-cols-2 auto-rows-fr gap-px bg-white/8 border border-white/8 reveal">
          {entries.map((item, idx) => (
            <li
              key={`${item.year}-${idx}`}
              className="bg-[#0a0a0a] hover:bg-[#111] transition-colors p-4 lg:p-5 group flex flex-col"
            >
              <div className="flex items-baseline justify-between gap-3 mb-1.5">
                <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
                  {item.year}
                </span>
                <span className="font-mono-x text-[9px] tracking-[0.25em] text-[#8a8275] truncate">
                  {String(item.location || "").toUpperCase()}
                </span>
              </div>
              <h3 className="font-display text-base lg:text-lg text-[#f1ecdf] tracking-tight leading-snug">
                {item.role}
              </h3>
              <div className="mt-0.5 mb-2 text-[#8a8275] text-[12px] leading-snug">{item.org}</div>
              <p
                className="text-[#bdb6a5] leading-snug text-[12.5px] overflow-hidden"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical"
                }}
              >
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </CollapsibleSection>
  );
};

export default Experience;
