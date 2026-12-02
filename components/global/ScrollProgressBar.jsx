"use client";

import { useEffect, useState } from "react";

export default function ScrollProgressBar() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    function onScroll() {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setWidth(Math.min(100, Math.max(0, progress)));
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      id="scroll-progress-bar"
      className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#280063] via-[#280063] to-[#FFCC00] z-[100] transition-all duration-75 ease-out pointer-events-none"
      style={{ width: `${width}%` }}
    />
  );
}
