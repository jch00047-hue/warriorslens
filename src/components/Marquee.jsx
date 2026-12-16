import React from "react";
import { useContent } from "../data/ContentProvider";

const Marquee = () => {
  const { marquee } = useContent();
  const list = marquee?.items || [];
  if (!list.length) return null;

  const doubled = [...list, ...list];
  return (
    <section className="border-y border-white/5 bg-[#0a0a0a] overflow-hidden py-6">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-12 mx-12 font-display tracking-[0.3em] text-[#5a5446] text-lg"
          >
            <span>{item}</span>
            <span className="text-[#c9a961]">✕</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Marquee;
