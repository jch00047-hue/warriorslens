import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const nearFooter = y + vh >= document.documentElement.scrollHeight - 180;
      setVisible(y > 1.1 * vh && !nearFooter);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 grid place-items-center bg-[#0a0a0a]/85 border border-[#c9a961]/60 text-[#c9a961] hover:bg-[#c9a961] hover:text-[#0a0a0a] backdrop-blur-md transition-colors"
    >
      <ArrowUp size={16} />
    </button>
  );
};

export default ScrollToTop;
