import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Command, Menu, Search, X } from "lucide-react";
import { useContent } from "../data/ContentProvider";
import { Button } from "./ui/button";

const pad2 = (n) => String(n).padStart(2, "0");
const formatZulu = (d) =>
  `${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}${pad2(d.getUTCSeconds())}Z`;

const Header = ({ onOpenPalette }) => {
  const { site, nav, work, stories, press, journal, customSections } = useContent();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [zulu, setZulu] = useState(() => formatZulu(new Date()));

  const navRef = useRef(null);
  const closeTimerRef = useRef(null);
  const holdTimer = useRef(null);
  const heldRef = useRef(false);

  const hiddenIds = useMemo(() => {
    const visibleIds = new Set((nav || []).map((n) => n.id));
    return (id) => !visibleIds.has(id);
  }, [nav]);

  const groups = useMemo(() => {
    const customPages = (customSections?.items || []).filter(
      (c) => c.published && c.placement === "page"
    );
    const workCount = (work?.projects || []).length;
    const storiesCount = (stories?.items || []).length;
    const pressCount = (press?.items || []).length;
    const notesCount = (journal?.posts || []).length;

    const portfolioItems = [
      !hiddenIds("work") && {
        label: "Visual Archive",
        path: "/work",
        desc: `${workCount} DVIDS frames, video & graphics`,
        tag: "01"
      },
      !hiddenIds("work") && {
        label: "Technical Capabilities",
        path: "/work#capabilities",
        desc: "Photo, video, graphics & IMC production",
        tag: "01B"
      },
      !hiddenIds("stories") && {
        label: "Stories & Off-Duty",
        path: "/stories",
        desc: `${storiesCount} collections — field essays & projects`,
        tag: "02"
      },
      !hiddenIds("stories") && {
        label: "LA Chargers 2021",
        path: "/stories/chargers-2021-season-opener",
        desc: "FedExField sports documentary (17 frames)",
        tag: "OFF-DUTY"
      },
      !hiddenIds("stories") && {
        label: "Creating Smiles — Pershing Hill",
        path: "/stories/creating-smiles-pershing-hill",
        desc: "Community volunteer photography (84 frames)",
        tag: "OFF-DUTY"
      }
    ].filter(Boolean);

    const careerItems = [
      !hiddenIds("service") && {
        label: "Service & Field Map",
        path: "/service",
        desc: "Interactive footprint & deployment history",
        tag: "03"
      },
      !hiddenIds("press") && {
        label: "Press & Circulation",
        path: "/press",
        desc: `${pressCount} verified media uses & analytics`,
        tag: "04"
      },
      !hiddenIds("imc") && {
        label: "WVU IMC & Coursework",
        path: "/imc",
        desc: "Strategy campaigns & BS+MS deliverables",
        tag: "05"
      },
      ...customPages.map((c, idx) => ({
        label: c.title,
        path: `/p/${c.slug}`,
        desc: c.eyebrow || "Custom page",
        tag: `P${idx + 1}`
      }))
    ].filter(Boolean);

    return { portfolioItems, careerItems, notesCount };
  }, [work, stories, press, journal, customSections, hiddenIds]);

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
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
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
    setMobileOpen(false);
    setOpenMenu(null);
    const [base, hash] = path.split("#");
    if (hash) {
      navigate(path);
      if (location.pathname === base) {
        requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      return;
    }
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(path);
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const goContact = () => {
    setMobileOpen(false);
    setOpenMenu(null);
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

  const portfolioActive = isPathActive("/work") || isPathActive("/stories");
  const careerActive =
    isPathActive("/service") ||
    isPathActive("/press") ||
    isPathActive("/imc") ||
    location.pathname.startsWith("/p/");

  const clearHold = () => {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
  };

  const enterMenu = (name) => {
    clearTimeout(closeTimerRef.current);
    setOpenMenu(name);
  };

  const leaveMenu = () => {
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 160);
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled || location.pathname !== "/" || mobileOpen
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

      {/* Main bar */}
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

        {/* Direct-click primary nav with clean hover/chevron sub-menus */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary">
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

          {!hiddenIds("work") && (
            <div
              className="relative flex items-center"
              onMouseEnter={() => enterMenu("work")}
              onMouseLeave={leaveMenu}
            >
              <button
                type="button"
                onClick={() => goRoute("/work")}
                aria-current={isPathActive("/work") ? "page" : undefined}
                className={`font-mono-x text-[11px] tracking-[0.22em] link-underline whitespace-nowrap transition-colors py-2 ${
                  isPathActive("/work") ? "text-[#c9a961]" : "text-[#bdb6a5] hover:text-[#c9a961]"
                }`}
              >
                WORK
              </button>
              <button
                type="button"
                aria-label="Work submenu"
                aria-expanded={openMenu === "work"}
                onClick={() => setOpenMenu((m) => (m === "work" ? null : "work"))}
                className="ml-1 p-1 text-[#8a8275] hover:text-[#c9a961] transition-colors"
              >
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    openMenu === "work" ? "rotate-180 text-[#c9a961]" : ""
                  }`}
                />
              </button>

              {openMenu === "work" && (
                <div className="absolute left-0 top-full pt-2 w-[300px] z-[70]">
                  <div className="bg-[#0e0e0e] border border-[#c9a961]/35 shadow-2xl shadow-black/90 p-2 space-y-0.5">
                    {groups.portfolioItems
                      .filter((i) => i.path.startsWith("/work"))
                      .map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setOpenMenu(null)}
                          className="block px-3 py-2.5 hover:bg-white/[0.04] border-l-2 border-transparent hover:border-[#c9a961] transition-colors"
                        >
                          <div className="font-display text-base text-[#f1ecdf]">{item.label}</div>
                          <div className="text-[11.5px] text-[#8a8275]">{item.desc}</div>
                        </Link>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {!hiddenIds("stories") && (
            <div
              className="relative flex items-center"
              onMouseEnter={() => enterMenu("stories")}
              onMouseLeave={leaveMenu}
            >
              <button
                type="button"
                onClick={() => goRoute("/stories")}
                aria-current={isPathActive("/stories") ? "page" : undefined}
                className={`font-mono-x text-[11px] tracking-[0.22em] link-underline whitespace-nowrap transition-colors py-2 ${
                  isPathActive("/stories")
                    ? "text-[#c9a961]"
                    : "text-[#bdb6a5] hover:text-[#c9a961]"
                }`}
              >
                STORIES
              </button>
              <button
                type="button"
                aria-label="Stories submenu"
                aria-expanded={openMenu === "stories"}
                onClick={() => setOpenMenu((m) => (m === "stories" ? null : "stories"))}
                className="ml-1 p-1 text-[#8a8275] hover:text-[#c9a961] transition-colors"
              >
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    openMenu === "stories" ? "rotate-180 text-[#c9a961]" : ""
                  }`}
                />
              </button>

              {openMenu === "stories" && (
                <div className="absolute left-0 top-full pt-2 w-[320px] z-[70]">
                  <div className="bg-[#0e0e0e] border border-[#c9a961]/35 shadow-2xl shadow-black/90 p-2 space-y-0.5">
                    {groups.portfolioItems
                      .filter((i) => i.path.startsWith("/stories"))
                      .map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start justify-between gap-2 px-3 py-2.5 hover:bg-white/[0.04] border-l-2 border-transparent hover:border-[#c9a961] transition-colors"
                        >
                          <div>
                            <div className="font-display text-base text-[#f1ecdf]">
                              {item.label}
                            </div>
                            <div className="text-[11.5px] text-[#8a8275]">{item.desc}</div>
                          </div>
                          <span className="font-mono-x text-[9px] text-[#c9a961] pt-1 shrink-0">
                            {item.tag}
                          </span>
                        </Link>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {groups.careerItems.length > 0 && (
            <div
              className="relative flex items-center"
              onMouseEnter={() => enterMenu("career")}
              onMouseLeave={leaveMenu}
            >
              <button
                type="button"
                onClick={() => goRoute("/service")}
                aria-current={careerActive ? "page" : undefined}
                className={`font-mono-x text-[11px] tracking-[0.22em] link-underline whitespace-nowrap transition-colors py-2 ${
                  careerActive ? "text-[#c9a961]" : "text-[#bdb6a5] hover:text-[#c9a961]"
                }`}
              >
                SERVICE &amp; PRESS
              </button>
              <button
                type="button"
                aria-label="Service, Press and IMC submenu"
                aria-expanded={openMenu === "career"}
                onClick={() => setOpenMenu((m) => (m === "career" ? null : "career"))}
                className="ml-1 p-1 text-[#8a8275] hover:text-[#c9a961] transition-colors"
              >
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    openMenu === "career" ? "rotate-180 text-[#c9a961]" : ""
                  }`}
                />
              </button>

              {openMenu === "career" && (
                <div className="absolute left-0 top-full pt-2 w-[330px] z-[70]">
                  <div className="bg-[#0e0e0e] border border-[#c9a961]/35 shadow-2xl shadow-black/90 p-2">
                    <div className="px-3 py-2 border-b border-white/10 font-mono-x text-[9px] tracking-[0.3em] text-[#8a8275]">
                      SERVICE HISTORY, PRESS &amp; WVU IMC
                    </div>
                    <div className="py-1 space-y-0.5">
                      {groups.careerItems.map((item) => {
                        const active = isPathActive(item.path);
                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setOpenMenu(null)}
                            className={`flex items-start justify-between gap-3 px-3 py-2.5 transition-colors border-l-2 ${
                              active
                                ? "bg-[#c9a961]/10 border-[#c9a961]"
                                : "border-transparent hover:bg-white/[0.04] hover:border-[#c9a961]/60"
                            }`}
                          >
                            <div>
                              <div className="font-display text-base text-[#f1ecdf] leading-snug">
                                {item.label}
                              </div>
                              <div className="text-[11.5px] text-[#8a8275] leading-snug mt-0.5">
                                {item.desc}
                              </div>
                            </div>
                            <span className="font-mono-x text-[9px] tracking-[0.2em] text-[#c9a961] shrink-0 pt-1">
                              {item.tag}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {!hiddenIds("notes") && (
            <button
              type="button"
              onClick={() => goRoute("/notes")}
              aria-current={isPathActive("/notes") ? "page" : undefined}
              className={`font-mono-x text-[11px] tracking-[0.22em] link-underline whitespace-nowrap transition-colors ${
                isPathActive("/notes") ? "text-[#c9a961]" : "text-[#bdb6a5] hover:text-[#c9a961]"
              }`}
            >
              BLOG{" "}
              <span className="text-[#c9a961]/80 ml-1">({groups.notesCount})</span>
            </button>
          )}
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
            className="lg:hidden w-10 h-10 grid place-items-center border border-white/15 hover:border-[#c9a961] text-[#e9e3d6]"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Intuitive compact / mobile navigation drawer */}
      {mobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-20 bg-black/75 z-40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="lg:hidden relative z-50 bg-[#0c0c0c] border-t border-[#c9a961]/25 max-h-[calc(100vh-5rem)] overflow-y-auto shadow-2xl">
            <div className="px-5 py-6 space-y-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette?.();
                }}
                className="w-full flex items-center justify-between border border-white/15 bg-[#0a0a0a] px-4 h-11 font-mono-x text-[10px] tracking-[0.22em] text-[#bdb6a5] hover:border-[#c9a961]"
              >
                <span className="inline-flex items-center gap-2">
                  <Search size={13} className="text-[#c9a961]" /> SEARCH ARCHIVE, CHARGERS, PRESS…
                </span>
                <span className="text-[#c9a961]">⌘K</span>
              </button>

              <div>
                <div className="font-mono-x text-[9px] tracking-[0.3em] text-[#8a8275] mb-2">
                  START HERE
                </div>
                <button
                  type="button"
                  onClick={() => goRoute("/")}
                  className={`w-full text-left px-3 py-2.5 border-l-2 transition-colors ${
                    isPathActive("/")
                      ? "border-[#c9a961] bg-[#c9a961]/10"
                      : "border-white/10 hover:border-[#c9a961]"
                  }`}
                >
                  <div className="font-display text-lg text-[#f1ecdf]">Home Overview</div>
                  <div className="text-xs text-[#8a8275]">
                    Highlights, MOS lineage &amp; off-duty spotlight
                  </div>
                </button>
              </div>

              {groups.portfolioItems.length > 0 && (
                <div>
                  <div className="font-mono-x text-[9px] tracking-[0.3em] text-[#c9a961] mb-2">
                    WORK &amp; STORIES
                  </div>
                  <div className="space-y-1">
                    {groups.portfolioItems.map((item) => (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => goRoute(item.path)}
                        className={`w-full text-left px-3 py-2.5 border-l-2 transition-colors ${
                          location.pathname === item.path
                            ? "border-[#c9a961] bg-[#c9a961]/10"
                            : "border-white/10 hover:border-[#c9a961]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-lg text-[#f1ecdf]">{item.label}</span>
                          <span className="font-mono-x text-[9px] text-[#c9a961]">{item.tag}</span>
                        </div>
                        <div className="text-xs text-[#8a8275]">{item.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {groups.careerItems.length > 0 && (
                <div>
                  <div className="font-mono-x text-[9px] tracking-[0.3em] text-[#c9a961] mb-2">
                    SERVICE &amp; CREDENTIALS
                  </div>
                  <div className="space-y-1">
                    {groups.careerItems.map((item) => (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => goRoute(item.path)}
                        className={`w-full text-left px-3 py-2.5 border-l-2 transition-colors ${
                          isPathActive(item.path)
                            ? "border-[#c9a961] bg-[#c9a961]/10"
                            : "border-white/10 hover:border-[#c9a961]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-lg text-[#f1ecdf]">{item.label}</span>
                          <span className="font-mono-x text-[9px] text-[#c9a961]">{item.tag}</span>
                        </div>
                        <div className="text-xs text-[#8a8275]">{item.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {!hiddenIds("notes") && (
                <div>
                  <div className="font-mono-x text-[9px] tracking-[0.3em] text-[#c9a961] mb-2">
                    WRITING
                  </div>
                  <button
                    type="button"
                    onClick={() => goRoute("/notes")}
                    className={`w-full text-left px-3 py-2.5 border-l-2 transition-colors ${
                      isPathActive("/notes")
                        ? "border-[#c9a961] bg-[#c9a961]/10"
                        : "border-white/10 hover:border-[#c9a961]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-lg text-[#f1ecdf]">Field Notes (Blog)</span>
                      <span className="font-mono-x text-[9px] text-[#c9a961]">
                        {groups.notesCount} POSTS
                      </span>
                    </div>
                    <div className="text-xs text-[#8a8275]">
                      Essays on combat documentation, Fort Bliss PA &amp; gear
                    </div>
                  </button>
                </div>
              )}

              <Button
                type="button"
                onClick={goContact}
                className="w-full bg-[#c9a961] hover:bg-[#d8b86b] text-[#0a0a0a] font-display tracking-[0.2em] rounded-none h-11"
              >
                REQUEST SUPPORT
              </Button>
            </div>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
