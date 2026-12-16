import React from "react";
import { Briefcase, Film, Target } from "lucide-react";
import { useContent } from "../data/ContentProvider";

const ICONS = [Target, Briefcase, Film];

const Insights = ({ embedded = false }) => {
  const { insights } = useContent();
  const num = "01";
  const campaigns = insights?.campaigns || [];
  const advantage = insights?.advantage;

  if (!campaigns.length) return null;

  return (
    <section
      id="insights"
      className={`relative ${embedded ? "py-12 lg:py-16" : "py-20 lg:py-24"} bg-[#0a0a0a]`}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        {!embedded && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-10 reveal">
              <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">
                {num} / {String(insights?.eyebrow || "IMC STRATEGY & CAMPAIGNS").toUpperCase()}
              </span>
              <span className="hidden sm:inline-block h-px flex-1 bg-white/10" />
              <span className="font-mono-x text-[10px] tracking-[0.28em] text-[#8a8275]">
                WVU GRADUATE STRATEGY
              </span>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 mb-12 reveal">
              <div className="lg:col-span-7">
                <h2 className="font-display text-5xl lg:text-7xl leading-[0.95] tracking-tight text-[#f1ecdf]">
                  Audience research, brand positioning,{" "}
                  <span className="italic font-light text-[#c9a961]">deployed.</span>
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pt-3">
                <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961] mb-3">
                  {String(insights?.kicker || "").toUpperCase()}
                </div>
                <p className="text-[#bdb6a5] leading-relaxed text-[15px]">{insights?.intro}</p>
              </div>
            </div>
          </>
        )}

        {embedded && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 reveal">
            <span className="font-mono-x text-[10px] tracking-[0.28em] text-[#c9a961]">
              {campaigns.length} APPLIED CAMPAIGNS
            </span>
            <span className="hidden sm:inline-block h-px flex-1 bg-white/10" />
            <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
              {String(insights?.kicker || "WVU — IMC").toUpperCase()}
            </span>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-4 lg:gap-5 reveal">
          {campaigns.map((camp, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <article
                key={camp.code}
                className="relative flex flex-col bg-[#141414] border border-white/8 hover:border-[#c9a961]/60 transition-colors p-7 lg:p-8"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">
                    CAMPAIGN {camp.code}
                  </div>
                  <Icon size={16} className="text-[#c9a961]" />
                </div>
                <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] mb-3">
                  {String(camp.course || "").toUpperCase()}
                </div>
                <h3 className="font-display text-2xl lg:text-3xl text-[#f1ecdf] leading-snug mb-4">
                  {camp.title}
                </h3>
                <p className="text-[#bdb6a5] text-[14px] leading-relaxed mb-5">
                  {camp.objective}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {(camp.pillars || []).map((pillar) => (
                    <span
                      key={pillar}
                      className="font-mono-x text-[10px] tracking-[0.2em] text-[#c9a961] border border-[#c9a961]/30 px-2 py-1"
                    >
                      {pillar.toUpperCase()}
                    </span>
                  ))}
                </div>
                <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] mb-2">
                  KEY DELIVERABLES
                </div>
                <ul className="space-y-2 mb-6 flex-1">
                  {(camp.deliverables || []).map((del, dIdx) => (
                    <li key={dIdx} className="text-[#bdb6a5] text-[13.5px] leading-relaxed flex gap-3">
                      <span className="font-mono-x text-[10px] text-[#c9a961] pt-1">
                        {String(dIdx + 1).padStart(2, "0")}
                      </span>
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-5 border-t border-white/8">
                  <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] mb-2">
                    STRATEGIC OUTCOME
                  </div>
                  <p className="text-[#e9e3d6] text-[13.5px] leading-relaxed italic">
                    {camp.outcome}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {advantage && (
          <div className="mt-12 lg:mt-16 pt-10 border-t border-white/10 grid lg:grid-cols-12 gap-8 items-start reveal">
            <div className="lg:col-span-5">
              <div className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961] mb-4">
                POSITIONING STATEMENT
              </div>
              <h3 className="font-display text-4xl lg:text-5xl text-[#f1ecdf] leading-[1.0] tracking-tight">
                {advantage.title.split(" ").slice(0, 2).join(" ")}{" "}
                <span className="italic font-light text-[#c9a961]">
                  {advantage.title.split(" ").slice(2).join(" ")}
                </span>
              </h3>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[#bdb6a5] text-[16px] leading-relaxed mb-5">{advantage.body}</p>
              <p className="text-[#c9a961] font-display text-lg leading-snug">{advantage.cta}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Insights;
