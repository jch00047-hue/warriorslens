import React, { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, Camera, MapPin } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media } from "../data/content";
import { WORLD_MAP_PATH } from "../data/worldMapPath";

const REGIONS = {
  MENA: { label: "MENA", viewBox: "540 105 175 130" },
  "N. AMERICA": { label: "N. AMERICA", viewBox: "110 65 250 165" },
  WORLD: { label: "WORLD", viewBox: "0 0 1000 500" }
};

const projectCoords = (lat, lon) => ({
  x: ((lon + 180) / 360) * 1000,
  y: ((90 - lat) / 180) * 500
});

const FieldMap = () => {
  const { map, work } = useContent();
  const waypoints = useMemo(() => map?.waypoints || [], [map?.waypoints]);
  const defaultKey = useMemo(() => {
    const current = waypoints.find((w) => w.current);
    return current?.key || waypoints[0]?.key || "bliss";
  }, [waypoints]);

  const [activeKey, setActiveKey] = useState(defaultKey);
  const [region, setRegion] = useState("N. AMERICA");
  const [viewBox, setViewBox] = useState(REGIONS["N. AMERICA"].viewBox);
  const animRef = useRef(null);

  useEffect(() => {
    if (!waypoints.some((w) => w.key === activeKey)) {
      setActiveKey(defaultKey);
    }
  }, [waypoints, activeKey, defaultKey]);

  useEffect(() => {
    const target = REGIONS[region].viewBox.split(" ").map(Number);
    const start = viewBox.split(" ").map(Number);
    if (start.every((v, idx) => v === target[idx])) return undefined;

    const startTime = performance.now();
    cancelAnimationFrame(animRef.current);

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / 700);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = start.map((v, idx) => v + (target[idx] - v) * eased);
      setViewBox(next.map((v) => v.toFixed(2)).join(" "));
      if (progress < 1) animRef.current = requestAnimationFrame(step);
    };

    animRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region]);

  const selected = useMemo(
    () => waypoints.find((w) => w.key === activeKey) || waypoints[0],
    [waypoints, activeKey]
  );

  const locationPhotos = useMemo(() => {
    if (!selected) return [];
    const primary = selected.label.split(/[/,]/)[0].trim().toLowerCase();
    const secondary = selected.label.split("/").pop().trim().toLowerCase();
    return (work?.projects || [])
      .filter(
        (p) =>
          p.type === "image" &&
          p.location &&
          (p.location.toLowerCase().includes(primary) ||
            p.location.toLowerCase().includes(secondary) ||
            (selected.key === "border" && p.location.toLowerCase().includes("border")))
      )
      .slice(0, 4);
  }, [selected, work?.projects]);

  if (!waypoints.length || !selected) return null;

  const currentWidth = parseFloat(viewBox.split(" ")[2]) || 1000;
  const zoomFactor = 1000 / currentWidth;
  const rBase = Math.max(1.6, 3.2 / zoomFactor);
  const rActive = Math.max(2.2, 4.5 / zoomFactor);
  const rPulse = Math.max(2.4, 5 / zoomFactor);
  const fontSize = Math.max(5, 9 / zoomFactor);
  const labelOffset = Math.max(5, 8 / zoomFactor);

  const titleWords = String(map?.title || "Where the work was made.").split(" ");
  const tail = titleWords.pop();
  const head = titleWords.join(" ");

  return (
    <section
      id="map"
      aria-labelledby="map-heading"
      className="relative py-16 lg:py-24 bg-[#0a0a0a] border-t border-white/5"
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-12 reveal">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961]">
                {String(map?.eyebrow || "FIELD MAP / OPERATIONAL FOOTPRINT").toUpperCase()}
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
            <h2
              id="map-heading"
              className="font-display text-5xl lg:text-7xl leading-[0.92] tracking-tight text-[#f1ecdf]"
            >
              {head} <span className="italic font-light text-[#c9a961]">{tail}</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-6">
            <p className="text-[#bdb6a5] leading-relaxed text-[15px]">{map?.intro}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 reveal">
          <div className="lg:col-span-8 relative bg-[#000000] border border-white/8 p-3 lg:p-5">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] mr-1">
                REGION
              </span>
              {Object.keys(REGIONS).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRegion(key)}
                  className={`font-mono-x text-[10px] tracking-[0.25em] px-3 h-8 border transition-colors ${
                    region === key
                      ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                      : "text-[#bdb6a5] border-white/15 hover:border-[#c9a961] hover:text-[#c9a961]"
                  }`}
                >
                  [ {REGIONS[key].label} ]
                </button>
              ))}
            </div>

            <svg
              viewBox={viewBox}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block min-h-[280px] sm:min-h-[360px] bg-[#000000]"
              role="img"
              aria-label="World map showing operational locations"
            >
              <defs>
                <pattern id="dot-grid" width="6" height="6" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="0.6" fill="#15130f" />
                </pattern>
              </defs>
              <rect x="-200" y="-200" width="1400" height="900" fill="#000000" />
              <rect x="-200" y="-200" width="1400" height="900" fill="url(#dot-grid)" />
              <g fill="#1c1a14" stroke="#3a3526" strokeWidth="0.4" strokeLinejoin="round">
                <path d={WORLD_MAP_PATH} />
              </g>
              <g fill="none" stroke="#23201a" strokeWidth="0.3" opacity="0.5">
                {[0, 1, 2, 3].map((idx) => (
                  <line
                    key={`h${idx}`}
                    x1="0"
                    x2="1000"
                    y1={125 + 83.3 * idx}
                    y2={125 + 83.3 * idx}
                  />
                ))}
                {[0, 1, 2, 3, 4, 5].map((idx) => (
                  <line
                    key={`v${idx}`}
                    x1={166.6 + 138.9 * idx}
                    x2={166.6 + 138.9 * idx}
                    y1="0"
                    y2="500"
                  />
                ))}
              </g>

              {waypoints.map((wp) => {
                const { x, y } = projectCoords(wp.lat, wp.lon);
                const isActive = wp.key === selected.key;
                return (
                  <g
                    key={wp.key}
                    className={`map-pin ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveKey(wp.key)}
                    onMouseEnter={() => setActiveKey(wp.key)}
                    role="button"
                    tabIndex={0}
                    aria-label={wp.label}
                  >
                    {isActive && (
                      <circle
                        cx={x}
                        cy={y}
                        r={rPulse}
                        fill="none"
                        stroke="#c9a961"
                        strokeWidth={Math.max(0.4, 1 / zoomFactor)}
                        className="map-pin-pulse"
                      />
                    )}
                    <circle cx={x} cy={y} r={isActive ? rActive : rBase} fill="#c9a961" />
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? 0.45 * rBase : 0.32 * rBase}
                      fill="#000000"
                    />
                    {(isActive || wp.current) && (
                      <text
                        x={x + labelOffset}
                        y={y + 0.4 * labelOffset}
                        fontSize={fontSize}
                        fontFamily="JetBrains Mono, monospace"
                        fill="#c9a961"
                        style={{
                          letterSpacing: "0.1em",
                          paintOrder: "stroke",
                          stroke: "#000000",
                          strokeWidth: Math.max(0.5, 1.5 / zoomFactor)
                        }}
                      >
                        {wp.label.split("/")[0].trim().toUpperCase()}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-mono-x tracking-[0.2em] text-[#8a8275]">
              {waypoints.map((wp) => (
                <button
                  key={wp.key}
                  type="button"
                  onClick={() => setActiveKey(wp.key)}
                  className={`px-2 py-1 border transition-colors ${
                    wp.key === selected.key
                      ? "border-[#c9a961] text-[#c9a961]"
                      : "border-white/10 hover:border-[#c9a961]/50 hover:text-[#c9a961]"
                  }`}
                >
                  {wp.label.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#141414] border border-white/8 p-7 lg:p-8 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={14} className="text-[#c9a961]" />
              <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#c9a961]">
                {selected.current ? "CURRENT POSTING" : "WAYPOINT"}
              </span>
            </div>
            <h3 className="font-display text-3xl lg:text-4xl text-[#f1ecdf] leading-tight mb-2">
              {selected.label}
            </h3>
            <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] mb-6 flex items-center gap-2">
              <Calendar size={11} />
              <span>{selected.years}</span>
            </div>
            <div className="space-y-4 flex-1">
              <div>
                <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] mb-1">
                  OPERATION / EXERCISE
                </div>
                <div className="text-[#e9e3d6] text-sm">{selected.ops}</div>
              </div>
              <div>
                <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] mb-1">
                  ROLE
                </div>
                <div className="text-[#e9e3d6] text-sm">{selected.role}</div>
              </div>
            </div>

            {locationPhotos.length > 0 && (
              <div className="mt-6 pt-5 border-t border-white/8">
                <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] mb-3 flex items-center gap-2">
                  <Camera size={11} /> IMAGERY FROM THIS LOCATION
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {locationPhotos.map((photo) => (
                    <a
                      key={photo.id}
                      href={photo.dvidsUrl || "#work"}
                      target={photo.dvidsUrl ? "_blank" : undefined}
                      rel={photo.dvidsUrl ? "noopener noreferrer" : undefined}
                      className="relative aspect-[4/3] overflow-hidden border border-white/8 hover:border-[#c9a961]/60 transition-colors"
                    >
                      <img
                        src={media(photo.src)}
                        alt={photo.title || "DVIDS photograph"}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FieldMap;
