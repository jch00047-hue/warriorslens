import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Command, Menu, X } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { Button } from "./ui/button";

const pad2 = (n) => String(n).padStart(2, "0");
const formatZulu = (d) =>
  `${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}${pad2(d.getUTCSeconds())}Z`;

const Header = ({ onOpenPalette }) => {
  const { site, nav } = useContent();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [zulu, setZulu] = useState(() => formatZulu(new Date()));

  const holdTimer = useRef(null);
  const heldRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => setZulu(formatZulu(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const goRoute = (path) => {
    setOpen(false);
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(path);
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const goContact = () => {
    setOpen(false);
    if (location.pathname === "/" && document.getElementById("contact")) {
      document.getElementById("contact").scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/contact");
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const isRouteActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const clearHold = () => {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled || location.pathname !== "/"
          ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      {/* Tactical telemetry status strip */}
      <div
        className={`hidden md:flex items-center justify-between max-w-[1500px] mx-auto px-6 lg:px-10 font-mono-x text-[10px] tracking-[0.25em] text-[#8a8275] transition-all duration-300 ${
          scrolled ? "h-0 opacity-0 overflow-hidden" : "h-7 opacity-100"
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="relative inline-flex w-1.5 h-1.5">
            <span className="absolute inset-0 rounded-full bg-[#c9a961] animate-ping opacity-60" />
            <span className="relative rounded-full w-1.5 h-1.5 bg-[#c9a961]" />
          </span>
          <span className="text-[#c9a961]">{zulu}</span>
          <span className="text-white/15">|</span>
          <span>{site.telemetryStation || "FT BLISS, TX • STATION ON-LINE"}</span>
        </div>
        <div className="hidden lg:flex items-center gap-4">
          <span>{site.telemetryLine || "SSG • 31B → 25M → 25V → 46V → 46S • 5TH ARMD BDE"}</span>
          <span className="text-white/15">|</span>
          <a
            href={site.socials?.dvids || "https://www.dvidshub.net/portfolio/1685082/julio-hernandez"}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#c9a961] transition-colors"
          >
            DVIDS PORTFOLIO ↗
          </a>
        </div>
      </div>

      {/* Main bar */}
      <div className="relative max-w-[1500px] mx-auto px-4 lg:px-8 2xl:px-10 h-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            if (heldRef.current) {
              heldRef.current = false;
            } else {
              goRoute("/");
            }
          }}
          onPointerDown={() => {
            heldRef.current = false;
            clearHold();
            holdTimer.current = setTimeout(() => {
              heldRef.current = true;
              window.dispatchEvent(new Event("wl:nvg-toggle"));
              navigator.vibrate?.(40);
            }, 1500);
          }}
          onPointerUp={clearHold}
          onPointerLeave={clearHold}
          onPointerCancel={clearHold}
          onContextMenu={(e) => e.preventDefault()}
          className="flex items-center gap-3 group select-none shrink-0"
          title={site.brand}
        >
          <span className="relative w-9 h-9 grid place-items-center border border-[#c9a961]">
            <span className="absolute inset-1 border border-[#c9a961]/40" />
            <span className="font-display text-[#c9a961] text-base leading-none">WL</span>
          </span>
          <div className="hidden sm:block leading-tight whitespace-nowrap text-left">
            <div className="font-display tracking-[0.18em] text-sm text-[#e9e3d6]">
              {String(site.brand || "WARRIOR’S LENS").toUpperCase()}
            </div>
            <div className="font-mono-x text-[10px] text-[#8a8275] tracking-widest">
              {site.rank} • {site.branch.toUpperCase()} PA
            </div>
          </div>
        </button>

        {/* Clean 7-layer desktop navigation */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7 2xl:gap-8 min-w-0">
          {nav.map((n) => {
            const isActive = isRouteActive(n.path);
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => goRoute(n.path)}
                className={`font-mono-x text-[10.5px] xl:text-[11px] tracking-[0.18em] xl:tracking-[0.22em] link-underline whitespace-nowrap transition-colors ${
                  isActive ? "text-[#c9a961]" : "text-[#bdb6a5] hover:text-[#c9a961]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="text-[#c9a961] mr-1.5">{n.number}</span>
                {n.label.toUpperCase()}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenPalette?.()}
            className="hidden md:inline-flex items-center gap-1.5 h-10 px-3 border border-white/15 hover:border-[#c9a961] text-[#bdb6a5] hover:text-[#c9a961] font-mono-x text-[10px] tracking-[0.2em] transition-colors whitespace-nowrap"
            aria-label="Open command palette"
            title="Search · ⌘K"
          >
            <Command size={12} />
            <span className="hidden xl:inline">SEARCH</span>
            <kbd className="px-1.5 py-0.5 border border-white/15 rounded-sm text-[9px] text-[#8a8275]">
              ⌘K
            </kbd>
          </button>

          <Button
            type="button"
            onClick={goContact}
            className="hidden md:inline-flex bg-[#c9a961] hover:bg-[#d8b86b] text-[#0a0a0a] font-display text-xs tracking-[0.2em] rounded-none h-10 px-4 xl:px-5 whitespace-nowrap"
          >
            REQUEST SUPPORT
          </Button>

          <button
            type="button"
            className="lg:hidden w-10 h-10 grid place-items-center border border-white/15"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-[#0a0a0a] border-t border-white/5 max-h-[82vh] overflow-y-auto">
          <div className="px-6 py-6 flex flex-col gap-4">
            {nav.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => goRoute(n.path)}
                className={`text-left font-display text-2xl tracking-wide ${
                  isRouteActive(n.path) ? "text-[#c9a961]" : "text-[#e9e3d6] hover:text-[#c9a961]"
                }`}
              >
                <span className="font-mono-x text-xs text-[#c9a961] mr-3">{n.number}</span>
                {n.label}
              </button>
            ))}
            <Button
              type="button"
              onClick={goContact}
              className="mt-2 bg-[#c9a961] hover:bg-[#d8b86b] text-[#0a0a0a] font-display tracking-[0.2em] rounded-none h-11"
            >
              REQUEST SUPPORT
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
