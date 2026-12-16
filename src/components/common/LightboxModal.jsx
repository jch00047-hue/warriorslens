import React, { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import ResponsivePicture from "./ResponsivePicture";

/**
 * Shared full-screen lightbox supporting Escape close, ArrowLeft/ArrowRight
 * navigation, touch swipe gestures, and DVIDS / caption metadata.
 */
const LightboxModal = ({ items, index, onClose, onIndexChange, footerNote }) => {
  const isOpen = Boolean(items && items.length > 0 && index !== null && index >= 0 && items[index]);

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
        onClose();
      } else if (e.key === "ArrowRight") {
        next();
      } else if (e.key === "ArrowLeft") {
        prev();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, next, prev, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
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
  }, [isOpen, next, prev]);

  if (!isOpen) return null;

  const item = items[index];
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
      <div
        className="absolute top-0 inset-x-0 px-6 lg:px-10 py-5 flex items-center justify-between font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-[#c9a961]">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          {footerNote ? ` · ${footerNote}` : ""}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-10 h-10 grid place-items-center border border-white/15 hover:border-[#c9a961] hover:text-[#c9a961] transition"
          aria-label="Close photo viewer"
        >
          <X size={18} />
        </button>
      </div>

      <div className="lb-img-wrap" onClick={(e) => e.stopPropagation()}>
        <ResponsivePicture
          key={item.src}
          src={item.src}
          alt={item.title || item.caption || "Portfolio photograph"}
          sizes="90vw"
          loading="eager"
          className="lb-img"
        />
      </div>

      {(item.title || item.caption || item.dvidsUrl || item.dateLabel || item.location || item.unit) && (
        <div
          className="px-6 lg:px-10 pb-8 pt-4 max-w-[1500px] mx-auto w-full text-[#bdb6a5]"
          onClick={(e) => e.stopPropagation()}
        >
          {item.title && (
            <div className="font-display text-xl lg:text-2xl text-[#f1ecdf] mb-2 leading-snug">
              {item.title}
            </div>
          )}
          {(item.dateLabel || item.location || item.unit || item.photoCredit) && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono-x text-[10px] tracking-[0.22em] text-[#8a8275] mb-3">
              {item.dateLabel && <span>{item.dateLabel.toUpperCase()}</span>}
              {item.location && <span>{item.location.toUpperCase()}</span>}
              {item.unit && <span>{item.unit.toUpperCase()}</span>}
              {item.photoCredit && <span className="text-[#c9a961]">{item.photoCredit.toUpperCase()}</span>}
            </div>
          )}
          {item.caption && <p className="text-[13.5px] leading-relaxed max-w-3xl">{item.caption}</p>}
          {item.dvidsUrl && (
            <a
              href={item.dvidsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961] hover:text-[#d8b86b] border-b border-[#c9a961]/40 hover:border-[#c9a961] pb-1"
            >
              {dvidsLabel} <ExternalLink size={11} />
            </a>
          )}
        </div>
      )}

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 w-12 h-12 lg:w-14 lg:h-14 grid place-items-center border border-white/15 bg-black/40 hover:border-[#c9a961] hover:text-[#c9a961] transition z-10"
            aria-label="Previous frame"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 w-12 h-12 lg:w-14 lg:h-14 grid place-items-center border border-white/15 bg-black/40 hover:border-[#c9a961] hover:text-[#c9a961] transition z-10"
            aria-label="Next frame"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
};

export default LightboxModal;
