import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

const NextLayerBar = ({ prev, next }) => {
  if (!prev && !next) return null;

  return (
    <section className="bg-[#0c0c0c] border-t border-white/10 py-10 lg:py-12">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#8a8275] mb-5">
          CONTINUE EXPLORING
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {prev ? (
            <Link
              to={prev.path}
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
              className="group border border-white/10 hover:border-[#c9a961]/60 bg-[#0a0a0a] p-5 lg:p-6 flex items-center justify-between gap-4 transition-colors"
            >
              <div className="min-w-0">
                <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] mb-1 inline-flex items-center gap-2">
                  <ArrowLeft size={11} className="text-[#c9a961]" /> PREVIOUS LAYER
                </div>
                <div className="font-display text-xl lg:text-2xl text-[#f1ecdf] group-hover:text-[#c9a961] transition-colors truncate">
                  {prev.title}
                </div>
                {prev.subtitle && (
                  <div className="text-xs text-[#8a8275] mt-1 truncate">{prev.subtitle}</div>
                )}
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {next && (
            <Link
              to={next.path}
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
              className="group border border-white/10 hover:border-[#c9a961]/60 bg-[#0a0a0a] p-5 lg:p-6 flex items-center justify-between gap-4 transition-colors text-right sm:text-left"
            >
              <div className="min-w-0 flex-1">
                <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] mb-1">
                  NEXT LAYER
                </div>
                <div className="font-display text-xl lg:text-2xl text-[#f1ecdf] group-hover:text-[#c9a961] transition-colors truncate">
                  {next.title}
                </div>
                {next.subtitle && (
                  <div className="text-xs text-[#8a8275] mt-1 truncate">{next.subtitle}</div>
                )}
              </div>
              <ArrowRight
                size={18}
                className="text-[#c9a961] shrink-0 transition-transform group-hover:translate-x-1"
              />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default NextLayerBar;
