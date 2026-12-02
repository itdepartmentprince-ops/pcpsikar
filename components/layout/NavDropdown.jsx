"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/icons/PcpIcons";

export default function NavDropdown({ id, label, href, ariaLabel, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const leaveTimerRef = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") setIsOpen(false);
    }
    function handleOutside(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleOutside);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  function handleMouseEnter() {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setIsOpen(true);
  }

  function handleMouseLeave() {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => setIsOpen(false), 240);
  }

  function handlePanelClick(e) {
    const anchor = e.target.closest("a.mega-close-link");
    if (anchor) setIsOpen(false);
  }

  return (
    <div
      ref={rootRef}
      className="group h-full flex items-center nav-dropdown-item"
      data-dropdown={id}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative h-full flex items-center shrink-0">
        {href ? (
          <div className="flex items-center whitespace-nowrap shrink-0">
            <a
              href={href}
              className="text-[12px] xl:text-[12.5px] 2xl:text-[13px] pl-1.5 pr-0.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 decoration-transparent text-slate-700 hover:text-[#280063] font-medium"
            >
              <span className="whitespace-nowrap">{label}</span>
            </a>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsOpen((prev) => !prev);
              }}
              className="nav-dropdown-toggle pr-1.5 pl-0.5 py-1.5 text-slate-500 hover:text-[#280063] cursor-pointer bg-transparent border-none outline-none shrink-0"
              aria-label={ariaLabel}
              aria-expanded={isOpen}
            >
              <ChevronDownIcon
                className={`nav-chevron w-3.5 h-3.5 transition-transform duration-200 shrink-0 group-hover:rotate-180 group-hover:text-[#280063] ${
                  isOpen ? "rotate-180 text-[#280063]" : ""
                }`}
              />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsOpen((prev) => !prev);
            }}
            className="nav-dropdown-toggle flex items-center gap-0.5 text-[12px] xl:text-[12.5px] 2xl:text-[13px] px-1.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer bg-transparent outline-none text-slate-700 hover:text-[#280063] font-medium"
            aria-expanded={isOpen}
          >
            <span className="whitespace-nowrap">{label}</span>
            <ChevronDownIcon
              className={`nav-chevron w-3.5 h-3.5 transition-transform duration-200 shrink-0 text-slate-500 group-hover:rotate-180 group-hover:text-[#280063] ${
                isOpen ? "rotate-180 text-[#280063]" : ""
              }`}
            />
          </button>
        )}
      </div>

      <div
        style={{ left: 0, right: 0, marginLeft: "auto", marginRight: "auto" }}
        onClick={handlePanelClick}
        className={`mega-menu-panel ${
          isOpen ? "is-open " : ""
        }absolute top-full left-0 right-0 mx-auto w-[min(1340px,calc(100vw-32px))] max-h-[82vh] overflow-y-auto overscroll-contain bg-white border border-purple-200/90 rounded-2xl shadow-[0_25px_60px_-15px_rgba(46,16,101,0.12),0_0_0_1px_rgba(46,16,101,0.06)] bg-gradient-to-b from-white via-purple-50/25 to-purple-50/40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] z-50 p-6 sm:p-7 lg:p-8 before:absolute before:-top-4 before:left-0 before:right-0 before:h-4 before:content-[''] opacity-0 invisible pointer-events-none translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto group-hover:translate-y-0`}
      >
        {children}
      </div>
    </div>
  );
}
