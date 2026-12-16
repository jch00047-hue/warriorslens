import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 1.2 * window.innerHeight);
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
      className="fixed bottom-6 right-6 z-50 w-12 h-12 grid place-items-center bg-[#0a0a0a]/85 border border-[#c9a961]/60 text-[#c9a961] hover:bg-[#c9a961] hover:text-[#0a0a0a] backdrop-blur-md transition-colors"
    >
      <ArrowUp size={18} />
    </button>
  );
};

export default ScrollToTop;
