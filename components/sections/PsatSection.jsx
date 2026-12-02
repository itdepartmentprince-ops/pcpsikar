import { LIVE_ORIGIN } from "@/data/homeData";
import { ArrowRightIcon, AwardIcon, DownloadIcon } from "@/components/icons/PcpIcons";
import PsatStreamSelector from "@/components/sections/PsatStreamSelector";

export default function PsatSection() {
  return (
    <div className="cv-auto">
      <section
        id="psat-test-series"
        className="w-full py-10 sm:py-12 lg:py-14 bg-white text-slate-900 font-sans relative select-none overflow-hidden"
      >
        <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 space-y-4 text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-slate-900 tracking-tight leading-[1.2]">
                P-SAT 2026-27{" "}
                <span className="text-[#280063]">All-India Test Series</span>{" "}
                <span className="text-amber-600">&amp; Talent Awards</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                India’s biggest talent discovery exam for NEET &amp; JEE aspirants. Experience real NTA CBT simulation, benchmark your national rank, and compete for over{" "}
                <strong className="text-slate-900 font-bold">
                  ₹108 Crore in merit scholarships
                </strong>
                .
              </p>

              <PsatStreamSelector />

              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <svg
                  className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span>
                  Free Registration for Top Scorers • Available Online on PCP Air App &amp; Offline at 100+ Centers.
                </span>
              </div>
            </div>

            <div
              className="lg:col-span-4 flex flex-col justify-center items-stretch lg:items-end"
              id="psat-syllabus"
            >
              <div className="flex flex-row lg:flex-col items-stretch gap-2.5 sm:gap-3 w-full">
                <a
                  href="https://princeeduhub.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 w-full px-4 sm:px-6 py-3.5 rounded-lg bg-[#280063] text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer text-center whitespace-nowrap"
                >
                  <span>Register for P-SAT 2026-27</span>
                  <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                </a>
                <a
                  href={`${LIVE_ORIGIN}/courses`}
                  className="flex-1 w-full px-4 sm:px-6 py-3.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200/90 shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer text-center whitespace-nowrap"
                >
                  <DownloadIcon className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>Download Syllabus</span>
                </a>
              </div>
              <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-400 mt-3">
                <AwardIcon className="w-3.5 h-3.5 text-[#280063]" />
                <span>National Scholarship Registration Open</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
