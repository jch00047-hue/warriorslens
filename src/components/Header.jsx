import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Command, Compass, Menu, Search, X } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { Button } from "./ui/button";
import FindOutMoreTabs from "./common/FindOutMoreTabs";

const pad2 = (n) => String(n).padStart(2, "0");
const formatZulu = (d) =>
  `${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}${pad2(d.getUTCSeconds())}Z`;

const Header = ({ onOpenPalette }) => {
  const { site, nav, journal } = useContent();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [poolOpen, setPoolOpen] = useState(false);
  const [zulu, setZulu] = useState(() => formatZulu(new Date()));

  const headerRef = useRef(null);
  const holdTimer = useRef(null);
  const heldRef = useRef(false);

  const visibleIds = useMemo(() => new Set((nav || []).map((n) => n.id)), [nav]);
  const notesCount = (journal?.posts || []).length;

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
    setPoolOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setPoolOpen(false);
    };
    const onOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setPoolOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onOutside);
    };
  }, []);

  const goRoute = (path) => {
    setPoolOpen(false);
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(path);
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const goContact = () => {
    setPoolOpen(false);
    if (location.pathname === "/" && document.getElementById("contact")) {
      document.getElementById("contact").scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/contact");
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const isPathActive = (path) => {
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
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled || location.pathname !== "/" || poolOpen
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/10"
          : "bg-gradient-to-b from-[#0a0a0a]/85 to-transparent"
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

      {/* Main bar — direct 1-click links + "FIND OUT MORE" full-width tab pool */}
      <div className="relative max-w-[1500px] mx-auto px-4 lg:px-10 h-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            if (heldRef.current) heldRef.current = false;
            else goRoute("/");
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

        {/* Flat 1-click primary routes (zero hover dropdowns) */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary">
          <button
            type="button"
            onClick={() => goRoute("/")}
            aria-current={isPathActive("/") ? "page" : undefined}
            className={`font-mono-x text-[11px] tracking-[0.22em] link-underline whitespace-nowrap transition-colors ${
              isPathActive("/") ? "text-[#c9a961]" : "text-[#bdb6a5] hover:text-[#c9a961]"
            }`}
          >
            OVERVIEW
          </button>
          {visibleIds.has("work") && (
            <button
              type="button"
              onClick={() => goRoute("/work")}
              aria-current={isPathActive("/work") ? "page" : undefined}
              className={`font-mono-x text-[11px] tracking-[0.22em] link-underline whitespace-nowrap transition-colors ${
                isPathActive("/work") ? "text-[#c9a961]" : "text-[#bdb6a5] hover:text-[#c9a961]"
              }`}
            >
              WORK
            </button>
          )}
          {visibleIds.has("stories") && (
            <button
              type="button"
              onClick={() => goRoute("/stories")}
              aria-current={isPathActive("/stories") ? "page" : undefined}
              className={`font-mono-x text-[11px] tracking-[0.22em] link-underline whitespace-nowrap transition-colors ${
                isPathActive("/stories") ? "text-[#c9a961]" : "text-[#bdb6a5] hover:text-[#c9a961]"
              }`}
            >
              STORIES
            </button>
          )}
          {visibleIds.has("notes") && (
            <button
              type="button"
              onClick={() => goRoute("/notes")}
              aria-current={isPathActive("/notes") ? "page" : undefined}
              className={`font-mono-x text-[11px] tracking-[0.22em] link-underline whitespace-nowrap transition-colors ${
                isPathActive("/notes") ? "text-[#c9a961]" : "text-[#bdb6a5] hover:text-[#c9a961]"
              }`}
            >
              BLOG <span className="text-[#c9a961]/80">({notesCount})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setPoolOpen((o) => !o)}
            aria-expanded={poolOpen}
            className={`inline-flex items-center gap-2 h-9 px-3.5 border font-mono-x text-[10px] tracking-[0.22em] whitespace-nowrap transition-colors ${
              poolOpen
                ? "bg-[#c9a961] text-[#0a0a0a] border-[#c9a961]"
                : "border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10"
            }`}
          >
            <Compass size={12} />
            <span>{poolOpen ? "CLOSE TABS" : "FIND OUT MORE"}</span>
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenPalette?.()}
            className="inline-flex items-center gap-1.5 h-10 px-3 border border-white/15 hover:border-[#c9a961] text-[#bdb6a5] hover:text-[#c9a961] font-mono-x text-[10px] tracking-[0.2em] transition-colors whitespace-nowrap"
            aria-label="Search site"
            title="Search · ⌘K"
          >
            <Search size={13} className="lg:hidden" />
            <Command size={12} className="hidden lg:block" />
            <span className="hidden xl:inline">SEARCH</span>
            <kbd className="hidden sm:inline px-1.5 py-0.5 border border-white/15 rounded-sm text-[9px] text-[#8a8275]">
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
            className="lg:hidden inline-flex items-center gap-2 px-3 h-10 border border-[#c9a961]/50 hover:border-[#c9a961] text-[#c9a961] font-mono-x text-[10px] tracking-[0.18em]"
            onClick={() => setPoolOpen((o) => !o)}
            aria-expanded={poolOpen}
            aria-label={poolOpen ? "Close tab pool" : "Open Find out more tab pool"}
          >
            {poolOpen ? <X size={16} /> : <Menu size={16} />}
            <span className="hidden sm:inline">{poolOpen ? "CLOSE" : "FIND OUT MORE"}</span>
          </button>
        </div>
      </div>

      {/* Full-width "FIND OUT MORE" Tab Pool tray (replaces all dropdowns on desktop & mobile) */}
      {poolOpen && (
        <>
          <div
            className="fixed inset-0 top-20 bg-black/75 z-40"
            onClick={() => setPoolOpen(false)}
          />
          <div className="relative z-50 bg-[#0d0d0d] border-t border-[#c9a961]/35 shadow-2xl max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="max-w-[1500px] mx-auto px-5 lg:px-10 py-6 space-y-5">
              <div className="lg:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setPoolOpen(false);
                    onOpenPalette?.();
                  }}
                  className="w-full flex items-center justify-between border border-white/15 bg-[#0a0a0a] px-4 h-10 font-mono-x text-[10px] tracking-[0.2em] text-[#bdb6a5] hover:border-[#c9a961]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Search size={13} className="text-[#c9a961]" /> SEARCH ARCHIVE, BLISS, CHARGERS…
                  </span>
                  <span className="text-[#c9a961]">⌘K</span>
                </button>
              </div>

              <FindOutMoreTabs
                compact
                prompt="FIND OUT MORE — CHOOSE ANY TAB TO EXPLORE"
                subtitle="Every layer, Fort Bliss 2026, LA Chargers, Pershing Hill & Blog in one place"
                onSelect={() => setPoolOpen(false)}
              />

              <div className="md:hidden pt-2 border-t border-white/10">
                <Button
                  type="button"
                  onClick={goContact}
                  className="w-full bg-[#c9a961] hover:bg-[#d8b86b] text-[#0a0a0a] font-display tracking-[0.2em] rounded-none h-11"
                >
                  REQUEST SUPPORT
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
