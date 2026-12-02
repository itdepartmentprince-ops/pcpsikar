"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FACILITIES_DATA } from "@/data/homeData";

const CARD_GAP = 24;
const FALLBACK_FACILITY_IMG = "/images/uploads/pcp/pcp_classroom_smart_board.png";

export default function FacilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [imgFallbacks, setImgFallbacks] = useState({});
  const containerRef = useRef(null);
  const touchStartXRef = useRef(0);

  useEffect(() => {
    function updateWidth() {
      const cw = containerRef.current?.offsetWidth || 1200;
      setContainerWidth(cw);
    }
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      if (!isHovered) {
        setActiveIndex((prev) => (prev + 1) % FACILITIES_DATA.length);
      }
    }, 4200);
    return () => clearInterval(id);
  }, [isHovered]);

  let cardWidth = 380;
  if (containerWidth < 640) cardWidth = Math.min(330, containerWidth - 48);
  else if (containerWidth < 1024) cardWidth = 340;

  const centerOffset = containerWidth / 2;
  const activeMid = activeIndex * (cardWidth + CARD_GAP) + cardWidth / 2;
  const tx = centerOffset - activeMid;

  return (
    <div className="cv-auto">
      <section
        id="facilities"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="py-10 sm:py-12 lg:py-14 bg-gradient-to-b from-[#f7f2fb] via-[#fbf8fe] to-[#f4edfa] text-slate-900 font-sans relative overflow-hidden select-none border-y border-purple-100/70"
      >
        <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/40 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-amber-200/35 rounded-full blur-[100px] pointer-events-none" />

        <div
          id="facilities-container"
          ref={containerRef}
          className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          <div className="max-w-3xl mx-auto text-center mb-5 sm:mb-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Here Are Some Facilities Why{" "}
              <span className="text-[#280063]">You Should Choose PCP Sikar</span>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 font-normal leading-relaxed max-w-xl mx-auto">
              State-of-the-art infrastructure built for distraction-free NEET &amp; JEE preparation.
            </p>
          </div>

          <div
            id="facilities-viewport"
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const diff = touchStartXRef.current - e.changedTouches[0].clientX;
              if (diff > 50) {
                setActiveIndex((prev) => (prev + 1) % FACILITIES_DATA.length);
              } else if (diff < -50) {
                setActiveIndex(
                  (prev) =>
                    (prev - 1 + FACILITIES_DATA.length) % FACILITIES_DATA.length
                );
              }
            }}
            className="relative w-full overflow-visible py-2 sm:py-3"
          >
            <div
              id="facilities-track"
              className="flex items-stretch transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                gap: `${CARD_GAP}px`,
                transform: `translate3d(${tx}px, 0, 0)`,
              }}
            >
              {FACILITIES_DATA.map((fac, idx) => {
                const isCenter = idx === activeIndex;
                const src = imgFallbacks[fac.number] || fac.image;

                return (
                  <div
                    key={fac.number}
                    data-fac-idx={idx}
                    onClick={() => setActiveIndex(idx)}
                    style={{ width: `${cardWidth}px` }}
                    className={`fac-card shrink-0 rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-500 cursor-pointer relative bg-white text-slate-900 ${
                      isCenter
                        ? "border-2 border-[#280063] shadow-[0_22px_50px_-15px_rgba(46,8,84,0.22)] ring-4 ring-purple-200/80 scale-[1.03] sm:scale-105 z-30"
                        : "border border-purple-100 shadow-[0_4px_20px_-4px_rgba(46,8,84,0.06)] opacity-90 hover:opacity-100 hover:scale-[1.01] hover:shadow-md hover:border-purple-200 z-10"
                    }`}
                  >
                    <div>
                      <h3
                        className={`fac-title text-base sm:text-lg lg:text-xl font-black tracking-tight leading-snug mb-1.5 transition-colors ${
                          isCenter ? "text-[#280063]" : "text-slate-900"
                        }`}
                      >
                        {fac.title}
                      </h3>
                      <p className="text-xs font-normal leading-relaxed mb-3 line-clamp-2 text-slate-600">
                        {fac.desc}
                      </p>
                    </div>
                    <div className="my-1">
                      <div
                        className={`fac-img-box relative w-full aspect-[16/9.5] rounded-xl overflow-hidden border transition-all duration-500 ${
                          isCenter
                            ? "border-purple-200 shadow-sm scale-100"
                            : "border-slate-100 opacity-95"
                        }`}
                      >
                        <Image
                          src={src}
                          alt={fac.title}
                          fill
                          sizes="(max-width: 640px) 330px, 380px"
                          loading="lazy"
                          onError={() =>
                            setImgFallbacks((prev) => ({
                              ...prev,
                              [fac.number]: FALLBACK_FACILITY_IMG,
                            }))
                          }
                          className={`fac-img object-cover transform transition-transform duration-700 ${
                            isCenter ? "scale-105" : "scale-100"
                          }`}
                        />
                        <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between">
                          <span
                            className={`fac-badge text-xs font-bold px-2 py-0.5 rounded-md backdrop-blur-xs shadow-xs ${
                              isCenter
                                ? "bg-[#280063] text-amber-300 border border-purple-400/30"
                                : "bg-black/70 text-white border border-white/20"
                            }`}
                          >
                            {fac.badge}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
