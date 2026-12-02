"use client";

import { useEffect, useRef, useState } from "react";
import { VIDEO_REVIEWS } from "@/data/homeData";
import { StarIcon } from "@/components/icons/PcpIcons";

export default function VideoReviewsClient({ headerSlot, footerSlot }) {
  const videoItems = [...VIDEO_REVIEWS, ...VIDEO_REVIEWS];
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const videoRefs = useRef([]);
  const cardRefs = useRef([]);
  const touchStartXRef = useRef(0);
  const touchStartPanRef = useRef(0);

  const [scaledIndex, setScaledIndex] = useState(null);
  const [unmutedIndex, setUnmutedIndex] = useState(null);
  const [panningX, setPanningX] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -300, y: -300 });
  const [itemW, setItemW] = useState(240);

  function collapseAll() {
    videoRefs.current.forEach((v) => {
      if (v) v.muted = true;
    });
    setScaledIndex(null);
    setUnmutedIndex(null);
  }

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setScaledIndex((prev) => {
          if (prev !== null) {
            videoRefs.current.forEach((v) => {
              if (v) v.muted = true;
            });
            setUnmutedIndex(null);
            return null;
          }
          return prev;
        });
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    function syncWidth() {
      const w = cardRefs.current[0]?.offsetWidth || 240;
      setItemW(w);
    }
    syncWidth();
    window.addEventListener("resize", syncWidth);
    return () => window.removeEventListener("resize", syncWidth);
  }, []);

  const siblingShift = Math.round(itemW * 0.68);

  function handleCardClick(e, idx) {
    e.stopPropagation();
    if (scaledIndex === idx) {
      collapseAll();
      return;
    }

    videoRefs.current.forEach((v, vIdx) => {
      if (v && vIdx !== idx) v.muted = true;
    });

    const targetVideo = videoRefs.current[idx];
    if (targetVideo) {
      targetVideo.muted = false;
      targetVideo.play().catch(() => {});
    }

    const secEl = sectionRef.current;
    const trackEl = trackRef.current;
    const cardEl = cardRefs.current[idx];
    if (secEl && trackEl && cardEl) {
      const secW = secEl.offsetWidth;
      const cardLeft = cardEl.offsetLeft;
      const cardW = cardEl.offsetWidth;
      const ideal = -(cardLeft - secW / 2 + cardW / 2);
      const maxPan = Math.max(0, trackEl.scrollWidth - secW + 60);
      setPanningX(Math.min(0, Math.max(-maxPan, ideal)));
    }

    setScaledIndex(idx);
    setUnmutedIndex(idx);
  }

  function handleMuteToggle(e, idx) {
    e.stopPropagation();
    const v = videoRefs.current[idx];
    if (!v) return;
    v.muted = !v.muted;
    setUnmutedIndex(v.muted ? null : idx);
  }

  function handleMouseMove(e) {
    setCursorPos({ x: e.clientX, y: e.clientY });
    if (scaledIndex === null && sectionRef.current && trackRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const maxPan = Math.max(0, trackRef.current.scrollWidth - rect.width + 60);
      setPanningX(-(relX * maxPan));
    }
  }

  return (
    <section
      id="video-reviews"
      ref={sectionRef}
      onClick={() => {
        if (scaledIndex !== null) collapseAll();
      }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        setCursorPos({ x: -300, y: -300 });
      }}
      onMouseMove={handleMouseMove}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0].clientX;
        touchStartPanRef.current = panningX;
      }}
      onTouchMove={(e) => {
        if (scaledIndex !== null || !sectionRef.current || !trackRef.current)
          return;
        const diff = e.touches[0].clientX - touchStartXRef.current;
        const maxPan = Math.max(
          0,
          trackRef.current.scrollWidth - sectionRef.current.offsetWidth + 60
        );
        setPanningX(Math.min(0, Math.max(-maxPan, touchStartPanRef.current + diff)));
      }}
      className={`w-full relative overflow-visible select-none py-8 sm:py-10 lg:py-12 bg-white transition-all duration-200 ${
        scaledIndex !== null ? "z-[100]" : "z-30"
      }`}
      style={{
        contain: "none",
        cursor: isHovering ? "none" : "default",
      }}
    >
      <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/25 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-amber-200/20 rounded-full blur-[110px] pointer-events-none" />

      {/* Custom Floating Cursor */}
      <div
        id="video-custom-cursor"
        className={
          !isHovering
            ? "hidden fixed z-[130] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full items-center justify-center transition-all duration-150 ease-out"
            : scaledIndex !== null
            ? "fixed z-[130] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full items-center justify-center transition-all duration-150 ease-out hidden md:flex w-[56px] h-[56px] bg-[#280063] text-white shadow-2xl ring-2 ring-purple-300"
            : "fixed z-[130] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full items-center justify-center transition-all duration-150 ease-out hidden md:flex w-[52px] h-[52px] bg-white text-[#280063] shadow-xl ring-2 ring-purple-200 font-extrabold"
        }
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      >
        <span
          id="video-cursor-label"
          className="text-xs font-black tracking-wider uppercase select-none text-center leading-tight"
        >
          {scaledIndex !== null ? (
            "Close"
          ) : (
            <>
              Watch
              <br />
              Video
            </>
          )}
        </span>
      </div>

      {headerSlot}

      <div className="relative z-20 w-full overflow-visible py-4">
        <div
          id="video-reviews-track"
          ref={trackRef}
          className="flex items-center gap-4 sm:gap-5 px-4 sm:px-8 lg:px-12 will-change-transform overflow-visible"
          style={{
            transform: `translate3d(${panningX}px, 0px, 0px)`,
            transition:
              scaledIndex !== null
                ? "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
                : "transform 0.2s ease-out",
          }}
        >
          {videoItems.map((item, idx) => {
            const isScaled = scaledIndex === idx;
            const isUnmuted = unmutedIndex === idx;
            let sib = "translate3d(0px, 0px, 0px)";
            if (scaledIndex !== null) {
              if (idx < scaledIndex) sib = `translate3d(-${siblingShift}px, 0px, 0px)`;
              else if (idx > scaledIndex) sib = `translate3d(${siblingShift}px, 0px, 0px)`;
            }

            return (
              <div
                key={`${item.id}-${idx}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-vid-idx={idx}
                onClick={(e) => handleCardClick(e, idx)}
                className={`vid-card w-[190px] sm:w-[220px] lg:w-[250px] h-[280px] sm:h-[320px] lg:h-[360px] shrink-0 cursor-pointer relative overflow-hidden select-none will-change-transform bg-slate-950 rounded-2xl border hover:border-purple-400 group ${
                  isScaled ? "border-purple-400" : "border-purple-200/90"
                }`}
                style={{
                  transformOrigin: "50% 50%",
                  transform: isScaled ? "scale(1.75, 1.75)" : `${sib} scale(1, 1)`,
                  zIndex: isScaled ? 120 : 10,
                  boxShadow: isScaled
                    ? "0 30px 80px -15px rgba(46, 8, 84, 0.55), 0 0 0 2px rgba(168, 85, 247, 0.6)"
                    : "0 4px 14px -3px rgba(46, 8, 84, 0.12)",
                  transition:
                    "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), z-index 0.1s ease, box-shadow 0.35s ease",
                }}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={item.videoSrc}
                  poster={item.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="vid-el w-full h-full object-cover select-none pointer-events-none group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-black/40 pointer-events-none" />
                <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10 pointer-events-none">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-black uppercase tracking-tight shadow-md ${item.tagBg}`}
                  >
                    {item.tag}
                  </span>
                  <button
                    type="button"
                    data-vid-idx={idx}
                    onClick={(e) => handleMuteToggle(e, idx)}
                    title={isUnmuted ? "Mute audio" : "Unmute audio"}
                    aria-label="Toggle sound"
                    className="vid-mute-btn w-7 h-7 rounded-full bg-slate-950/75 backdrop-blur-md text-white hover:bg-[#280063] flex items-center justify-center transition-colors pointer-events-auto border border-white/20 cursor-pointer"
                  >
                    {isUnmuted ? (
                      <svg
                        className="w-3.5 h-3.5 text-emerald-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                        <path d="M16 9a5 5 0 0 1 0 6" />
                        <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
                      </svg>
                    ) : (
                      <svg
                        className="w-3.5 h-3.5 text-slate-300"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                        <line x1="22" x2="16" y1="9" y2="15" />
                        <line x1="16" x2="22" y1="9" y2="15" />
                      </svg>
                    )}
                  </button>
                </div>

                <div
                  className={`vid-play-overlay absolute inset-0 flex items-center justify-center pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity${
                    isScaled ? " hidden" : ""
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <svg
                      className="w-4 h-4 ml-0.5 fill-current"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                    </svg>
                  </div>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 z-10 pointer-events-none text-white">
                  <div className="flex items-center gap-1 mb-1">
                    {[0, 1, 2, 3, 4].map((sIdx) => (
                      <StarIcon
                        key={sIdx}
                        className="w-2.5 h-2.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                    <span className="text-xs text-purple-200 font-bold ml-0.5">
                      Video Review
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm tracking-tight text-white leading-snug truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-amber-300 font-semibold truncate leading-tight">
                    {item.exam} • {item.college}
                  </p>
                  <p
                    className={`vid-quote text-xs text-slate-300 mt-1 italic leading-snug ${
                      isScaled ? "line-clamp-none" : "line-clamp-2"
                    }`}
                  >
                    &quot;{item.quote}&quot;
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {footerSlot}
    </section>
  );
}
