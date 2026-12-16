import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDownRight, Crosshair } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { media } from "../data/content";

const AnimatedStat = ({ value, label }) => {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const animatedRef = useRef(false);

  useEffect(() => {
    const match = String(value).match(/^([0-9]+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return undefined;
    }
    const target = parseInt(match[1], 10);
    const suffix = match[2] || "";
    setDisplay(`0${suffix}`);

    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setDisplay(value);
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;
            const duration = 1400;
            const start = performance.now();
            const step = (now) => {
              const t = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - t, 3);
              setDisplay(`${Math.round(target * eased)}${suffix}`);
              if (t < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="py-5 lg:py-6 px-4 sm:px-5">
      <div className="font-display text-2xl lg:text-3xl text-[#f1ecdf] tabular-nums">{display}</div>
      <div className="font-mono-x text-[10px] tracking-[0.22em] text-[#8a8275] mt-1">
        {label.toUpperCase()}
      </div>
    </div>
  );
};

const Hero = () => {
  const { site, hero } = useContent();
  const navigate = useNavigate();
  const go = (id, fallbackRoute) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (fallbackRoute) {
      navigate(fallbackRoute);
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const frames = useMemo(() => {
    const visible = (hero.frames || []).filter((f) => !f.hidden && f.src);
    if (visible.length) return visible;
    return [{ id: "fallback", src: hero.image, title: "", location: "", year: "", focal: "center" }];
  }, [hero.frames, hero.image]);

  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (index >= frames.length) setIndex(0);
  }, [frames.length, index]);

  useEffect(() => {
    const startTimer = () => {
      timerRef.current = setInterval(() => {
        if (!document.hidden) setIndex((i) => (i + 1) % frames.length);
      }, 5500);
    };
    startTimer();
    const onVis = () => {
      if (document.hidden) clearInterval(timerRef.current);
      else {
        clearInterval(timerRef.current);
        startTimer();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearInterval(timerRef.current);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [frames.length]);

  const current = frames[index] || frames[0];

  return (
    <section id="top" className="relative w-full min-h-screen overflow-hidden">
      {/* Rotating Ken Burns backdrop */}
      <div className="absolute inset-0">
        {frames.map((frame, idx) => (
          <img
            key={frame.src}
            src={media(frame.src)}
            alt={frame.title || "Combat photography"}
            data-hero-reel="1"
            className={`absolute inset-0 w-full h-full object-cover pointer-events-none select-none transition-opacity duration-[1800ms] ease-out ${
              idx === index ? "opacity-100 hero-kenburns" : "opacity-0"
            }`}
            style={{
              animationPlayState: idx === index ? "running" : "paused",
              objectPosition: frame.focal || "center",
              transformOrigin: frame.focal || "center"
            }}
            loading={idx === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/40 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(0,0,0,0.7)_100%)]" />
      </div>

      {/* Frame switcher — z-20 so headline never blocks clicks */}
      {frames.length > 1 && (
        <div className="absolute right-6 lg:right-10 top-44 lg:top-48 z-20 hidden md:flex flex-col items-end gap-3 text-right max-w-sm pointer-events-none">
          <div className="font-mono-x text-[10px] tracking-[0.3em] text-[#c9a961]">
            NOW SHOWING / {String(index + 1).padStart(2, "0")} OF{" "}
            {String(frames.length).padStart(2, "0")}
          </div>
          <div className="font-display text-sm text-[#f1ecdf] leading-snug">{current.title}</div>
          <div className="font-mono-x text-[10px] tracking-[0.2em] text-[#8a8275]">
            {current.location}
            {current.location && current.year ? " • " : ""}
            {current.year}
          </div>
          <div className="flex gap-1.5 mt-1 pointer-events-auto">
            {frames.map((f, idx) => (
              <button
                key={f.id || idx}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Show frame ${idx + 1}`}
                className={`h-[3px] transition-all ${
                  idx === index ? "w-7 bg-[#c9a961]" : "w-3 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Top meta strip */}
      <div className="relative z-10 pt-28 lg:pt-32">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 flex items-center justify-between font-mono-x text-[11px] tracking-[0.25em] text-[#bdb6a5]">
          <div className="flex items-center gap-2">
            <Crosshair size={14} className="text-[#c9a961]" />
            <span>{site.heroBannerLeft || "FORT BLISS, TX — 5TH ARMD BDE."}</span>
          </div>
          <div className="hidden md:block">{site.heroBannerCenter || "PORTFOLIO — VOL. 01"}</div>
          <div>{site.heroBannerRight || "IN SERVICE SINCE 2013"}</div>
        </div>
      </div>

      {/* Main hero typography & CTAs */}
      <div className="relative z-10 max-w-[1500px] mx-auto px-6 lg:px-10 pt-16 lg:pt-24 pb-16 pointer-events-none">
        <div className="font-mono-x text-[11px] tracking-[0.3em] text-[#c9a961] mb-6 flex items-center gap-3">
          <span>{hero.kickerPrefix || "WARRIOR’S LENS"}</span>
          <span className="text-[#c9a961]/50">/</span>
          <span>
            {site.rank} • {site.branch} • {hero.kickerSuffix || "COMBAT CAMERA"}
          </span>
        </div>

        <h1 className="font-display text-[14vw] sm:text-[11vw] lg:text-[8.5rem] leading-[0.86] tracking-tight text-[#f1ecdf]">
          {hero.firstName || "JULIO"}
          <br />
          <span className="text-[#c9a961] italic font-light">{hero.lastName || "HERNANDEZ."}</span>
        </h1>

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
          <p className="lg:col-span-5 text-[#bdb6a5] text-base lg:text-lg leading-relaxed max-w-xl">
            {hero.lead}
          </p>
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-end sm:justify-end gap-6 pointer-events-auto">
            <button
              type="button"
              onClick={() => go("work", "/work")}
              className="group inline-flex items-center gap-3 font-display tracking-[0.25em] text-sm text-[#0a0a0a] bg-[#c9a961] hover:bg-[#d8b86b] px-7 h-12"
            >
              VIEW THE WORK
              <ArrowDownRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </button>
            <button
              type="button"
              onClick={() => go("contact", "/contact")}
              className="font-display tracking-[0.25em] text-sm text-[#e9e3d6] border border-[#e9e3d6]/40 hover:border-[#c9a961] hover:text-[#c9a961] px-7 h-12"
            >
              REQUEST SUPPORT
            </button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#0a0a0a]/60 backdrop-blur-sm">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-6 divide-x divide-y lg:divide-y-0 divide-white/10">
          {(hero.stats || [])
            .filter((s) => !s.hidden)
            .map((s) => (
              <AnimatedStat key={s.label} value={s.value} label={s.label} />
            ))}
          <div className="hidden lg:block py-6 px-5 col-span-2">
            <div className="font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275]">
              CURRENT POSTING
            </div>
            <div className="font-display text-base text-[#f1ecdf] mt-1">{site.location}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
