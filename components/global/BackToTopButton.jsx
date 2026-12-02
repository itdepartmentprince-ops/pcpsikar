"use client";

import { useEffect, useState } from "react";

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 300);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      id="back-to-top-btn"
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`${visible ? "" : "hidden "}fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#280063] text-white shadow-xl shadow-purple-950/30 border border-purple-400/30 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group cursor-pointer`}
    >
      <svg
        className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m5 12 7-7 7 7" />
        <path d="M12 19V5" />
      </svg>
    </button>
  );
}
