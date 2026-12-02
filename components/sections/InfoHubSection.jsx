import { INFO_HUB_CARDS, LIVE_ORIGIN } from "@/data/homeData";
import {
  ArrowRightIcon,
  CheckIcon,
  SparklesIcon,
  TrophyIcon,
  ZapIcon,
} from "@/components/icons/PcpIcons";

function InfoHubIcon({ name }) {
  if (name === "microscope") {
    return (
      <svg
        className="w-3.5 h-3.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 18h8" />
        <path d="M3 22h18" />
        <path d="M14 22a7 7 0 1 0 0-14h-1" />
        <path d="M9 14h2" />
        <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
        <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
      </svg>
    );
  }
  if (name === "calculator") {
    return (
      <svg
        className="w-3.5 h-3.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <line x1="8" x2="16" y1="6" y2="6" />
        <line x1="16" x2="16" y1="14" y2="18" />
        <path d="M16 10h.01" />
        <path d="M12 10h.01" />
        <path d="M8 10h.01" />
        <path d="M12 14h.01" />
        <path d="M8 14h.01" />
        <path d="M12 18h.01" />
        <path d="M8 18h.01" />
      </svg>
    );
  }
  if (name === "flask") {
    return (
      <svg
        className="w-3.5 h-3.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
        <path d="M6.453 15h11.094" />
        <path d="M8.5 2h7" />
      </svg>
    );
  }
  return <TrophyIcon className="w-3.5 h-3.5" />;
}

export default function InfoHubSection() {
  return (
    <div className="cv-auto">
      <section
        id="info-hub"
        className="py-6 sm:py-7 lg:py-8 bg-gradient-to-br from-[#1f043b] via-[#280063] to-[#150228] text-white select-none overflow-visible relative"
      >
        <div className="absolute top-0 right-1/4 w-[500px] h-[250px] bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[400px] h-[200px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-center">
            <div className="lg:col-span-3 flex flex-col justify-center">
              <div className="mb-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 text-xs font-bold tracking-wider uppercase border border-white/20">
                  <SparklesIcon className="w-3 h-3 text-amber-300" />
                  <span>National Entrance Blueprint</span>
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-[23px] xl:text-[25px] font-black text-white tracking-tight leading-[1.18]">
                Everything You Need to Know About{" "}
                <span className="text-[#FFCC00]">JEE &amp; NEET</span>
              </h2>
              <p className="text-xs text-[#E0DCFF] font-normal leading-relaxed mt-1.5 line-clamp-3">
                A single-glance blueprint of India’s competitive exams: total clarity, strategic preparation, and PCP’s proven selection tracks.
              </p>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
              {INFO_HUB_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="rounded-xl sm:rounded-2xl bg-white text-slate-900 border border-slate-100 shadow-[0_8px_20px_-4px_rgba(0,0,0,0.25)] hover:shadow-2xl hover:-translate-y-1.5 hover:border-purple-200 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-1.5 mb-1.5">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <div
                            className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 border ${card.iconWrapClass}`}
                          >
                            <InfoHubIcon name={card.icon} />
                          </div>
                          <span
                            className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border truncate ${card.divisionClass}`}
                          >
                            {card.division}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-slate-700 bg-slate-100 group-hover:bg-purple-100 group-hover:text-purple-900 px-1.5 py-0.5 rounded-md border border-slate-200/80 transition-colors shrink-0">
                          {card.trackBadge}
                        </span>
                      </div>
                      <h3 className="text-xs sm:text-[13.5px] xl:text-[14.5px] font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#280063] transition-colors mt-1 line-clamp-1">
                        {card.title}
                      </h3>
                      <p className="text-xs text-slate-600 font-normal leading-relaxed mt-1 line-clamp-2">
                        {card.desc}
                      </p>
                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-col gap-1">
                        {card.bullets.map((b) => (
                          <div
                            key={b}
                            className="flex items-center gap-1.5 text-xs text-slate-600 font-medium"
                          >
                            <CheckIcon className="w-3 h-3 text-emerald-600 shrink-0" />
                            <span className="truncate">{b}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs text-purple-800 font-semibold bg-purple-50 group-hover:bg-purple-100/80 px-2 py-1 rounded-md transition-colors">
                        <span className="flex items-center gap-1 truncate">
                          <ZapIcon className="w-2.5 h-2.5 text-amber-500 shrink-0" />
                          <span className="truncate">{card.targetText}</span>
                        </span>
                        <span className="text-emerald-700 font-bold shrink-0 text-xs ml-1">
                          Open
                        </span>
                      </div>
                    </div>
                    <div className="pt-2 mt-2.5 border-t border-slate-100 flex items-center justify-between gap-1">
                      <span className="text-xs font-medium text-slate-500 shrink-0">
                        Session 2026-27
                      </span>
                      <a
                        href={`${LIVE_ORIGIN}/courses`}
                        className={`inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all duration-200 shadow-xs group-hover:shadow-md ${card.btnClass}`}
                      >
                        <span>View Batch</span>
                        <ArrowRightIcon className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
