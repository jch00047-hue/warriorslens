import React from "react";
import { ArrowRight } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import CollapsibleSection from "./common/CollapsibleSection";

const Capabilities = ({ defaultOpen = false }) => {
  const { capabilities } = useContent();
  const num = "02";
  const items = capabilities?.items || [];

  return (
    <CollapsibleSection
      targetId="capabilities"
      eyebrow={`${num} / Capabilities`}
      defaultOpen={defaultOpen}
      title="Visual support, end-to-end."
      subtitle="Photo, video, graphics — shaped by an Integrated Marketing Communications framework so every deliverable aligns with theater themes and command messaging."
      meta={`${items.length} services`}
      className="bg-[#0c0c0c] border-y border-white/5"
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 pb-16 lg:pb-24">
        <div className="grid md:grid-cols-2 gap-px bg-white/10 reveal">
          {items.map((c) => (
            <div
              key={c.code}
              className="group bg-[#0c0c0c] p-8 lg:p-10 hover:bg-[#101010] transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
                  {c.code}
                </div>
                <ArrowRight
                  size={18}
                  className="text-[#5a5446] group-hover:text-[#c9a961] group-hover:translate-x-1 transition-all"
                />
              </div>
              <h3 className="mt-5 font-display text-3xl lg:text-4xl text-[#f1ecdf] tracking-tight">
                {c.title}
              </h3>
              <p className="mt-4 text-[#bdb6a5] leading-relaxed text-[15px] max-w-xl">
                {c.desc}
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-2">
                {(c.items || []).map((item) => (
                  <li
                    key={item}
                    className="font-mono-x text-[11px] tracking-[0.18em] text-[#8a8275]"
                  >
                    <span className="text-[#c9a961] mr-2">—</span>
                    {item.toUpperCase()}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </CollapsibleSection>
  );
};

export default Capabilities;
