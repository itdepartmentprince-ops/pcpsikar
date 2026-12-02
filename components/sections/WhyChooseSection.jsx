import { WHY_CHOOSE_ITEMS } from "@/data/homeData";
import { ArrowUpRightIcon } from "@/components/icons/PcpIcons";

export default function WhyChooseSection() {
  return (
    <div className="cv-auto">
      <section
        id="services"
        className="py-8 sm:py-10 lg:py-12 bg-white relative select-none overflow-visible"
      >
        <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-amber-200/20 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-amber-200/20 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start relative">
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-4">
              <h2 className="reveal-scroll text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 leading-[1.15] tracking-tight">
                Why Choosing <span className="text-[#280063]">PCP Sikar</span> is a smart choice
              </h2>
              <p className="reveal-scroll text-slate-600 text-sm sm:text-base leading-relaxed max-w-md font-normal">
                Delivering India’s highest selection ratio in JEE &amp; NEET with North India’s only 12-hour continuous faculty doubt desks and disciplined residential campus.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3 sm:space-y-3.5">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.num}
                  className="reveal-scroll"
                  style={{ transitionDelay: item.delay }}
                >
                  <a
                    href={item.href}
                    className="aquafix-card-hover block group p-4 sm:p-5 lg:p-6 rounded-2xl bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50/40 border border-slate-200/90 hover:border-[#280063] transition-all duration-300 shadow-[0_4px_16px_-4px_rgba(46,8,84,0.06)] hover:shadow-[0_14px_30px_-8px_rgba(91,64,207,0.15)] hover:-translate-y-0.5 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-3">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-purple-200 text-[#280063] flex items-center justify-center flex-shrink-0 font-bold text-sm group-hover:bg-[#280063] group-hover:border-[#280063] group-hover:text-white transition-colors duration-300 shadow-2xs">
                          <span>{item.num}</span>
                        </div>
                        <span className="px-3 py-1 rounded-full text-[13px] font-medium bg-[#E0DCFF] text-[#280063]">
                          {item.badge}
                        </span>
                      </div>
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-purple-50 group-hover:bg-[#280063] flex items-center justify-center shrink-0 text-[#280063] group-hover:text-white transition-all duration-300 shadow-2xs">
                        <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base sm:text-xl lg:text-2xl font-bold text-slate-900 group-hover:text-[#280063] transition-colors duration-200 leading-snug mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 group-hover:text-slate-700 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
