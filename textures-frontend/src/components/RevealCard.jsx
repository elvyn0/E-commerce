import React, { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Smoothly fades and slides children upward when entering the viewport.
 */
const RevealCard = ({ children, delayMs = 0, immediate = false }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () =>
      immediate ||
      prefersReducedMotion() ||
      typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    if (isVisible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div
      ref={ref}
      style={
        delayMs > 0 && !immediate
          ? { transitionDelay: `${Math.min(delayMs, 240)}ms` }
          : undefined
      }
      className={`transition-all duration-500 ease-out will-change-transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      }`}
    >
      {children}
    </div>
  );
};

export default RevealCard;

