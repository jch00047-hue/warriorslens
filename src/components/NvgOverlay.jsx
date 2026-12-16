import React, { useEffect, useRef, useState } from "react";

const pad2 = (n) => String(n).padStart(2, "0");
const zuluTime = () => {
  const d = new Date();
  return `${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}${pad2(d.getUTCSeconds())}Z`;
};

const NvgOverlay = () => {
  const [active, setActive] = useState(false);
  const [zulu, setZulu] = useState("");
  const [mouse, setMouse] = useState({ x: -100, y: -100 });
  const [reducedMotion, setReducedMotion] = useState(false);

  const bufferRef = useRef("");
  const timeoutRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (active && e.key === "Escape") {
        e.preventDefault();
        setActive(false);
        bufferRef.current = "";
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return;
      }
      if (!e.key || e.key.length !== 1) return;
      const ch = e.key.toLowerCase();
      if (ch < "a" || ch > "z") {
        bufferRef.current = "";
        return;
      }
      bufferRef.current = (bufferRef.current + ch).slice(-3);
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        bufferRef.current = "";
      }, 1200);
      if (bufferRef.current === "nvg") {
        bufferRef.current = "";
        setActive((prev) => !prev);
      }
    };

    const onToggle = () => setActive((prev) => !prev);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("wl:nvg-toggle", onToggle);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wl:nvg-toggle", onToggle);
      clearTimeout(timeoutRef.current);
    };
  }, [active]);

  useEffect(() => {
    document.body.classList.toggle("nvg-on", active);
    return () => document.body.classList.remove("nvg-on");
  }, [active]);

  useEffect(() => {
    if (!active) return undefined;
    setZulu(zuluTime());
    const id = setInterval(() => setZulu(zuluTime()), 1000);
    return () => clearInterval(id);
  }, [active]);

  useEffect(() => {
    if (!active) return undefined;
    const onMove = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [active]);

  if (!active) return null;

  return (
    <div className="nvg-root" aria-hidden="true">
      <div className="nvg-tint" />
      <div className="nvg-vignette" />
      {!reducedMotion && <div className="nvg-scanlines" />}
      {!reducedMotion && <div className="nvg-noise" />}
      <svg
        className="nvg-reticle"
        style={{ left: mouse.x, top: mouse.y }}
        width="60"
        height="60"
        viewBox="0 0 60 60"
      >
        <circle cx="30" cy="30" r="22" fill="none" strokeWidth="1" />
        <circle cx="30" cy="30" r="2" fill="currentColor" />
        <line x1="30" y1="2" x2="30" y2="14" strokeWidth="1" />
        <line x1="30" y1="46" x2="30" y2="58" strokeWidth="1" />
        <line x1="2" y1="30" x2="14" y2="30" strokeWidth="1" />
        <line x1="46" y1="30" x2="58" y2="30" strokeWidth="1" />
      </svg>
      <div className="nvg-hud nvg-hud-tl">
        <div>NVG MODE · GAIN 04</div>
        <div>{zulu}</div>
      </div>
      <div className="nvg-hud nvg-hud-tr">
        <div>PVS-14 · GEN III</div>
        <div>IR ILLUM · ON</div>
      </div>
      <div className="nvg-hud nvg-hud-br">
        <div>BAT 87%</div>
        <div>FOV 40°</div>
      </div>
      <div className="nvg-hud nvg-hud-bl">
        <div>ESC · EXIT</div>
      </div>
    </div>
  );
};

export default NvgOverlay;
