import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Shared collapsible accordion section matching the site's obsidian/gold
 * hairline header pattern and auto-expanding on matching URL hash.
 */
const CollapsibleSection = ({
  targetId,
  eyebrow,
  title,
  subtitle,
  meta,
  preview,
  defaultOpen = false,
  className = "",
  children
}) => {
  const [open, setOpen] = useState(() => {
    if (defaultOpen) return true;
    if (typeof window === "undefined" || !window.location.hash) return false;
    return window.location.hash.replace(/^#/, "") === targetId;
  });

  const sectionRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open || !panelRef.current) return;
    const els = panelRef.current.querySelectorAll(".reveal");
    requestAnimationFrame(() => {
      els.forEach((el) => el.classList.add("in"));
    });
  }, [open]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const onHash = () => {
      if (window.location.hash.replace(/^#/, "") === targetId) {
        setOpen(true);
        requestAnimationFrame(() => {
          sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [targetId]);

  const toggle = useCallback(() => setOpen((prev) => !prev), []);
  const panelId = `${targetId}-panel`;
  const headerId = `${targetId}-header`;

  return (
    <section
      id={targetId}
      ref={sectionRef}
      className={`relative bg-[#0a0a0a] border-t border-white/5 ${className}`}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <button
          type="button"
          id={headerId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
          className="group w-full flex items-center justify-between gap-6 py-7 lg:py-9 text-left transition-colors hover:bg-white/[0.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a961]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
        >
          <div className="min-w-0 flex-1">
            {eyebrow && (
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">
                  {eyebrow.toUpperCase()}
                </span>
                <span className="hidden sm:inline-block h-px w-12 bg-white/10" />
                <span className="font-mono-x text-[9px] tracking-[0.25em] text-[#8a8275]">
                  {open ? "TAP TO COLLAPSE" : "TAP TO EXPAND"}
                </span>
              </div>
            )}
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#f1ecdf] tracking-tight leading-[1.05]">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-2 text-[#bdb6a5] text-[13.5px] leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {meta && (
              <span className="hidden sm:inline-block font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
                {meta}
              </span>
            )}
            <span
              className={`grid place-items-center w-11 h-11 border transition-all duration-300 ${
                open
                  ? "rotate-180 border-[#c9a961] text-[#c9a961]"
                  : "border-white/15 text-[#bdb6a5] group-hover:border-[#c9a961] group-hover:text-[#c9a961]"
              }`}
              aria-hidden="true"
            >
              <ChevronDown size={18} />
            </span>
          </div>
        </button>
      </div>

      {preview && !open && (
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 pb-5 lg:pb-6">{preview}</div>
      )}

      {open && (
        <div
          id={panelId}
          ref={panelRef}
          role="region"
          aria-labelledby={headerId}
          className="collapsible-fade-in"
        >
          {children}
        </div>
      )}
    </section>
  );
};

export default CollapsibleSection;
