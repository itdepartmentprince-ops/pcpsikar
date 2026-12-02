"use client";

import { useState } from "react";
import { PSAT_STREAM_DETAILS } from "@/data/homeData";
import {
  CheckCircleIcon,
  CheckIcon,
  CompassIcon,
  StethoscopeIcon,
} from "@/components/icons/PcpIcons";

export default function PsatStreamSelector() {
  const [selected, setSelected] = useState("neet");
  const info = PSAT_STREAM_DETAILS[selected];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2" id="psat-stream-tabs">
        <button
          type="button"
          data-stream="neet"
          onClick={() => setSelected("neet")}
          className={`psat-stream-btn px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
            selected === "neet"
              ? "bg-[#280063] text-white shadow-sm"
              : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80"
          }`}
        >
          <StethoscopeIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>NEET-UG Medical</span>
          <CheckIcon
            className={`psat-check w-3.5 h-3.5 text-amber-400${
              selected === "neet" ? "" : " hidden"
            }`}
          />
        </button>

        <button
          type="button"
          data-stream="jee"
          onClick={() => setSelected("jee")}
          className={`psat-stream-btn px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
            selected === "jee"
              ? "bg-[#280063] text-white shadow-sm"
              : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80"
          }`}
        >
          <CompassIcon
            className={`psat-jee-icon w-3.5 h-3.5 shrink-0 ${
              selected === "jee" ? "text-[#FFCC00]" : "text-[#280063]"
            }`}
          />
          <span>IIT-JEE Engineering</span>
          <CheckIcon
            className={`psat-check w-3.5 h-3.5 text-amber-400${
              selected === "jee" ? "" : " hidden"
            }`}
          />
        </button>

        <button
          type="button"
          data-stream="foundation"
          onClick={() => setSelected("foundation")}
          className={`psat-stream-btn px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
            selected === "foundation"
              ? "bg-[#280063] text-white shadow-sm"
              : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80"
          }`}
        >
          <svg
            className="w-3.5 h-3.5 text-amber-400 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
            <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
          </svg>
          <span>Pre-Foundation (5th–10th)</span>
          <CheckIcon
            className={`psat-check w-3.5 h-3.5 text-amber-400${
              selected === "foundation" ? "" : " hidden"
            }`}
          />
        </button>
      </div>

      <div className="text-xs text-slate-600 bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-200/80 inline-flex items-center gap-2 shadow-2xs">
        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        <span id="psat-benefit-text">
          <strong className="text-slate-900">{info.title}:</strong>{" "}
          {info.scholarship} ({info.eligibility})
        </span>
      </div>
    </div>
  );
}
