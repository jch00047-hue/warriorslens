import React from "react";
import { useContent } from "../data/ContentProvider";
import CollapsibleSection from "./common/CollapsibleSection";

const ExperienceGrid = ({ entries }) => {
  const lead = entries[0];
  const rest = entries.slice(1);
  const needsLeadFull = entries.length % 2 === 1 && lead;
  const gridItems = needsLeadFull ? rest : entries;

  return (
    <ol className="grid md:grid-cols-2 auto-rows-fr gap-px bg-white/8 border border-white/8 reveal">
      {needsLeadFull && (
        <li className="md:col-span-2 bg-[#0e0e0e] border-l-2 border-l-[#c9a961] p-6 lg:p-7 flex flex-col">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
            <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
              CURRENT ASSIGNMENT · {lead.year}
            </span>
            <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
              {String(lead.location || "").toUpperCase()}
            </span>
          </div>
          <h3 className="font-display text-2xl lg:text-3xl text-[#f1ecdf] tracking-tight leading-snug">
            {lead.role}
          </h3>
          <div className="mt-1 mb-3 text-[#c9a961] font-mono-x text-[11px] tracking-[0.18em]">
            {lead.org.toUpperCase()}
          </div>
          <p className="text-[#bdb6a5] leading-relaxed text-[14px] max-w-3xl">{lead.body}</p>
        </li>
      )}

      {gridItems.map((item, idx) => (
        <li
          key={`${item.year}-${idx}`}
          className="bg-[#0a0a0a] hover:bg-[#111] transition-colors p-5 lg:p-6 group flex flex-col"
        >
          <div className="flex items-baseline justify-between gap-3 mb-2">
            <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
              {item.year}
            </span>
            <span className="font-mono-x text-[9px] tracking-[0.25em] text-[#8a8275] truncate">
              {String(item.location || "").toUpperCase()}
            </span>
          </div>
          <h3 className="font-display text-lg lg:text-xl text-[#f1ecdf] tracking-tight leading-snug">
            {item.role}
          </h3>
          <div className="mt-1 mb-2.5 text-[#8a8275] text-[12px] leading-snug">{item.org}</div>
          <p className="text-[#bdb6a5] leading-relaxed text-[13px]">{item.body}</p>
        </li>
      ))}
    </ol>
  );
};

const Experience = ({ defaultOpen = false, alwaysOpen = false }) => {
  const { experience } = useContent();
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

  if (alwaysOpen) {
    return (
      <section id="experience" className="relative py-16 lg:py-20 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 reveal">
            <div>
              <div className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961] mb-3">
                DEPLOYMENT RECORD · {entries.length} POSTINGS
              </div>
              <h2 className="font-display text-4xl lg:text-5xl text-[#f1ecdf] tracking-tight leading-[0.95]">
                Service <span className="italic font-light text-[#c9a961]">history.</span>
              </h2>
            </div>
            <p className="text-[#bdb6a5] text-[14.5px] leading-relaxed max-w-xl">
              Thirteen years across military police, multimedia, and public affairs — from Fort Polk patrols to Combat Camera Team Lead and brigade Public Affairs.
            </p>
          </div>
          <ExperienceGrid entries={entries} />
        </div>
      </section>
    );
  }

  return (
    <CollapsibleSection
      targetId="experience"
      eyebrow="02 / Deployment Record"
      defaultOpen={defaultOpen}
      title="Service history."
      subtitle="Thirteen years across military police, multimedia, and public affairs — from Fort Polk patrols to Combat Camera Team Lead and brigade Public Affairs."
      meta={`${entries.length} postings`}
      preview={preview}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 pb-12 lg:pb-16">
        <ExperienceGrid entries={entries} />
      </div>
    </CollapsibleSection>
  );
};

export default Experience;
