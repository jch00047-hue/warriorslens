import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import { ContentProvider, useContent } from "./data/ContentProvider";
import { media } from "./data/content";
import { Toaster } from "./components/ui/toaster";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import WorkPage from "./pages/WorkPage";
import StoriesPage from "./pages/StoriesPage";
import ServicePage from "./pages/ServicePage";
import PressPage from "./pages/PressPage";
import ImcPage from "./pages/ImcPage";
import NotesPage from "./pages/NotesPage";
import ContactPage from "./pages/ContactPage";
import CustomPage from "./pages/CustomPage";

const CommandPalette = lazy(() => import("./components/CommandPalette"));
const LightboxModal = lazy(() => import("./components/common/LightboxModal"));
const NvgOverlay = lazy(() => import("./components/NvgOverlay"));

const AppShell = () => {
  const { work } = useContent();
  const location = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [globalLightboxIdx, setGlobalLightboxIdx] = useState(null);

  const lightboxPool = useMemo(
    () => (work?.projects || []).filter((p) => p.type === "image" && p.src),
    [work?.projects]
  );

  // Scroll to top (or hash) on route transitions
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  // Reveal-on-scroll observer across route mounts and lazy sections
  useEffect(() => {
    const revealVisible = () => {
      const cutoff = window.innerHeight + 160;
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff) {
          el.classList.add("in");
        }
      });
    };

    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("in");
                  io.unobserve(entry.target);
                }
              });
            },
            { rootMargin: "220px 0px", threshold: 0 }
          )
        : null;

    const observeInside = (root) => {
      const cutoff = window.innerHeight + 160;
      root?.querySelectorAll?.(".reveal").forEach((el) => {
        if (el.classList.contains("in")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff || !io) {
          el.classList.add("in");
          return;
        }
        if (!el.dataset.revealObserved) {
          el.dataset.revealObserved = "1";
          io.observe(el);
        }
      });
    };

    observeInside(document);
    requestAnimationFrame(revealVisible);

    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1) observeInside(node);
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("resize", revealVisible, { passive: true });

    // Safety fallback so scrolled/dynamic blocks never stay stuck hidden
    const fallbackTimer = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
    }, 900);

    return () => {
      clearTimeout(fallbackTimer);
      window.removeEventListener("scroll", revealVisible);
      window.removeEventListener("resize", revealVisible);
      io?.disconnect();
      mo.disconnect();
    };
  }, [location.pathname]);

  // Global Cmd+K / Ctrl+K / "/" shortcut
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

  return (
    <div className="App grain bg-[#0a0a0a] text-[#e9e3d6] selection:bg-[#c9a961] overflow-x-hidden flex flex-col min-h-screen">
      <ScrollProgress />
      <Header onOpenPalette={() => setPaletteOpen(true)} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/stories" element={<StoriesPage />} />
          <Route path="/stories/:slug" element={<StoriesPage />} />
          <Route path="/service" element={<ServicePage />} />
          <Route path="/press" element={<PressPage />} />
          <Route path="/imc" element={<ImcPage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/notes/:slug" element={<NotesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/p/:slug" element={<CustomPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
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
        <AppShell />
      </BrowserRouter>
    </ContentProvider>
  );
}

export default App;
