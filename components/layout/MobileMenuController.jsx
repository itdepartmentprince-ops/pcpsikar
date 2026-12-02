"use client";

import { createContext, useContext, useState } from "react";
import Link from "next/link";
import { LIVE_ORIGIN, NAV_DROPDOWNS } from "@/data/homeData";
import NavbarSearch from "@/components/layout/NavbarSearch";
import {
  ChevronDownIcon,
  CloseXIcon,
  FacebookIcon,
  InstagramIcon,
  PlayStoreIcon,
  TelegramIcon,
  YoutubeIcon,
} from "@/components/icons/PcpIcons";

const MobileMenuContext = createContext({
  isOpen: false,
  toggle: () => {},
  close: () => {},
});

export function MobileMenuProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <MobileMenuContext.Provider
      value={{
        isOpen,
        toggle: () => setIsOpen((prev) => !prev),
        close: () => setIsOpen(false),
      }}
    >
      {children}
    </MobileMenuContext.Provider>
  );
}

export function MobileMenuToggleButton() {
  const { isOpen, toggle } = useContext(MobileMenuContext);

  return (
    <button
      id="mobile-menu-toggle"
      type="button"
      onClick={toggle}
      aria-label="Toggle mobile menu"
      aria-expanded={isOpen}
      className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
    >
      <svg
        id="mobile-icon-menu"
        className={`h-6 w-6${isOpen ? " hidden" : ""}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 5h16" />
        <path d="M4 12h16" />
        <path d="M4 19h16" />
      </svg>
      <CloseXIcon
        id="mobile-icon-close"
        className={`h-6 w-6${isOpen ? "" : " hidden"}`}
      />
    </button>
  );
}

export function MobileMenuDrawer() {
  const { isOpen, close } = useContext(MobileMenuContext);
  const [openSubs, setOpenSubs] = useState({});

  function toggleSub(id) {
    setOpenSubs((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div
      id="mobile-menu-drawer"
      className={`${
        isOpen ? "" : "hidden "
      }lg:hidden border-t border-purple-200/80 bg-[#faf7ff] py-4 absolute left-0 right-0 top-[52px] sm:top-[58px] shadow-2xl max-h-[calc(100vh-74px)] overflow-y-auto z-50`}
    >
      <NavbarSearch variant="mobile" />

      <div className="flex flex-col px-4 space-y-1">
        <Link
          href="/"
          onClick={close}
          className="mobile-nav-close px-4 py-2.5 text-[15px] decoration-transparent transition-colors text-[#280063] font-bold"
        >
          Home
        </Link>

        {NAV_DROPDOWNS.slice(0, 2).map((item) => {
          const subOpen = Boolean(openSubs[item.mobId]);
          return (
            <div
              key={item.id}
              className="rounded-xl overflow-hidden border border-slate-100"
            >
              <div className="flex items-center justify-between bg-purple-50/50 hover:bg-purple-100/50 transition-colors">
                <a
                  href={item.href}
                  className="flex-1 px-4 py-3 text-[15px] font-semibold text-slate-800 hover:text-[#280063]"
                >
                  {item.label}
                </a>
                <button
                  type="button"
                  onClick={() => toggleSub(item.mobId)}
                  className="mobile-submenu-btn p-3 text-slate-500 hover:text-[#280063] bg-transparent border-none"
                  aria-label={item.mobAriaLabel}
                  data-target={item.mobId}
                >
                  <ChevronDownIcon
                    className={`w-5 h-5 transition-transform duration-200${
                      subOpen ? " rotate-180 text-[#280063]" : ""
                    }`}
                  />
                </button>
              </div>
              <div
                id={item.mobId}
                className={`${
                  subOpen ? "" : "hidden "
                }bg-white px-4 py-3 space-y-4 border-t border-slate-100`}
              >
                {item.columns.map((col, cIdx) => (
                  <div
                    key={col.heading}
                    className={`space-y-1${
                      cIdx > 0 ? " pt-2.5 border-t border-slate-100" : ""
                    }`}
                  >
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#280063] block mb-1">
                      {col.heading}
                    </span>
                    {col.links.map((lnk) => (
                      <a
                        key={lnk.label}
                        href={lnk.href}
                        onClick={lnk.isHashClose ? close : undefined}
                        className="block py-1.5 text-[13.5px] font-medium text-slate-700 hover:text-[#280063]"
                      >
                        {lnk.label}
                      </a>
                    ))}
                  </div>
                ))}
                {item.hasReportCard && (
                  <div className="pt-2">
                    <a
                      href={`${LIVE_ORIGIN}/compare-neet-coaching-programs-beyond-results`}
                      className="block p-3 rounded-xl bg-[#280063] transition-colors text-white text-xs font-semibold shadow-sm"
                    >
                      <div className="flex items-center justify-between text-[10px] text-[#FFCC00] font-extrabold uppercase mb-1">
                        <span>2026 Index</span>
                        <span>Annual Report →</span>
                      </div>
                      <p className="text-white text-xs font-bold leading-snug">
                        Where the top institutes stand in Sikar
                      </p>
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <a
          href={`${LIVE_ORIGIN}/fee-structure`}
          className="px-4 py-2.5 text-[15px] decoration-transparent transition-colors text-slate-700 hover:text-[#280063] font-medium"
        >
          Fee Structure
        </a>
        <a
          href={`${LIVE_ORIGIN}/jaipur`}
          className="px-4 py-2.5 text-[15px] decoration-transparent transition-colors text-slate-700 hover:text-[#280063] font-medium"
        >
          PCP Jaipur
        </a>

        {NAV_DROPDOWNS.slice(2).map((item) => {
          const subOpen = Boolean(openSubs[item.mobId]);
          return (
            <div
              key={item.id}
              className="rounded-xl overflow-hidden border border-slate-100"
            >
              <div className="flex items-center justify-between bg-purple-50/50 hover:bg-purple-100/50 transition-colors">
                {item.href ? (
                  <a
                    href={item.href}
                    className="flex-1 px-4 py-3 text-[15px] font-semibold text-slate-800 hover:text-[#280063]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleSub(item.mobId)}
                    className="mobile-submenu-btn flex-1 px-4 py-3 text-left text-[15px] font-semibold text-slate-800 bg-transparent border-none"
                    data-target={item.mobId}
                  >
                    {item.label}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => toggleSub(item.mobId)}
                  className="mobile-submenu-btn p-3 text-slate-500 hover:text-[#280063] bg-transparent border-none"
                  aria-label={item.mobAriaLabel}
                  data-target={item.mobId}
                >
                  <ChevronDownIcon
                    className={`w-5 h-5 transition-transform duration-200${
                      subOpen ? " rotate-180 text-[#280063]" : ""
                    }`}
                  />
                </button>
              </div>
              <div
                id={item.mobId}
                className={`${
                  subOpen ? "" : "hidden "
                }bg-white px-4 py-3 space-y-4 border-t border-slate-100`}
              >
                {item.columns.map((col, cIdx) => (
                  <div
                    key={col.heading}
                    className={`space-y-1${
                      cIdx > 0 ? " pt-2.5 border-t border-slate-100" : ""
                    }`}
                  >
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#280063] block mb-1">
                      {col.heading}
                    </span>
                    {col.links.map((lnk) => (
                      <a
                        key={lnk.label}
                        href={lnk.href}
                        onClick={lnk.isHashClose ? close : undefined}
                        className={`${
                          lnk.isHashClose ? "mobile-nav-close " : ""
                        }block py-1.5 text-[13.5px] font-medium text-slate-700 hover:text-[#280063]`}
                      >
                        {lnk.label}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <a
          href={`${LIVE_ORIGIN}/contact`}
          className="px-4 py-2.5 text-[15px] decoration-transparent transition-colors text-slate-700 hover:text-[#280063] font-medium"
        >
          Contact Us
        </a>
      </div>

      {/* Mobile Bottom Apps, Socials & Buttons */}
      <div className="px-5 pt-4 mt-4 border-t border-purple-200/90 flex flex-col gap-3">
        <div className="p-3 rounded-xl bg-purple-50 border border-purple-200/80">
          <div className="flex items-center justify-between text-xs font-bold text-[#280063] mb-2">
            <span className="flex items-center gap-1.5">
              <PlayStoreIcon className="w-4 h-4 shrink-0" />
              PCP Official Apps
            </span>
            <span className="text-[10px] uppercase font-black bg-purple-200/80 px-1.5 py-0.5 rounded text-[#280063]">
              Free
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <a
              href="https://play.google.com/store/apps/details?id=com.tucmxt.krjete&hl=en_IN"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-2.5 rounded-lg bg-white border border-purple-200 flex items-center justify-center gap-1.5 font-bold text-xs text-[#280063] shadow-2xs hover:bg-purple-100"
            >
              <PlayStoreIcon className="w-3.5 h-3.5 shrink-0" />
              <span>PCP AIR</span>
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.princeeduhub&hl=en_IN"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-2.5 rounded-lg bg-white border border-purple-200 flex items-center justify-center gap-1.5 font-bold text-xs text-[#280063] shadow-2xs hover:bg-purple-100"
            >
              <PlayStoreIcon className="w-3.5 h-3.5 shrink-0" />
              <span>PCP Sikar</span>
            </a>
          </div>
        </div>

        <div className="flex items-center justify-around py-2">
          <a
            href="https://www.youtube.com/@PCPSikar"
            target="_blank"
            rel="noopener noreferrer"
            title="YouTube"
            className="p-2 hover:scale-125 transition-transform flex items-center justify-center"
          >
            <YoutubeIcon className="w-6 h-4.5" />
          </a>
          <a
            href="https://www.instagram.com/pcpsikar/"
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
            className="p-2 hover:scale-125 transition-transform flex items-center justify-center"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
          <a
            href="https://www.facebook.com/PCPSikarOfficial/"
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook"
            className="p-2 text-[#1877f2] hover:scale-125 transition-transform"
          >
            <FacebookIcon className="w-5 h-5 fill-current" />
          </a>
          <a
            href="https://t.me/pcpsikar"
            target="_blank"
            rel="noopener noreferrer"
            title="Telegram"
            className="p-2 text-[#24a1de] hover:scale-125 transition-transform"
          >
            <TelegramIcon className="w-5 h-5 fill-current" />
          </a>
        </div>

        <a
          href={`${LIVE_ORIGIN}/login`}
          className="flex items-center justify-center py-2.5 px-5 rounded-xl border border-[#280063] bg-white text-slate-900 hover:text-[#280063] font-semibold text-sm transition-all shadow-2xs text-center"
        >
          <span>My Account (Student / Parent Login)</span>
        </a>
        <a
          href={`${LIVE_ORIGIN}/contact`}
          className="flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl border border-[#280063] bg-purple-50/80 hover:bg-purple-100 text-[#280063] font-bold text-sm transition-all shadow-2xs text-center"
        >
          <span>Contact PCP Sikar Helpline</span>
        </a>
      </div>
    </div>
  );
}
