"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LIVE_ORIGIN, ORBIT_TOPPERS } from "@/data/homeData";
import {
  ArrowRightIcon,
  AtomIcon,
  AwardIcon,
  CheckCircleIcon,
  StethoscopeIcon,
  TrophyIcon,
} from "@/components/icons/PcpIcons";

const cx = 225;
const cy = 270;
const R_main = 195;
const R_orbit = 244;
const R_left = 212;

function getCoord(deg) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: Math.round(cx + R_orbit * Math.cos(rad)),
    y: Math.round(cy + R_orbit * Math.sin(rad)),
  };
}

const slotCoords = {
  top: getCoord(-52),
  upper: getCoord(-26),
  center: getCoord(0),
  lower: getCoord(26),
  bottom: getCoord(52),
};

const arcStart = getCoord(-65);
const arcEnd = getCoord(65);
const centerPointX = slotCoords.center.x;
const centerPointY = slotCoords.center.y;
const mainRimX = cx + R_main;
const mainRimY = cy;
const leftTop = {
  x: Math.round(cx + R_left * Math.cos((215 * Math.PI) / 180)),
  y: Math.round(cy + R_left * Math.sin((215 * Math.PI) / 180)),
};
const leftBottom = {
  x: Math.round(cx + R_left * Math.cos((145 * Math.PI) / 180)),
  y: Math.round(cy + R_left * Math.sin((145 * Math.PI) / 180)),
};
const leftInnerTop = {
  x: Math.round(cx + (R_left - 6) * Math.cos((212 * Math.PI) / 180)),
  y: Math.round(cy + (R_left - 6) * Math.sin((212 * Math.PI) / 180)),
};
const leftInnerBottom = {
  x: Math.round(cx + (R_left - 6) * Math.cos((148 * Math.PI) / 180)),
  y: Math.round(cy + (R_left - 6) * Math.sin((148 * Math.PI) / 180)),
};

function mod(n, m) {
  return ((n % m) + m) % m;
}

export default function ResultsOrbitClient() {
  const [activeTab, setActiveTab] = useState("jee");
  const [activeIndex, setActiveIndex] = useState(0);

  const currentToppers = ORBIT_TOPPERS.filter((t) => t.stream === activeTab);
  const N = currentToppers.length;
  const safeIndex = mod(activeIndex, N);
  const activeTopper = currentToppers[safeIndex];

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % N);
    }, 2200);
    return () => clearInterval(id);
  }, [activeTab, N]);

  const visibleSlots = [
    {
      key: "top",
      topper: currentToppers[mod(safeIndex + 2, N)],
      coord: slotCoords.top,
      isCenter: false,
      idx: mod(safeIndex + 2, N),
    },
    {
      key: "upper",
      topper: currentToppers[mod(safeIndex + 1, N)],
      coord: slotCoords.upper,
      isCenter: false,
      idx: mod(safeIndex + 1, N),
    },
    {
      key: "center",
      topper: activeTopper,
      coord: slotCoords.center,
      isCenter: true,
      idx: safeIndex,
    },
    {
      key: "lower",
      topper: currentToppers[mod(safeIndex - 1, N)],
      coord: slotCoords.lower,
      isCenter: false,
      idx: mod(safeIndex - 1, N),
    },
    {
      key: "bottom",
      topper: currentToppers[mod(safeIndex - 2, N)],
      coord: slotCoords.bottom,
      isCenter: false,
      idx: mod(safeIndex - 2, N),
    },
  ];

  return (
    <>
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
          Proven National Ranks in <span className="text-[#FFCC00]">JEE &amp; NEET</span>
        </h2>
        <div className="mt-5 inline-flex items-center p-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-sm gap-1.5">
          <button
            type="button"
            data-orbit-tab="jee"
            onClick={() => {
              setActiveTab("jee");
              setActiveIndex(0);
            }}
            className={`orbit-tab-btn px-5 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
              activeTab === "jee"
                ? "bg-[#280063] text-white shadow-md shadow-purple-950/40 scale-102"
                : "text-purple-200 hover:text-white hover:bg-white/10"
            }`}
          >
            <AtomIcon className="w-4 h-4 text-amber-300" />
            <span>JEE Achievers</span>
          </button>
          <button
            type="button"
            data-orbit-tab="neet"
            onClick={() => {
              setActiveTab("neet");
              setActiveIndex(0);
            }}
            className={`orbit-tab-btn px-5 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
              activeTab === "neet"
                ? "bg-[#280063] text-white shadow-md shadow-purple-950/40 scale-102"
                : "text-purple-200 hover:text-white hover:bg-white/10"
            }`}
          >
            <StethoscopeIcon className="w-4 h-4 text-emerald-300" />
            <span>NEET Achievers</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Concentric Orbital Stage */}
        <div className="reveal-scroll lg:col-span-6 flex flex-col justify-center items-center">
          <div className="relative w-[360px] sm:w-[540px] h-[390px] sm:h-[540px] flex items-center justify-center overflow-visible">
            <div className="absolute w-[540px] h-[540px] origin-center scale-[0.70] sm:scale-100 transition-transform duration-300">
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                viewBox="0 0 540 540"
                id="orbit-svg"
              >
                <path
                  d={`M ${arcStart.x} ${arcStart.y} A ${R_orbit} ${R_orbit} 0 0 1 ${arcEnd.x} ${arcEnd.y}`}
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.85"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                <g>
                  <line
                    x1={mainRimX}
                    y1={mainRimY}
                    x2={centerPointX - 31}
                    y2={centerPointY}
                    stroke="#ffffff"
                    strokeWidth="5"
                    strokeOpacity="0.3"
                    strokeLinecap="round"
                  />
                  <line
                    x1={mainRimX}
                    y1={mainRimY}
                    x2={centerPointX - 31}
                    y2={centerPointY}
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`${centerPointX - 42},${centerPointY - 6} ${
                      centerPointX - 31
                    },${centerPointY} ${centerPointX - 42},${centerPointY + 6}`}
                    fill="#ffffff"
                    stroke="#280063"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx={mainRimX}
                    cy={mainRimY}
                    r="4.5"
                    fill="#ffffff"
                    stroke="#280063"
                    strokeWidth="2"
                  />
                </g>
                <g>
                  <circle
                    cx={leftTop.x}
                    cy={leftTop.y}
                    r="5.5"
                    fill="white"
                    stroke="white"
                    strokeWidth="2.2"
                  />
                  <circle cx={leftTop.x} cy={leftTop.y} r="2" fill="#280063" />
                  <path
                    d={`M ${leftTop.x} ${leftTop.y} A ${R_left} ${R_left} 0 0 0 ${leftBottom.x} ${leftBottom.y}`}
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeOpacity="0.85"
                  />
                  <path
                    d={`M ${leftInnerTop.x} ${leftInnerTop.y} A ${
                      R_left - 6
                    } ${R_left - 6} 0 0 0 ${leftInnerBottom.x} ${leftInnerBottom.y}`}
                    fill="none"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeOpacity="0.5"
                  />
                  <circle
                    cx={leftBottom.x}
                    cy={leftBottom.y}
                    r="5.5"
                    fill="white"
                    stroke="white"
                    strokeWidth="2.2"
                  />
                  <circle cx={leftBottom.x} cy={leftBottom.y} r="2" fill="#280063" />
                </g>
              </svg>

              {/* Main Center Showcase Circle */}
              <div
                className="absolute rounded-full p-2.5 bg-white/20 backdrop-blur-md shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] flex items-center justify-center shrink-0 z-20 group border-2 border-white/60"
                style={{ left: "30px", top: "75px", width: "390px", height: "390px" }}
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-white border-4 border-white shadow-2xl">
                  <Image
                    id="orbit-main-img"
                    src={activeTopper.image}
                    alt={activeTopper.name}
                    width={340}
                    height={340}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-all duration-500 ease-out transform scale-100 group-hover:scale-103"
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-white/90 drop-shadow-md text-xs font-black tracking-widest uppercase select-none pointer-events-none z-20">
                    <span>With XII</span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 pt-8 pb-3.5 px-4 bg-gradient-to-t from-white via-white/95 via-white/85 to-transparent flex flex-col items-center text-center text-slate-900 z-20 transition-all duration-300">
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-purple-100 border border-purple-200 text-[#280063] text-xs font-black uppercase tracking-wider mb-1 shadow-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span id="orbit-main-pill">
                        {activeTopper.rank} • {activeTopper.exam}
                      </span>
                    </div>
                    <h3
                      id="orbit-main-name"
                      className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight mb-2"
                    >
                      {activeTopper.name}
                    </h3>
                    <a
                      href={`${LIVE_ORIGIN}/category/jee-coachings`}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#280063] text-white font-black text-xs shadow-md hover:shadow-purple-500/30 transition-all hover:scale-105 active:scale-95"
                    >
                      <span>View Rank Story</span>
                      <ArrowRightIcon className="w-3 h-3 text-purple-200" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Orbital Arc Thumbnails */}
              <div
                id="orbit-arc-thumbs"
                className="absolute inset-0 pointer-events-none z-30"
              >
                {visibleSlots.map((slot) => {
                  const thumbSize = slot.isCenter ? 62 : 56;
                  const ringCls = slot.isCenter
                    ? "border-white ring-4 ring-white shadow-[0_0_22px_rgba(255,255,255,0.7)]"
                    : "border-white ring-2 ring-white/70 shadow-[0_0_12px_rgba(255,255,255,0.4)] hover:ring-white hover:scale-105";
                  return (
                    <button
                      key={slot.topper.id}
                      type="button"
                      data-topper-idx={slot.idx}
                      onClick={() => setActiveIndex(slot.idx)}
                      className={`orbit-thumb-btn pointer-events-auto absolute rounded-full flex items-center justify-center cursor-pointer ${
                        slot.isCenter ? "z-40" : "z-20 hover:opacity-100"
                      }`}
                      style={{
                        left: `${slot.coord.x}px`,
                        top: `${slot.coord.y}px`,
                        transform: "translate(-50%, -50%)",
                        width: `${thumbSize}px`,
                        height: `${thumbSize}px`,
                        transition:
                          "left 0.65s cubic-bezier(0.34, 1.25, 0.64, 1), top 0.65s cubic-bezier(0.34, 1.25, 0.64, 1), opacity 0.4s ease-out",
                      }}
                      title={`${slot.topper.name} - ${slot.topper.rank}`}
                      aria-label={`Select ${slot.topper.name}`}
                    >
                      {slot.isCenter && (
                        <span className="absolute -inset-2 rounded-full border-2 border-white animate-ping opacity-90 pointer-events-none" />
                      )}
                      <div
                        style={{ width: `${thumbSize}px`, height: `${thumbSize}px` }}
                        className={`relative rounded-full overflow-hidden border-2 transition-all ${ringCls}`}
                      >
                        <Image
                          src={slot.topper.image}
                          alt={slot.topper.name}
                          width={56}
                          height={56}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {slot.isCenter && (
                        <span className="absolute -bottom-2 -right-1 px-2.5 py-0.5 rounded-full bg-white text-[#280063] text-xs font-black uppercase shadow-md border border-purple-200 whitespace-nowrap">
                          {slot.topper.rank}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Topper Narrative */}
        <div className="reveal-scroll lg:col-span-6 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/15 shadow-2xs w-fit mb-3">
            <TrophyIcon className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span id="orbit-spotlight-badge">
              National Benchmark Spotlight • {activeTopper.badge}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white tracking-tight leading-tight">
            <span id="orbit-detail-name">{activeTopper.name}</span>:{" "}
            <span
              id="orbit-detail-rank-exam"
              className="text-amber-300 underline decoration-amber-400/40 decoration-4 underline-offset-4"
            >
              {activeTopper.rank} in {activeTopper.exam}
            </span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
            <div className="aquafix-card-hover p-3 rounded-xl bg-white border border-purple-200/90 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Examination
              </span>
              <span
                id="orbit-stat-exam"
                className="text-xs sm:text-[13px] font-black text-slate-900 mt-0.5 block truncate"
              >
                {activeTopper.exam}
              </span>
            </div>
            <div className="aquafix-card-hover p-3 rounded-xl bg-white border border-purple-200/90 shadow-xs">
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block">
                All India Rank
              </span>
              <span
                id="orbit-stat-rank"
                className="text-xs sm:text-[13px] font-black text-[#280063] mt-0.5 block truncate"
              >
                {activeTopper.rank}
              </span>
            </div>
            <div className="aquafix-card-hover p-3 rounded-xl bg-white border border-purple-200/90 shadow-xs">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">
                Score / %tile
              </span>
              <span
                id="orbit-stat-score"
                className="text-xs sm:text-[13px] font-black text-emerald-700 mt-0.5 block truncate"
              >
                {activeTopper.score}
              </span>
            </div>
            <div className="aquafix-card-hover p-3 rounded-xl bg-white border border-purple-200/90 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Premier Campus
              </span>
              <span
                id="orbit-stat-college"
                className="text-xs sm:text-[13px] font-black text-slate-900 mt-0.5 block truncate"
              >
                {activeTopper.college}
              </span>
            </div>
          </div>

          <div className="aquafix-card-hover mt-4 p-4 rounded-2xl bg-white border border-purple-200/80 shadow-sm relative overflow-hidden">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#280063] shrink-0 shadow-xs">
                <Image
                  id="orbit-story-img"
                  src={activeTopper.image}
                  alt={activeTopper.name}
                  width={40}
                  height={40}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4
                    id="orbit-story-title"
                    className="text-sm font-black text-slate-900"
                  >
                    {activeTopper.name}&apos;s Success Journey
                  </h4>
                  <span
                    id="orbit-story-batch"
                    className="px-2 py-0.5 rounded-full bg-purple-50 border border-purple-200 text-[#280063] text-xs font-bold"
                  >
                    {activeTopper.batch}
                  </span>
                </div>
                <p
                  id="orbit-story-text"
                  className="text-xs sm:text-[13px] text-slate-700 mt-1.5 leading-relaxed font-normal"
                >
                  &quot;{activeTopper.story}&quot;
                </p>
              </div>
            </div>
            <div className="mt-3 pt-2.5 border-t border-purple-100 flex items-center gap-2 text-xs text-[#280063] font-bold">
              <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Classroom Verified Student • Supervised Mentorship</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-5 pt-3 border-t border-white/15">
            <a
              href={`${LIVE_ORIGIN}/results`}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#FFCC00] text-[#280063] font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:scale-102 active:scale-98"
            >
              <span>Explore All Merit Lists</span>
              <ArrowRightIcon className="w-4 h-4 text-[#280063]" />
            </a>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-purple-200/90 shadow-xs">
              <AwardIcon className="w-4 h-4 text-[#280063] shrink-0" />
              <span className="text-xs font-bold text-slate-800">
                AIR 1 Verified in NEET • 720/720
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
