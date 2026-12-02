"use client";

import { useEffect, useRef, useState } from "react";

export default function StatCounter({ end, duration = 1800 }) {
  const [display, setDisplay] = useState(() => end.toLocaleString("en-IN"));
  const elRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el || !("IntersectionObserver" in window)) return;

    let rafId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || animatedRef.current) return;
          animatedRef.current = true;
          observer.unobserve(el);

          let startTs = null;
          function step(ts) {
            if (!startTs) startTs = ts;
            const progress = Math.min((ts - startTs) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 4);
            setDisplay(Math.floor(ease * end).toLocaleString("en-IN"));
            if (progress < 1) {
              rafId = window.requestAnimationFrame(step);
            } else {
              setDisplay(end.toLocaleString("en-IN"));
            }
          }
          rafId = window.requestAnimationFrame(step);
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [end, duration]);

  return (
    <span ref={elRef} className="stat-counter">
      {display}
    </span>
  );
}
