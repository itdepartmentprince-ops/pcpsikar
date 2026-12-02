import Image from "next/image";
import { ArrowUpRightIcon, PhoneIcon, TrophyIcon } from "@/components/icons/PcpIcons";

export default function CampusesSection() {
  return (
    <div className="cv-auto">
      <section
        id="campuses"
        className="w-full bg-white py-14 sm:py-16 lg:py-20 select-none relative overflow-hidden"
        aria-label="Three World-Class Campuses in Sikar"
      >
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10 lg:mb-12">
            <div>
              <h2 className="text-3xl sm:text-[38px] lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.14]">
                Three Dedicated Campuses —
                <br className="hidden sm:inline" />
                <span className="text-[#280063]">World-Class Infrastructure</span>
              </h2>
            </div>
            <div className="md:max-w-xl">
              <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                Spanning over <span className="font-bold text-[#280063]">100+ acres</span> across Sikar, our 3 specialized campuses provide distraction-free academic ecosystems with{" "}
                <span className="font-bold text-slate-900">
                  12-hour continuous faculty doubt desks
                </span>
                , Olympic sports grounds, and AC residential hostels.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Card 1: Palwas Road */}
            <div className="lg:col-span-6 bg-gradient-to-br from-[#27064a] via-[#280063] to-[#280063] text-white rounded-[32px] p-7 sm:p-9 relative overflow-hidden flex flex-col justify-between min-h-[350px] shadow-xl hover:shadow-2xl transition-all duration-300 group border border-purple-800/40">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-300 text-xs font-bold tracking-wide border border-white/20 shadow-xs">
                  <svg
                    className="w-3.5 h-3.5 text-amber-300"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 12h4" />
                    <path d="M10 8h4" />
                    <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
                    <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
                    <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
                  </svg>
                  <span>Campus 1 • Central Headquarters</span>
                </div>
                <h3 className="text-2xl sm:text-[26px] font-black text-white leading-tight tracking-tight mt-4 max-w-md">
                  Palwas Road Central Mega Campus: Academic Council &amp; AC Hostels
                </h3>
                <p className="text-xs sm:text-[13px] text-purple-100/90 leading-relaxed mt-2.5 max-w-md font-normal">
                  100+ Acre Mega Campus housing central academic council, 12-hr doubt desks, senior IITian faculty &amp; separate AC residential hostels.
                </p>
              </div>
              <div className="relative z-10 pt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://tour.princeeduhub.com/princt34/old-campus/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFCC00] text-[#280063] text-xs font-black transition-colors shadow-md group"
                >
                  <span>Explore 360° tour</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <a
                  href="tel:+919610892222"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors border border-white/20"
                >
                  <PhoneIcon className="w-3.5 h-3.5 text-amber-300" />
                  <span>+91 96108 92222</span>
                </a>
              </div>
              <div className="absolute right-0 bottom-0 h-[88%] w-[44%] max-w-[280px] pointer-events-none select-none overflow-hidden rounded-br-[32px] hidden sm:block">
                <Image
                  src="/images/uploads/pcp/pcp_sikar_campus_square.png"
                  alt="Palwas Road Central Mega Campus"
                  fill
                  sizes="280px"
                  loading="lazy"
                  className="object-cover object-center scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#27064a] via-[#27064a]/35 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Card 2: Prince Brainy Sports Campus */}
            <div className="lg:col-span-3 bg-gradient-to-b from-[#fffcf2] to-[#fef5dd] text-slate-900 rounded-[32px] p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between min-h-[350px] shadow-sm hover:shadow-xl transition-all duration-300 group border border-amber-200/90">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-amber-950 text-xs font-bold shadow-xs border border-amber-300">
                  <TrophyIcon className="w-3.5 h-3.5 text-amber-700" />
                  <span>Campus 2 • Sports Hub</span>
                </div>
                <h3 className="text-[19px] sm:text-[20px] font-extrabold text-slate-900 leading-snug mt-3.5">
                  Prince Brainy Sports Campus
                </h3>
                <p className="text-xs text-slate-700 font-medium leading-relaxed mt-2 line-clamp-3">
                  100+ Acre Green Perimeter • Olympic athletic track, cricket turf, swimming pool &amp; Pre-Foundation wing.
                </p>
              </div>
              <div className="mt-5 pt-1 flex flex-col justify-end">
                <div className="relative h-32 sm:h-36 w-full rounded-2xl overflow-hidden shadow-xs border border-amber-900/10 group">
                  <Image
                    src="/images/uploads/pcp_brainy_building.webp"
                    alt="Prince Brainy Sports Campus Building"
                    fill
                    sizes="(max-width: 1024px) 100vw, 350px"
                    loading="lazy"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <a
                    href="tel:+919610602222"
                    className="absolute bottom-2.5 left-2.5 right-2.5 inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/95 hover:bg-white text-slate-900 text-xs font-bold shadow-xs transition-colors"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <PhoneIcon className="w-3 h-3 text-amber-700 shrink-0" />
                      <span>+91 96106 02222</span>
                    </span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3: Piprali Road Coaching Hub */}
            <div className="lg:col-span-3 bg-gradient-to-b from-[#E0DCFF] to-[#f3e8ff] text-slate-900 rounded-[32px] p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between min-h-[350px] shadow-sm hover:shadow-xl transition-all duration-300 group border border-purple-200/90">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#280063] text-xs font-bold shadow-xs border border-purple-300">
                  <svg
                    className="w-3.5 h-3.5 text-[#280063]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                    <path d="M22 10v6" />
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                  </svg>
                  <span>Campus 3 • Academic Hub</span>
                </div>
                <h3 className="text-[19px] sm:text-[20px] font-extrabold text-slate-900 leading-snug mt-3.5">
                  Piprali Road Coaching Hub
                </h3>
                <p className="text-xs text-slate-700 font-medium leading-relaxed mt-2 line-clamp-3">
                  Heart of Sikar coaching landmark • 50+ NTA CBT computer testing labs, daily practice &amp; day-scholar batches.
                </p>
              </div>
              <div className="mt-5 pt-1 flex flex-col justify-end">
                <div className="relative h-32 sm:h-36 w-full rounded-2xl overflow-hidden shadow-xs border border-purple-900/10 group">
                  <Image
                    src="/images/uploads/pcp/pcp_classroom_smart_board.png"
                    alt="Piprali Road Academic Hub CBT Labs"
                    fill
                    sizes="(max-width: 1024px) 100vw, 350px"
                    loading="lazy"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <a
                    href="tel:+919610532222"
                    className="absolute bottom-2.5 left-2.5 right-2.5 inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/95 hover:bg-white text-slate-900 text-xs font-bold shadow-xs transition-colors"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <PhoneIcon className="w-3 h-3 text-[#280063] shrink-0" />
                      <span>+91 96105 32222</span>
                    </span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 text-[#280063] shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
