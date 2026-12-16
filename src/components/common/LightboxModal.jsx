import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Info, X, ZoomIn, ZoomOut } from "lucide-react";
import ResponsivePicture from "./ResponsivePicture";
import { media } from "../../data/content";

/**
 * Full-screen darkroom lightbox supporting:
 * - Click-to-zoom (Z shortcut)
 * - Toggleable editorial caption/metadata drawer (I shortcut)
 * - Contact-sheet thumbnail strip
 * - Escape close, ArrowLeft/ArrowRight navigation, and touch swipe gestures
 */
const LightboxModal = ({ items, index, onClose, onIndexChange, footerNote }) => {
  const isOpen = Boolean(items && items.length > 0 && index !== null && index >= 0 && items[index]);
  const [zoomed, setZoomed] = useState(false);
  const [showInfo, setShowInfo] = useState(true);

  useEffect(() => {
    setZoomed(false);
  }, [index]);

  const next = useCallback(() => {
    if (isOpen) onIndexChange((index + 1) % items.length);
  }, [isOpen, index, items, onIndexChange]);

  const prev = useCallback(() => {
    if (isOpen) onIndexChange((index - 1 + items.length) % items.length);
  }, [isOpen, index, items, onIndexChange]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (zoomed) setZoomed(false);
        else onClose();
      } else if (e.key === "ArrowRight") {
        next();
      } else if (e.key === "ArrowLeft") {
        prev();
      } else if (e.key === "i" || e.key === "I") {
        setShowInfo((v) => !v);
      } else if (e.key === "z" || e.key === "Z") {
        setZoomed((v) => !v);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, next, prev, onClose, zoomed]);

  useEffect(() => {
    if (!isOpen || zoomed) return undefined;
    let startX = 0;
    let startY = 0;
    const onTouchStart = (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };
    const onTouchEnd = (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) next();
        else prev();
      }
    };
    document.addEventListener("touchstart", onTouchStart);
    document.addEventListener("touchend", onTouchEnd);
    return () => {
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchend", onTouchEnd);
    };
  }, [isOpen, zoomed, next, prev]);

  if (!isOpen) return null;

  const item = items[index];
  const hasInfo = Boolean(
    item.title || item.caption || item.dvidsUrl || item.dateLabel || item.location || item.unit
  );
  const dvidsLabel =
    item.type === "video"
      ? "WATCH ON DVIDS"
      : item.type === "news"
      ? "READ ON DVIDS"
      : item.type === "graphic"
      ? "OPEN GRAPHIC ON DVIDS"
      : "VIEW ON DVIDS";

  return (
    <div
      className="lb-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
    >
      {/* Top darkroom bar */}
      <div
        className="px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between font-mono-x text-[10px] tracking-[0.22em] text-[#8a8275] z-10 border-b border-white/5 bg-black/75 backdrop-blur-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-[#c9a961] shrink-0">
            {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          {(footerNote || item.title) && (
            <span className="hidden sm:inline truncate text-[#bdb6a5]">
              · {footerNote || item.title}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className={`w-9 h-9 grid place-items-center border transition ${
              zoomed
                ? "border-[#c9a961] text-[#c9a961] bg-[#c9a961]/10"
                : "border-white/15 hover:border-[#c9a961] hover:text-[#c9a961]"
            }`}
            aria-label={zoomed ? "Zoom out" : "Zoom in (Z)"}
            title="Toggle zoom (Z)"
          >
            {zoomed ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
          </button>

          {hasInfo && (
            <button
              type="button"
              onClick={() => setShowInfo((v) => !v)}
              className={`w-9 h-9 grid place-items-center border transition ${
                showInfo
                  ? "border-[#c9a961] text-[#c9a961] bg-[#c9a961]/10"
                  : "border-white/15 hover:border-[#c9a961] hover:text-[#c9a961]"
              }`}
              aria-label={showInfo ? "Hide caption info (I)" : "Show caption info (I)"}
              aria-pressed={showInfo}
              title="Toggle info (I)"
            >
              <Info size={15} />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 grid place-items-center border border-white/15 hover:border-[#c9a961] hover:text-[#c9a961] transition"
            aria-label="Close photo viewer"
            title="Close (Esc)"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Main image stage */}
      <div
        className={`relative flex-1 min-h-0 flex items-center justify-center px-3 sm:px-14 py-4 overflow-auto`}
        onClick={(e) => {
          e.stopPropagation();
          setZoomed((z) => !z);
        }}
      >
        <div
          className={`transition-transform duration-300 ease-out flex items-center justify-center ${
            zoomed ? "scale-[1.55] cursor-zoom-out" : "cursor-zoom-in max-h-full max-w-full"
          }`}
        >
          <ResponsivePicture
            key={item.src}
            src={item.src}
            alt={item.title || item.caption || "Portfolio photograph"}
            sizes="92vw"
            loading="eager"
            className={`object-contain shadow-2xl shadow-black/80 ${
              showInfo ? "max-h-[62vh]" : "max-h-[78vh]"
            } max-w-[92vw]`}
          />
        </div>

        {items.length > 1 && !zoomed && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="hidden sm:grid absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 w-11 h-11 place-items-center border border-white/15 bg-black/60 hover:border-[#c9a961] hover:text-[#c9a961] transition z-10"
              aria-label="Previous frame"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="hidden sm:grid absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 w-11 h-11 place-items-center border border-white/15 bg-black/60 hover:border-[#c9a961] hover:text-[#c9a961] transition z-10"
              aria-label="Next frame"
            >
              <ChevronRight size={19} />
            </button>
          </>
        )}
      </div>

      {/* Collapsible metadata bar + contact-sheet scrubber */}
      <div
        className="border-t border-white/10 bg-[#080808]/95 px-4 sm:px-6 lg:px-10 py-3.5 max-w-[1500px] mx-auto w-full text-[#bdb6a5]"
        onClick={(e) => e.stopPropagation()}
      >
        {showInfo && hasInfo && (
          <div className="mb-3 max-h-[18vh] overflow-y-auto pr-1">
            {item.title && (
              <div className="font-display text-lg lg:text-xl text-[#f1ecdf] leading-snug mb-1">
                {item.title}
              </div>
            )}
            {(item.dateLabel || item.location || item.unit || item.photoCredit) && (
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275] mb-2">
                {item.dateLabel && <span>{item.dateLabel.toUpperCase()}</span>}
                {item.location && <span>{item.location.toUpperCase()}</span>}
                {item.unit && <span>{item.unit.toUpperCase()}</span>}
                {item.photoCredit && (
                  <span className="text-[#c9a961]">{item.photoCredit.toUpperCase()}</span>
                )}
              </div>
            )}
            {item.caption && (
              <p className="text-[13px] leading-relaxed max-w-4xl">{item.caption}</p>
            )}
            {item.dvidsUrl && (
              <a
                href={item.dvidsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2.5 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] hover:text-[#d8b86b] border-b border-[#c9a961]/40 pb-0.5"
              >
                {dvidsLabel} <ExternalLink size={11} />
              </a>
            )}
          </div>
        )}

        {items.length > 1 && items.length <= 24 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {items.map((thumb, idx) => (
              <button
                key={`${thumb.src}-${idx}`}
                type="button"
                onClick={() => onIndexChange(idx)}
                aria-label={`Jump to frame ${idx + 1}`}
                className={`relative w-11 h-8 shrink-0 overflow-hidden border transition-all ${
                  idx === index
                    ? "border-[#c9a961] opacity-100 ring-1 ring-[#c9a961]"
                    : "border-white/15 opacity-45 hover:opacity-90"
                }`}
              >
                <img
                  src={media(thumb.src)}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LightboxModal;
