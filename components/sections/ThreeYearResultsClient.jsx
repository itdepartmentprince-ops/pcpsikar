"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LIVE_ORIGIN, THREE_YEAR_RESULTS } from "@/data/homeData";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
} from "@/components/icons/PcpIcons";

function InnerSlideCarousel({ slides }) {
  const [cur, setCur] = useState(0);
  const [hovered, setHovered] = useState(false);
  const total = slides.length;

  useEffect(() => {
    if (total <= 1) return;
    const id = setInterval(() => {
      if (!hovered) {
        setCur((prev) => (prev + 1) % total);
      }
    }, 3600);
    return () => clearInterval(id);
  }, [hovered, total]);

  function setSlide(idx) {
    setCur((idx + total) % total);
  }

  return (
    <div
      className="ty-inner-carousel w-full mt-4 sm:mt-5 rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden bg-slate-900 relative group select-none"
      data-total={total}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-full aspect-[16/8] sm:aspect-[16/7.5] md:aspect-[16/7] overflow-hidden bg-slate-950">
        {slides.map((s, sIdx) => {
          const active = sIdx === cur;
          return (
            <div
              key={s.title}
              data-slide-idx={sIdx}
              className={`ty-slide absolute inset-0 transition-all duration-700 ease-in-out ${
                active
                  ? "opacity-100 scale-100 z-10"
                  : "opacity-0 scale-98 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="(max-width: 640px) 100vw, 880px"
                loading="lazy"
                className="object-cover object-center transform transition-transform duration-1000 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-2.5 sm:bottom-3.5 left-3 sm:left-4 right-3 sm:right-4 flex flex-wrap items-center justify-between gap-2 text-white pointer-events-none z-10">
                <span className="text-xs font-bold bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/20 shadow-xs">
                  {s.title}
                </span>
                <span className="text-xs font-semibold text-amber-300 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md border border-amber-300/20">
                  {s.subtitle}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={(e) => {
          e.stopPropagation();
          setSlide(cur - 1);
        }}
        className="ty-prev absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md cursor-pointer z-20 hover:scale-105 active:scale-95"
      >
        <ChevronLeftIcon className="w-4 h-4 text-slate-900" />
      </button>

      <button
        type="button"
        aria-label="Next slide"
        onClick={(e) => {
          e.stopPropagation();
          setSlide(cur + 1);
        }}
        className="ty-next absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md cursor-pointer z-20 hover:scale-105 active:scale-95"
      >
        <ChevronRightIcon className="w-4 h-4 text-slate-900" />
      </button>

      <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20 pointer-events-auto bg-black/40 backdrop-blur-xs px-2 py-1 rounded-full border border-white/10">
        {slides.map((_, dIdx) => (
          <button
            key={dIdx}
            type="button"
            data-dot-idx={dIdx}
            aria-label={`Go to slide ${dIdx + 1}`}
            onClick={(e) => {
              e.stopPropagation();
              setSlide(dIdx);
            }}
            className={`ty-dot h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              dIdx === cur
                ? "w-4 bg-amber-400"
                : "w-1.5 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

const CARD_GAP = 28;

export default function ThreeYearResultsClient({ headingSlot }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(840);
  const containerRef = useRef(null);

  useEffect(() => {
    function calcWidth() {
      const cw = containerRef.current?.offsetWidth;
      if (!cw) return;
      if (cw < 640) setCardWidth(Math.max(260, cw - 32));
      else if (cw < 1024) setCardWidth(Math.min(680, cw - 80));
      else setCardWidth(Math.min(880, Math.floor(cw * 0.74)));
    }
    calcWidth();
    window.addEventListener("resize", calcWidth);
    return () => window.removeEventListener("resize", calcWidth);
  }, []);

  const step = cardWidth + CARD_GAP;

  return (
    <div
      id="three-year-container"
      ref={containerRef}
      className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
    >
      <div className="max-w-4xl mx-auto text-center mb-6 sm:mb-8">
        {headingSlot}

        <div className="flex justify-center mt-5 px-2">
          <div
            id="three-year-tabs"
            className="grid grid-cols-4 sm:flex sm:items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs w-full max-w-md sm:max-w-max mx-auto select-none"
          >
            {THREE_YEAR_RESULTS.map((item, idx) => {
              const isAct = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-idx={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`ty-tab-btn px-1.5 sm:px-4 py-1.5 rounded-full text-xs text-center transition-all whitespace-nowrap cursor-pointer ${
                    isAct
                      ? "bg-[#280063] text-white shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-purple-50/60 font-medium"
                  }`}
                >
                  <span>{item.tabLabel}</span>
                </button>
              );
            })}
            <div className="h-4 w-px bg-slate-200 mx-1 hidden sm:block" />
            <a
              href={`${LIVE_ORIGIN}/results`}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-purple-50 text-[#280063] hover:bg-purple-100 border border-purple-200/80 transition-colors whitespace-nowrap"
            >
              <DownloadIcon className="w-3.5 h-3.5 text-[#280063]" />
              <span>Brochure</span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative w-full overflow-visible py-2">
        <div
          id="three-year-track"
          className="flex items-stretch transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            gap: `${CARD_GAP}px`,
            transform: `translate3d(-${activeIndex * step}px, 0, 0)`,
          }}
        >
          {THREE_YEAR_RESULTS.map((card, idx) => {
            const isAct = idx === activeIndex;
            return (
              <div
                key={card.id}
                data-card-idx={idx}
                onClick={() => setActiveIndex(idx)}
                style={{ width: `${cardWidth}px` }}
                className={`ty-card shrink-0 rounded-2xl sm:rounded-3xl bg-white border ${card.themeBorder} shadow-sm p-5 sm:p-6 lg:p-7 flex flex-col justify-between cursor-pointer transition-all duration-300 ${
                  isAct
                    ? "ring-2 ring-[#280063]/40 shadow-md opacity-100 scale-100"
                    : "opacity-70 hover:opacity-95 hover:scale-[1.008]"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-2xs">
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-black ${card.badgeBg}`}
                      >
                        {card.stream} {card.year}
                      </span>
                      <span className="text-slate-700 font-semibold text-xs">
                        {card.badgeText}
                      </span>
                    </div>
                    <a
                      href={card.ctaLink}
                      onClick={(e) => e.stopPropagation()}
                      className="ty-cta-link inline-flex items-center gap-1 text-xs font-bold text-[#280063] transition-colors group shrink-0"
                    >
                      <span>{card.ctaText}</span>
                      <ArrowRightIcon className="w-3.5 h-3.5 text-[#280063] transform group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                    {card.heading}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                    {card.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {card.tags.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/80"
                      >
                        <CheckCircleIcon className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <InnerSlideCarousel slides={card.slides} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
