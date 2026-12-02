import { LIVE_ORIGIN } from "@/data/homeData";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  PhoneIcon,
  SearchIcon,
} from "@/components/icons/PcpIcons";
import FaqInteractive from "@/components/sections/FaqInteractive";

export default function FaqSection() {
  const leftTopSlot = (
    <div className="reveal-scroll is-revealed">
      <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight">
        Frequently Asked{" "}
        <span className="text-[#280063] underline decoration-[#280063]/40 decoration-4 underline-offset-4">
          Questions
        </span>
      </h2>
      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
        Everything you need to know about coaching admissions, fee structures, residential hostels, faculty mentorship, and competitive preparation in Sikar.
      </p>
    </div>
  );

  const leftBottomSlot = (
    <>
      <div className="reveal-scroll is-revealed rounded-2xl p-5 sm:p-6 bg-white border border-purple-200/90 shadow-[0_10px_30px_-10px_rgba(46,8,84,0.08)] flex flex-col sm:flex-row items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0 text-[#280063] shadow-2xs">
          <SearchIcon className="w-6 h-6 text-[#280063]" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-slate-900 text-base mb-1">
            Still have questions?
          </h3>
          <p className="text-sm text-slate-600 mb-4 leading-relaxed font-normal">
            Chat with senior educational counselors for personalized guidance on courses, batch selection, and campus visits.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`${LIVE_ORIGIN}/contact`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#280063] hover:bg-[#360082] text-white font-semibold text-[13px] shadow-sm transition-all"
            >
              <span>Contact Support</span>
              <ArrowRightIcon className="w-3.5 h-3.5 text-purple-200" />
            </a>
            <a
              href="tel:9610892222"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-purple-50 hover:bg-purple-100 text-[#280063] font-medium text-[13px] border border-purple-200/80 transition-colors"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#280063]" />
              <span>9610-89-2222</span>
            </a>
          </div>
        </div>
      </div>

      <div className="reveal-scroll is-revealed pt-1 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-[13px] text-slate-700 font-medium">
          <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>100% Transparent Fee &amp; Scholarship Guidelines</span>
        </div>
        <div className="flex items-center gap-2 text-[13px] text-slate-700 font-medium">
          <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Verified Classroom Student Results (AIR 1 NEET, AIR 225 JEE)</span>
        </div>
      </div>
    </>
  );

  return (
    <div className="cv-auto">
      <section
        id="faq-section"
        className="relative pt-10 sm:pt-14 pb-12 sm:pb-16 bg-white text-slate-900 overflow-x-clip no-contain font-sans select-none"
      >
        <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/20 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/20 rounded-full blur-[110px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <FaqInteractive
            leftTopSlot={leftTopSlot}
            leftBottomSlot={leftBottomSlot}
          />
        </div>
      </section>
    </div>
  );
}
