import { STATS_ITEMS } from "@/data/homeData";
import StatCounter from "@/components/sections/StatCounter";

export default function StatsBannerSection() {
  return (
    <section
      id="stats-banner"
      className="w-full bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063] py-6 sm:py-7 lg:py-8 text-white relative overflow-hidden select-none border-y border-purple-900/50 shadow-md"
      aria-label="Our Impact in Numbers"
    >
      <div className="absolute -top-16 left-1/4 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 right-1/4 w-72 h-72 bg-[#FFCC00]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-center mb-4 sm:mb-5">
          <div className="lg:col-span-6 text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-white tracking-tight leading-[1.15]">
              Our Impact <span className="text-[#FFCC00] font-bold">in Numbers</span>
            </h2>
          </div>
          <div className="lg:col-span-6 text-left">
            <p className="text-xs sm:text-[13.5px] text-white font-normal leading-relaxed max-w-xl">
              Our commitment to academic discipline and 12-hour continuous faculty doubt desks drives measurable results, building India’s top medical &amp; engineering rankers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 lg:gap-8 pt-4 sm:pt-5 border-t border-purple-400/20">
          {STATS_ITEMS.map((stat) => (
            <div key={stat.title} className="flex flex-col text-left group">
              <div className="text-[26px] sm:text-4xl lg:text-[46px] font-black text-white tracking-tight leading-none whitespace-nowrap tabular-nums group-hover:text-[#FFCC00] transition-colors">
                {stat.prefix && (
                  <span className="text-[#FFCC00]">{stat.prefix}</span>
                )}
                <StatCounter end={stat.end} duration={1800} />
                <span className="text-[#FFCC00]">{stat.suffix}</span>
              </div>
              <div className="text-sm font-semibold text-white mt-1.5 sm:mt-2">
                {stat.title}
              </div>
              <div className="text-[13px] text-[#E0DCFF] font-normal mt-0.5">
                {stat.subtitle}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
