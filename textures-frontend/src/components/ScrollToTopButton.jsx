import React, { useEffect, useState } from "react";

/**
 * Floating button that fades in after scrolling and smoothly scrolls to top.
 */
const ScrollToTopButton = ({ threshold = 360 }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return (
    <button
      type="button"
      aria-label="Scroll back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-6 z-30 flex items-center gap-1.5 rounded-full bg-black/90 px-4 py-2.5 text-xs font-medium tracking-wide text-white shadow-lg backdrop-blur-sm hover:bg-black transition-all duration-300 cursor-pointer ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <span aria-hidden="true">↑</span>
      <span>Top</span>
    </button>
  );
};

export default ScrollToTopButton;

