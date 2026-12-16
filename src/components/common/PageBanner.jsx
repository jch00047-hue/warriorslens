import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const PageBanner = ({ eyebrow, title, accent, lead, meta }) => (
  <section className="relative pt-32 lg:pt-40 pb-14 lg:pb-16 bg-[#0a0a0a] border-b border-white/5">
    <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] hover:text-[#c9a961] transition-colors"
        >
          <ArrowLeft size={12} /> BACK TO OVERVIEW
        </Link>
        {meta && (
          <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] border border-[#c9a961]/40 px-3 py-1">
            {meta.toUpperCase()}
          </span>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7">
          {eyebrow && (
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
                {eyebrow.toUpperCase()}
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
          )}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.92] tracking-tight text-[#f1ecdf]">
            {title}{" "}
            {accent && <span className="italic font-light text-[#c9a961]">{accent}</span>}
          </h1>
        </div>
        {lead && (
          <div className="lg:col-span-5">
            <p className="text-[#bdb6a5] text-[15px] leading-relaxed">{lead}</p>
          </div>
        )}
      </div>
    </div>
  </section>
);

export default PageBanner;
