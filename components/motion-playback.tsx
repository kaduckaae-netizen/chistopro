"use client";

import { useEffect } from "react";

export function MotionPlayback() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("motion-arrived");
        observer.unobserve(entry.target);
      }
    }, { threshold: .12 });

    function observePanels() {
      observer.disconnect();
      if (reduce.matches) return;

      for (const panel of document.querySelectorAll("[data-motion-enter]:not(.motion-arrived)")) {
        observer.observe(panel);
      }
    }

    observePanels();
    reduce.addEventListener("change", observePanels);

    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", observePanels);
    };
  }, []);

  return null;
}
