import Image from "next/image";
import Link from "next/link";
import { LIVE_ORIGIN, NAV_DROPDOWNS } from "@/data/homeData";
import { ArrowRightIcon } from "@/components/icons/PcpIcons";
import MegaMenuSideWidgets from "@/components/layout/MegaMenuSideWidgets";
import NavDropdown from "@/components/layout/NavDropdown";
import NavbarSearch from "@/components/layout/NavbarSearch";
import {
  MobileMenuDrawer,
  MobileMenuProvider,
  MobileMenuToggleButton,
} from "@/components/layout/MobileMenuController";

function MegaMenuContent({ columns }) {
  return (
    <>
      <div className="grid grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="col-span-12 lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-5 lg:gap-6">
          {columns.map((col) => (
            <div key={col.heading} className="flex flex-col space-y-1">
              <h4 className="text-[13.5px] font-black uppercase tracking-wider text-[#280063] pb-1.5 mb-2.5 border-b border-purple-100">
                {col.heading}
              </h4>
              {col.links.map((lnk) => (
                <a
                  key={lnk.label}
                  href={lnk.href}
                  className={`${
                    lnk.isHashClose ? "mega-close-link " : ""
                  }text-[13.5px] text-slate-700 hover:text-[#280063] hover:translate-x-1 transition-all py-1.5 block font-medium leading-snug`}
                >
                  {lnk.label}
                </a>
              ))}
            </div>
          ))}
        </div>
        <MegaMenuSideWidgets />
      </div>

      <div className="mt-6 pt-3.5 border-t border-purple-150/80 flex flex-col sm:flex-row items-center justify-between gap-3 bg-gradient-to-r from-purple-50/80 via-white to-purple-50/80 -mx-6 -mb-6 sm:-mx-7 sm:-mb-7 lg:-mx-8 lg:-mb-8 px-6 py-3.5 rounded-b-2xl">
        <div className="flex items-center gap-2.5 text-xs text-slate-700">
          <span className="px-2 py-0.5 rounded font-black text-[10px] uppercase bg-[#280063] text-white">
            P-SAT 2026-27
          </span>
          <span className="font-medium text-slate-700">
            Admissions &amp; Up to 100% Scholarship Test open for NEET, JEE &amp; Foundation batches.
          </span>
        </div>
        <a
          href="#psat-test-series"
          className="mega-close-link inline-flex items-center gap-1.5 text-xs font-bold text-[#280063] hover:text-purple-800 hover:underline shrink-0"
        >
          <span>Register For Scholarship</span>
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </a>
      </div>
    </>
  );
}

export default function Navbar() {
  const [coursesMenu, resultsMenu, campusesMenu, aboutMenu] = NAV_DROPDOWNS;

  return (
    <header
      className="sticky top-0 left-0 right-0 z-50 w-full bg-[#ffffff] border-b border-slate-200/90 shadow-[0_2px_12px_-3px_rgba(0,0,0,0.06)] transition-all duration-200 font-sans text-slate-800"
      style={{ backgroundColor: "#ffffff" }}
    >
      <MobileMenuProvider>
        <div
          id="main-nav-bar"
          className="w-full max-w-[1520px] mx-auto px-3 sm:px-5 lg:px-6 relative"
        >
          <nav className="flex items-center justify-between h-[52px] sm:h-[58px] gap-1.5 xl:gap-2">
            {/* Official Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-1.5 group shrink-0 decoration-transparent py-1 select-none"
            >
              <div className="flex flex-col items-start leading-none">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg xl:text-xl font-extrabold tracking-normal text-[#280063] font-sans">
                    PCP Sikar
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-[#E0DCFF] text-[#280063] border border-[#D8CCFC] whitespace-nowrap">
                    IIT-JEE • NEET
                  </span>
                </div>
                <span className="text-[10px] font-medium tracking-normal text-[#280063] mt-0.5">
                  Your Search will End Here...
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div
              className="hidden lg:flex items-center gap-0 xl:gap-0.5 2xl:gap-2 h-full shrink-0"
              id="desktop-nav-links"
            >
              <Link
                href="/"
                className="inline-flex items-center text-[12px] xl:text-[12.5px] 2xl:text-[13px] px-1.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 decoration-transparent text-[#280063] font-bold"
              >
                <span className="whitespace-nowrap">Home</span>
              </Link>

              <NavDropdown
                id={coursesMenu.id}
                label={coursesMenu.label}
                href={coursesMenu.href}
                ariaLabel={coursesMenu.ariaLabel}
              >
                <MegaMenuContent columns={coursesMenu.columns} />
              </NavDropdown>

              <NavDropdown
                id={resultsMenu.id}
                label={resultsMenu.label}
                href={resultsMenu.href}
                ariaLabel={resultsMenu.ariaLabel}
              >
                <MegaMenuContent columns={resultsMenu.columns} />
              </NavDropdown>

              <a
                href={`${LIVE_ORIGIN}/fee-structure`}
                className="inline-flex items-center text-[12px] xl:text-[12.5px] 2xl:text-[13px] px-1.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 decoration-transparent text-slate-700 hover:text-[#280063] font-medium"
              >
                <span className="whitespace-nowrap">Fee Structure</span>
              </a>

              <a
                href={`${LIVE_ORIGIN}/jaipur`}
                className="inline-flex items-center text-[12px] xl:text-[12.5px] 2xl:text-[13px] px-1.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 decoration-transparent text-slate-700 hover:text-[#280063] font-medium"
              >
                <span className="whitespace-nowrap">PCP Jaipur</span>
              </a>

              <NavDropdown
                id={campusesMenu.id}
                label={campusesMenu.label}
                href={campusesMenu.href}
                ariaLabel={campusesMenu.ariaLabel}
              >
                <MegaMenuContent columns={campusesMenu.columns} />
              </NavDropdown>

              <NavDropdown
                id={aboutMenu.id}
                label={aboutMenu.label}
                href={aboutMenu.href}
                ariaLabel={aboutMenu.ariaLabel}
              >
                <MegaMenuContent columns={aboutMenu.columns} />
              </NavDropdown>

              <a
                href={`${LIVE_ORIGIN}/contact`}
                className="inline-flex items-center text-[12px] xl:text-[12.5px] 2xl:text-[13px] px-1.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 decoration-transparent text-slate-700 hover:text-[#280063] font-medium"
              >
                <span className="whitespace-nowrap">Contact Us</span>
              </a>
            </div>

            <NavbarSearch variant="desktop" />

            {/* Desktop Right Action Area */}
            <div className="hidden lg:flex items-center gap-1.5 xl:gap-2 shrink-0">
              <a
                href="https://princeeduhub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 xl:w-9 xl:h-9 min-w-[32px] rounded-full flex items-center justify-center hover:scale-110 hover:bg-purple-100/70 transition-all cursor-pointer p-1 group/360 shrink-0"
                title="360° Virtual Campus Tour"
                aria-label="360° Virtual Campus Tour"
              >
                <Image
                  src="/images/uploads/pcp/360.png"
                  alt="360° Campus Tour"
                  width={28}
                  height={28}
                  loading="eager"
                  className="w-6 h-6 xl:w-7 xl:h-7 object-contain group-hover/360:rotate-45 transition-transform duration-300"
                />
              </a>

              <a
                href="#courses"
                className="inline-flex items-center gap-1 px-2 xl:px-2.5 py-1.5 rounded-lg font-medium text-xs text-[#280063] bg-[#E0DCFF] hover:bg-[#D8CCFC] border border-[#D8CCFC] transition-all shrink-0 decoration-transparent whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#280063] animate-pulse" />
                <span>Admission 2026</span>
              </a>

              <a
                href={`${LIVE_ORIGIN}/login`}
                className="relative inline-flex items-center justify-center px-2.5 xl:px-3.5 py-1.5 rounded-lg border border-[#D8CCFC] hover:border-[#280063] bg-white hover:bg-[#E0DCFF]/40 text-slate-800 hover:text-[#280063] font-semibold text-xs tracking-normal transition-all duration-200 shadow-none active:scale-95 shrink-0 decoration-transparent leading-normal whitespace-nowrap"
              >
                <span>My Account</span>
              </a>
            </div>

            {/* Mobile Right Controls */}
            <div className="lg:hidden flex items-center gap-2">
              <a
                href="https://princeeduhub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-all p-1"
                title="360° Virtual Campus Tour"
                aria-label="360° Virtual Campus Tour"
              >
                <Image
                  src="/images/uploads/pcp/360.png"
                  alt="360° Campus Tour"
                  width={24}
                  height={24}
                  loading="eager"
                  className="w-6 h-6 object-contain"
                />
              </a>
              <MobileMenuToggleButton />
            </div>
          </nav>

          <MobileMenuDrawer />
        </div>
      </MobileMenuProvider>
    </header>
  );
}
