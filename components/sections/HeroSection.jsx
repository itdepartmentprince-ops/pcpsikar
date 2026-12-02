import Image from "next/image";
import { LIVE_ORIGIN } from "@/data/homeData";
import { ArrowUpRightIcon, StarIcon } from "@/components/icons/PcpIcons";
import HeroTypewriter from "@/components/sections/HeroTypewriter";

const HERO_AVATARS = [
  {
    src: "/images/uploads/pcp/theme_toppers/devesh_joshi.jpg",
    alt: "Devesh Joshi AIR 1",
  },
  {
    src: "/images/uploads/pcp/theme_toppers/vivek_gupta.jpg",
    alt: "Vivek Gupta AIR 225",
  },
  {
    src: "/images/uploads/pcp/theme_toppers/saurabh_agarwal.jpg",
    alt: "Saurabh Agarwal AIR 87",
  },
];

export default function HeroSection() {
  return (
    <section
      id="hero231"
      className="relative pt-0 pb-2 sm:pb-3 lg:pb-4 bg-white text-slate-900 overflow-hidden font-sans select-none"
    >
      {/* Foreground Main Stage */}
      <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-3 lg:pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative">
          <div className="lg:col-span-12 max-w-4xl mx-auto flex flex-col items-center text-center relative z-20">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black tracking-normal text-slate-900 leading-snug sm:leading-tight mb-5">
              <span>Rankers Built With </span>
              <span className="inline-block whitespace-nowrap text-[#280063] underline decoration-[#280063]/30 underline-offset-8">
                <HeroTypewriter />
                <span className="inline-block w-[3px] h-[0.85em] ml-1 bg-[#280063] animate-pulse align-middle" />
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed font-normal mb-8">
              Classroom excellence powered by Prince Eduhub&apos;s 25-year academic legacy. Producing All India Rank 1 in NEET and top percentiles in JEE with continuous 12-hour faculty doubt desks and residential mentorship.
            </p>

            <div className="flex flex-row items-center justify-center gap-2.5 sm:gap-3.5 w-full sm:w-auto mb-6 sm:mb-8">
              <a
                href={`${LIVE_ORIGIN}/category/jee-coachings`}
                className="flex-1 sm:flex-initial relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-xl overflow-hidden bg-[#280063] border border-[#280063] text-white font-bold text-xs sm:text-sm shadow-none transition-all group cursor-pointer text-center"
              >
                <span className="absolute inset-0 w-full h-full bg-[#280063] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out pointer-events-none" />
                <span className="relative z-10 flex items-center justify-center gap-1 sm:gap-2">
                  <span className="sm:hidden">Apply Admission</span>
                  <span className="hidden sm:inline">Apply for Admission</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                </span>
              </a>

              <a
                href="#services"
                className="flex-1 sm:flex-initial relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-xl bg-slate-100 hover:bg-purple-50 text-slate-900 hover:text-[#280063] font-bold text-xs sm:text-sm transition-all border border-slate-300/80 hover:border-purple-300 shadow-none cursor-pointer text-center"
              >
                <span className="sm:hidden">All Programs</span>
                <span className="hidden sm:inline">Explore All Programs</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700 shrink-0" />
              </a>
            </div>

            {/* Social Proof Avatars & Reviews */}
            <div className="flex items-center justify-center gap-3.5 w-full max-w-xl mx-auto mb-1">
              <div className="flex -space-x-2.5 overflow-hidden">
                {HERO_AVATARS.map((av) => (
                  <Image
                    key={av.src}
                    src={av.src}
                    alt={av.alt}
                    width={40}
                    height={40}
                    loading="lazy"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-2xs"
                  />
                ))}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br bg-[#280063] border-2 border-white flex items-center justify-center text-white text-xs font-black shadow-2xs">
                  AIR 1
                </div>
              </div>
              <div className="text-left">
                <p className="font-extrabold text-slate-900 text-xs sm:text-sm leading-tight whitespace-nowrap">
                  1,000+ MBBS &amp; IIT Selections
                </p>
                <p className="text-slate-500 text-xs mt-0.5 font-medium flex items-center gap-1.5 whitespace-nowrap">
                  <span className="flex text-amber-400 gap-0.5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <StarIcon key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </span>
                  <span>4.6/5 Overall Rating (1,315+ Reviews)</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
