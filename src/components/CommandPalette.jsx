import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Hash,
  Image as ImageIcon,
  Newspaper,
  Search,
  X
} from "lucide-react";
import { useContent } from "../data/ContentProvider";

const CommandPalette = ({ open, onClose, onOpenPhoto }) => {
  const { nav, work, press, stories, journal } = useContent();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const items = useMemo(
    () => [
      ...(nav || []).map((n) => ({
        type: "nav",
        id: n.id,
        label: n.label,
        sub: `Layer ${n.number} • ${n.path}`,
        haystack: `${n.label} layer page ${n.path}`.toLowerCase(),
        path: n.path
      })),
      ...(stories?.items || []).map((s) => ({
        type: "story",
        id: s.slug,
        label: s.title,
        sub: s.group === "off-duty" ? "Off-Duty / Community Story" : "Field Story",
        haystack: `${s.title} ${s.subtitle || ""} ${s.location || ""} ${s.group}`.toLowerCase(),
        path: `/stories/${s.slug}`
      })),
      ...(journal?.posts || []).map((p) => ({
        type: "post",
        id: p.slug,
        label: p.title,
        sub: `Blog • ${p.date || ""}`,
        haystack: `${p.title} ${p.dek || ""} ${p.category || ""}`.toLowerCase(),
        path: `/notes/${p.slug}`
      })),
      ...(work?.projects || [])
        .filter((p) => p.type === "image" && p.src)
        .map((p) => ({
          type: "photo",
          id: p.id,
          label: p.title,
          sub: [p.location, p.year, p.unit].filter(Boolean).join(" • "),
          haystack: `${p.title || ""} ${p.location || ""} ${p.unit || ""} ${p.caption || ""} ${
            p.year || ""
          }`.toLowerCase(),
          payload: p
        })),
      ...(press?.items || []).map((item) => ({
        type: "press",
        id: item.url,
        label: item.title,
        sub: `${item.publication} • ${item.date || ""}`.trim(),
        haystack: `${item.title} ${item.publication} ${item.summary || ""}`.toLowerCase(),
        payload: item
      }))
    ],
    [nav, stories?.items, journal?.posts, work?.projects, press?.items]
  );

  const results = useMemo(() => {
    if (!open) return [];
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...items.filter((i) => i.type === "nav"),
        ...items.filter((i) => i.type === "story").slice(0, 4),
        ...items.filter((i) => i.type === "photo").slice(0, 4),
        ...items.filter((i) => i.type === "press").slice(0, 4)
      ].slice(0, 18);
    }
    const tokens = q.split(/\s+/);
    return items
      .map((item) => {
        let score = 0;
        for (const t of tokens) {
          if (!item.haystack.includes(t)) return null;
          score += 1;
          if (item.label.toLowerCase().includes(t)) score += 2;
          if (item.label.toLowerCase().startsWith(t)) score += 3;
        }
        return { item, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30)
      .map((r) => r.item);
  }, [query, open, items]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  useEffect(() => {
    const row = listRef.current?.querySelector(`[data-row="${cursor}"]`);
    row?.scrollIntoView?.({ block: "nearest" });
  }, [cursor]);

  if (!open) return null;

  const selectItem = (item) => {
    if (!item) return;
    if (item.type === "nav" || item.type === "story" || item.type === "post") {
      navigate(item.path);
      window.scrollTo({ top: 0, behavior: "auto" });
      onClose();
    } else if (item.type === "photo") {
      onClose();
      onOpenPhoto?.(item.payload);
    } else if (item.type === "press") {
      window.open(item.payload.url, "_blank", "noopener");
      onClose();
    }
  };

  const iconFor = (type) => {
    if (type === "nav") return Hash;
    if (type === "story") return Compass;
    if (type === "post") return BookOpen;
    if (type === "photo") return ImageIcon;
    return Newspaper;
  };

  return (
    <div
      className="cmd-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-5 h-14 border-b border-white/8">
          <Search size={16} className="text-[#c9a961] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setCursor((c) => Math.min(results.length - 1, c + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setCursor((c) => Math.max(0, c - 1));
              } else if (e.key === "Enter") {
                e.preventDefault();
                selectItem(results[cursor]);
              } else if (e.key === "Escape") {
                onClose();
              }
            }}
            placeholder="Jump to layer, Chargers 2021, story, blog post, photo, or press..."
            className="flex-1 bg-transparent outline-none text-[#f1ecdf] placeholder:text-[#5a544a] text-[14px]"
            aria-label="Search"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-[#8a8275] hover:text-[#c9a961]"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <div ref={listRef} className="overflow-y-auto py-1 flex-1">
          {results.length === 0 && (
            <div className="px-5 py-10 text-center text-[#5a544a] font-mono-x text-[11px] tracking-[0.2em]">
              NO RESULTS FOR “{query}”
            </div>
          )}
          {results.map((item, idx) => {
            const active = idx === cursor;
            const Icon = iconFor(item.type);
            return (
              <button
                key={`${item.type}-${item.id}-${idx}`}
                type="button"
                data-row={idx}
                onMouseEnter={() => setCursor(idx)}
                onClick={() => selectItem(item)}
                className={`w-full flex items-center gap-4 px-5 py-3 text-left transition-colors ${
                  active ? "bg-[#1a1a1a]" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 grid place-items-center shrink-0 border ${
                    active ? "border-[#c9a961] text-[#c9a961]" : "border-white/10 text-[#8a8275]"
                  }`}
                >
                  <Icon size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[#f1ecdf] text-[13.5px] truncate">{item.label}</div>
                  {item.sub && (
                    <div className="font-mono-x text-[10px] tracking-[0.18em] text-[#8a8275] truncate mt-0.5">
                      {item.sub.toUpperCase()}
                    </div>
                  )}
                </div>
                {active && <ArrowRight size={14} className="text-[#c9a961] shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="border-t border-white/8 px-5 py-3 flex items-center justify-between font-mono-x text-[10px] tracking-[0.18em] text-[#5a5446]">
          <div className="flex gap-4">
            <span>
              <kbd className="px-1.5 py-0.5 border border-white/10 rounded-sm text-[9px]">↑</kbd>
              <kbd className="px-1.5 py-0.5 border border-white/10 rounded-sm text-[9px] ml-1">
                ↓
              </kbd>{" "}
              NAVIGATE
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 border border-white/10 rounded-sm text-[9px]">⏎</kbd>{" "}
              OPEN
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 border border-white/10 rounded-sm text-[9px]">ESC</kbd>{" "}
              CLOSE
            </span>
          </div>
          <span>{results.length} RESULTS</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
