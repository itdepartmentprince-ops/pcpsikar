"use client";

import { useEffect, useRef, useState } from "react";

export default function ReviewsHighlightText() {
  const wrapRef = useRef(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    function updateHighlight() {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.95;
      const end = vh * 0.55;
      let next = 0;
      if (rect.top > start) next = 0;
      else if (rect.top < end) next = 100;
      else {
        next = Math.min(
          100,
          Math.max(0, Math.round(((start - rect.top) / (start - end)) * 100))
        );
      }
      setPct(next);
    }

    window.addEventListener("scroll", updateHighlight, { passive: true });
    updateHighlight();
    return () => window.removeEventListener("scroll", updateHighlight);
  }, []);

  return (
    <span
      id="reviews-highlight-wrap"
      ref={wrapRef}
      className="relative inline-block px-2.5 py-0.5 font-extrabold select-none align-baseline overflow-hidden"
      style={{ borderRadius: 0 }}
    >
      <span className="text-[#280063] font-extrabold whitespace-nowrap">
        1,315+ Students &amp; Parents
      </span>
      <span
        id="reviews-highlight-fill"
        className="absolute inset-0 flex items-center px-2.5 py-0.5 overflow-hidden transition-[width] duration-150 ease-out pointer-events-none"
        style={{
          width: `${pct}%`,
          background: "linear-gradient(90deg, #280063 0%, #280063 100%)",
          borderRadius: 0,
          boxShadow: pct > 15 ? "0 2px 8px rgba(46, 8, 84, 0.22)" : "none",
        }}
        aria-hidden="true"
      >
        <span className="text-white font-extrabold whitespace-nowrap">
          1,315+ Students &amp; Parents
        </span>
      </span>
    </span>
  );
}
