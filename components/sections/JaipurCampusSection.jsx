import Image from "next/image";
import { LIVE_ORIGIN } from "@/data/homeData";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  MapPinIcon,
  PhoneIcon,
  SparklesIcon,
  TrophyIcon,
} from "@/components/icons/PcpIcons";
import {
  JaipurModalOpenButton,
  JaipurModalProvider,
} from "@/components/sections/JaipurModalController";

const JAIPUR_AVATARS = [
  {
    src: "/images/uploads/pcp/NEET2024.jpg",
    alt: "AIR 1 NEET",
    title: "Devesh Joshi • AIR 1",
  },
  {
    src: "/images/uploads/pcp/Neet-2026.jpg",
    alt: "AIR 87 NEET",
    title: "Saurabh Agarwal • AIR 87",
  },
  {
    src: "/images/uploads/pcp/JeeAdv-2026.jpg",
    alt: "AIR 225 JEE",
    title: "Vivek Gupta • AIR 225",
  },
  {
    src: "/images/uploads/pcp/JeeMain2026.png",
    alt: "99.97%tile JEE",
    title: "Navdeep Mann • 99.97%tile",
  },
];

export default function JaipurCampusSection() {
  return (
    <div className="cv-auto">
      <section
        id="pcp-jaipur-launch"
        className="w-full py-10 sm:py-14 lg:py-16 bg-white text-slate-900 font-sans relative select-none overflow-hidden"
      >
        <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/35 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-amber-200/25 rounded-full blur-[100px] pointer-events-none" />

        <JaipurModalProvider>
          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="relative rounded-[32px] sm:rounded-[40px] bg-gradient-to-r from-white via-[#E0DCFF] to-[#E0DCFF] border border-purple-200/80 shadow-[0_16px_45px_-15px_rgba(46,8,84,0.08)] p-6 sm:p-8 lg:p-10 pt-10 sm:pt-12">
              <div className="absolute -top-5 sm:-top-7 right-6 sm:right-12 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#280063] text-white shadow-xl border-2 border-white transform rotate-2 hover:rotate-0 transition-transform">
                <TrophyIcon className="w-4 h-4 text-[#FFCC00]" />
                <span className="text-xs font-black tracking-wider uppercase">
                  AIR 1 Proven Sikar Team
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-5 xl:col-span-5 relative flex items-center justify-center order-2 lg:order-1 py-4 sm:py-6">
                  <div className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-gradient-to-tr from-purple-200/70 via-purple-100/80 to-amber-100/70 blur-xl pointer-events-none -translate-x-3 -translate-y-2" />
                  <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-purple-100/90 to-amber-50/80 border-2 border-purple-200/80 pointer-events-none -translate-x-4 -translate-y-3" />
                  <div className="absolute w-76 h-76 sm:w-92 sm:h-92 rounded-full border-2 border-dashed border-purple-300/60 pointer-events-none animate-[spin_45s_linear_infinite]" />

                  <div className="relative z-10 w-full max-w-[420px] sm:max-w-[460px] group">
                    <div className="relative w-full aspect-[16/10] rounded-[26px] sm:rounded-[32px] overflow-hidden shadow-[0_20px_50px_-10px_rgba(46,8,84,0.3)] border-4 border-white/95 bg-slate-900">
                      <Image
                        src="/images/uploads/pcp/PCPjaipur.webp"
                        alt="PCP Sikar Jaipur Gopalpura Bypass Campus"
                        fill
                        sizes="(max-width: 640px) 420px, 460px"
                        loading="lazy"
                        className="object-cover transform transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute -top-3 -right-2 z-20 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#280063] text-xs font-bold shadow-md border border-purple-100">
                        <MapPinIcon className="w-3.5 h-3.5 text-[#280063]" />
                        <span>Gopalpura Bypass</span>
                      </span>
                    </div>
                    <div className="absolute -bottom-3 -left-2 z-20 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#280063] text-white text-xs font-bold shadow-md border-2 border-white">
                        <SparklesIcon className="w-3 h-3 text-amber-300" />
                        <span>Admissions Open 2026-27</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 xl:col-span-7 space-y-4 text-left order-1 lg:order-2 lg:pl-4">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.18]">
                    PCP Sikar Now in <span className="text-[#280063]">Jaipur!</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed max-w-xl">
                    Join Sikar’s proven AIR-1 classroom system directly at Gopalpura Bypass. Experience top IITian &amp; Doctor faculties, 12-hour continuous doubt desks, and rigorous Kota-beating discipline without leaving Jaipur.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-purple-200 text-[#280063] text-xs font-bold shadow-2xs">
                      <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Metro Connected</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-purple-200 text-[#280063] text-xs font-bold shadow-2xs">
                      <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-600" />
                      <span>12-Hour Doubt Desks</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-purple-200 text-[#280063] text-xs font-bold shadow-2xs">
                      <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Target Dropper Batches</span>
                    </span>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <div className="flex items-center -space-x-2.5">
                      {JAIPUR_AVATARS.map((av) => (
                        <Image
                          key={av.src}
                          src={av.src}
                          alt={av.alt}
                          width={40}
                          height={40}
                          title={av.title}
                          loading="lazy"
                          className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                        />
                      ))}
                      <JaipurModalOpenButton
                        className="jaipur-modal-open w-10 h-10 rounded-full bg-[#280063] text-white flex items-center justify-center border-2 border-white shadow-md transition-all hover:scale-105 cursor-pointer"
                        title="Register for Jaipur Batches"
                        ariaLabel="Register for Jaipur Batches"
                      >
                        <ArrowRightIcon className="w-4 h-4" />
                      </JaipurModalOpenButton>
                    </div>
                    <div className="text-xs font-bold text-slate-700 leading-tight">
                      <span>10,000+ Doctors &amp; 5,000+ IITians</span>
                      <span className="block text-xs font-medium text-slate-500">
                        Produced by PCP Sikar System
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <JaipurModalOpenButton className="jaipur-modal-open inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer">
                      <span>Register for Jaipur Center</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </JaipurModalOpenButton>
                    <a
                      href={`${LIVE_ORIGIN}/jaipur`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFCC00] text-[#280063] font-bold text-sm transition-colors no-underline shadow-2xs"
                    >
                      <span>Explore Jaipur Campus</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="tel:+919610572222"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-purple-50 text-[#280063] font-bold text-xs border border-purple-200 transition-colors shadow-2xs whitespace-nowrap"
                    >
                      <PhoneIcon className="w-3.5 h-3.5 text-[#280063]" />
                      <span className="tabular-nums">9610-57-2222</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </JaipurModalProvider>
      </section>
    </div>
  );
}
