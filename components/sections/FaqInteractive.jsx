"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/data/homeData";
import { ChevronDownIcon } from "@/components/icons/PcpIcons";

const CATEGORIES = [
  { key: "all", label: "All Questions" },
  { key: "admissions", label: "Admissions & Fees" },
  { key: "academics", label: "NEET & JEE Academics" },
  { key: "hostel", label: "Hostels & Campus" },
];

export default function FaqInteractive({ leftTopSlot, leftBottomSlot }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openIndex, setOpenIndex] = useState(0);

  const filtered =
    activeCategory === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((f) => f.category === activeCategory);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative">
      {/* Left Sticky Column */}
      <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-5">
        {leftTopSlot}

        <div
          className="reveal-scroll is-revealed flex flex-wrap gap-2 pt-1"
          id="faq-category-tabs"
        >
          {CATEGORIES.map((cat) => {
            const act = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                data-faq-cat={cat.key}
                onClick={() => {
                  setActiveCategory(cat.key);
                  setOpenIndex(0);
                }}
                className={`faq-cat-btn px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                  act
                    ? "bg-[#280063] text-white shadow-xs"
                    : "bg-white border border-purple-200/90 text-slate-700 hover:border-[#280063] hover:text-[#280063]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {leftBottomSlot}
      </div>

      {/* Right Column: Interactive Accordion Cards */}
      <div className="lg:col-span-7 space-y-2.5" id="faq-accordion-list">
        {filtered.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.q}
              className="reveal-scroll is-revealed"
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              <div
                className={`faq-card-shell group rounded-2xl transition-all duration-300 border ${
                  isOpen
                    ? "bg-white border-[#280063] ring-2 ring-purple-100/90 shadow-md shadow-purple-500/5"
                    : "bg-white/80 border-purple-100/90 hover:border-purple-300 hover:bg-white shadow-2xs"
                }`}
              >
                <button
                  type="button"
                  data-faq-idx={idx}
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="faq-item-btn w-full px-4 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between text-left focus:outline-none focus:ring-0 border-none bg-transparent cursor-pointer"
                >
                  <span
                    className={`faq-q-text font-semibold text-sm sm:text-[15px] pr-4 transition-colors duration-200 ${
                      isOpen
                        ? "text-[#280063] font-bold"
                        : "text-slate-800 group-hover:text-[#280063]"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <div
                    className={`faq-chev-pill shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-[#280063] text-white rotate-180 shadow-xs"
                        : "bg-purple-50 text-[#280063] group-hover:bg-purple-100"
                    }`}
                  >
                    <ChevronDownIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </div>
                </button>
                <div
                  className={`faq-answer-body overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-4 pb-3.5 sm:px-5 sm:pb-4 pt-0.5">
                    <div className="w-full h-px bg-purple-50 mb-2" />
                    <p className="text-slate-700 text-sm leading-relaxed font-normal m-0">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
