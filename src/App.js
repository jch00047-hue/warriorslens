import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { ContentProvider, useContent } from "./data/ContentProvider";
import { media } from "./data/content";
import { Toaster } from "./components/ui/toaster";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import PortfolioGallery from "./components/PortfolioGallery";
import Stories from "./components/Stories";
import Capabilities from "./components/Capabilities";
import Volunteer from "./components/Volunteer";
import Experience from "./components/Experience";
import Coursework from "./components/Coursework";
import Insights from "./components/Insights";
import Journal from "./components/Journal";
import Press from "./components/Press";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const FieldMap = lazy(() => import("./components/FieldMap"));
const CommandPalette = lazy(() => import("./components/CommandPalette"));
const LightboxModal = lazy(() => import("./components/common/LightboxModal"));
const NvgOverlay = lazy(() => import("./components/NvgOverlay"));

const SECTION_REGISTRY = {
  work: PortfolioGallery,
  stories: Stories,
  about: About,
  capabilities: Capabilities,
  volunteer: Volunteer,
  experience: Experience,
  map: FieldMap,
  coursework: Coursework,
  insights: Insights,
  "field-notes": Journal,
  press: Press,
  contact: Contact
};

const Home = () => {
  const { sections, work } = useContent();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [globalLightboxIdx, setGlobalLightboxIdx] = useState(null);

  const lightboxPool = useMemo(
    () => (work?.projects || []).filter((p) => p.type === "image" && p.src),
    [work?.projects]
  );

  // Reveal-on-scroll observer (watches dynamically mounted / lazy sections too)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const observeInside = (root) => {
      root?.querySelectorAll?.(".reveal").forEach((el) => {
        if (!el.classList.contains("in") && !el.dataset.revealObserved) {
          el.dataset.revealObserved = "1";
          io.observe(el);
        }
      });
    };

    observeInside(document);

    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1) observeInside(node);
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  // Global Cmd+K / Ctrl+K / "/" command palette shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      const isCmdK = (e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey);
      const isSlash = e.key === "/" && !e.metaKey && !e.ctrlKey;
      const target = e.target;
      const inInput =
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);

      if (isCmdK) {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (isSlash && !inInput) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Open archive lightbox when clicking matching imagery in #map
  useEffect(() => {
    const onClick = (e) => {
      const img = e.target.closest?.("img");
      if (!img || img.dataset.heroReel === "1") return;
      if (!img.closest("#map")) return;
      const src = img.getAttribute("src");
      if (!src) return;
      const idx = lightboxPool.findIndex((p) => media(p.src) === src);
      if (idx >= 0) {
        e.preventDefault();
        setGlobalLightboxIdx(idx);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lightboxPool]);

  const handleOpenPhoto = useCallback(
    (photo) => {
      const idx = lightboxPool.findIndex((p) => p.id === photo.id);
      setGlobalLightboxIdx(idx >= 0 ? idx : 0);
    },
    [lightboxPool]
  );

  const orderedSections = (sections?.items || []).filter((s) => !s.hidden && SECTION_REGISTRY[s.id]);

  return (
    <div className="App grain bg-[#0a0a0a] text-[#e9e3d6] selection:bg-[#c9a961] overflow-x-hidden">
      <ScrollProgress />
      <Header onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero />
        <Marquee />
        {orderedSections.map((sec) => {
          const Component = SECTION_REGISTRY[sec.id];
          if (sec.id === "map") {
            return (
              <Suspense key={sec.id} fallback={<div className="h-2" aria-hidden="true" />}>
                <Component />
              </Suspense>
            );
          }
          return <Component key={sec.id} />;
        })}
      </main>
      <Footer />
      <ScrollToTop />
      <Toaster />

      <Suspense fallback={null}>
        {paletteOpen && (
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onOpenPhoto={handleOpenPhoto}
          />
        )}
        {globalLightboxIdx !== null && (
          <LightboxModal
            items={lightboxPool}
            index={globalLightboxIdx}
            onClose={() => setGlobalLightboxIdx(null)}
            onIndexChange={setGlobalLightboxIdx}
          />
        )}
        <NvgOverlay />
      </Suspense>
    </div>
  );
};

function App() {
  return (
    <ContentProvider>
      <BrowserRouter basename={process.env.PUBLIC_URL}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </ContentProvider>
  );
}

export default App;
