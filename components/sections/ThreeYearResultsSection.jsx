import { TrophyIcon } from "@/components/icons/PcpIcons";
import ThreeYearResultsClient from "@/components/sections/ThreeYearResultsClient";

export default function ThreeYearResultsSection() {
  const headingSlot = (
    <>
      <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black tracking-tight text-slate-900 leading-tight">
        Proven Selections in
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-[#280063] border border-purple-200 align-middle shadow-2xs mx-1 font-bold">
          <span className="w-5 h-5 rounded-full bg-[#280063] text-white flex items-center justify-center shrink-0">
            <TrophyIcon className="w-3 h-3 text-amber-300" />
          </span>
          <span className="tracking-wider text-sm sm:text-base font-black uppercase text-[#280063]">
            PCP SIKAR
          </span>
        </span>
        Record
        <span className="block text-slate-900 text-xl sm:text-2xl lg:text-[30px] font-black mt-1">
          JEE &amp; NEET in the Last 3 Years
        </span>
      </h2>
      <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
        Verifiable 3-year track record across NEET-UG and JEE Advanced, built on uncompromising academic discipline.
      </p>
    </>
  );

  return (
    <div className="cv-auto">
      <section
        id="fast"
        className="w-full py-10 sm:py-12 lg:py-14 bg-white text-slate-900 font-sans relative select-none overflow-x-clip"
      >
        <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-100/30 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-100/30 rounded-full blur-[110px] pointer-events-none" />

        <ThreeYearResultsClient headingSlot={headingSlot} />
      </section>
    </div>
  );
}
