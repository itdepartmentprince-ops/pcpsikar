import { PlayStoreIcon, SparklesIcon } from "@/components/icons/PcpIcons";

export default function TopUpdatesRibbon() {
  return (
    <div className="hidden md:flex items-center justify-between py-1.5 px-4 sm:px-6 lg:px-8 bg-[#280063] text-white text-[12px] border-b border-purple-900/40 w-full relative z-40">
      <div className="w-full max-w-[1520px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 overflow-hidden max-w-3xl">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FFCC00] text-[#280063] text-[10px] font-black uppercase tracking-wider shrink-0 shadow-xs">
            <SparklesIcon className="w-3 h-3 text-[#280063]" />
            Trending
          </span>
          <span className="truncate text-slate-200 font-medium">
            PCP Sikar &amp; Jaipur: Admissions Open 2026-27 • NEET AIR-1 Proven System • 12-Hour Daily Doubt Desks
          </span>
        </div>
        <div className="flex items-center gap-2.5 shrink-0 text-slate-300 text-[11px] font-normal">
          <span className="text-slate-400 font-semibold hidden xl:inline text-[10.5px]">
            Official Apps:
          </span>
          <a
            href="https://play.google.com/store/apps/details?id=com.tucmxt.krjete&hl=en_IN"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 shadow-2xs hover:border-white/40 transition-all font-bold text-[10.5px] group"
            title="Download PCP AIR App on Google Play"
          >
            <PlayStoreIcon className="w-3.5 h-3.5 group-hover:scale-110 transition-transform shrink-0" />
            <span>PCP AIR</span>
          </a>
          <span className="text-slate-500">•</span>
          <a
            href="https://play.google.com/store/apps/details?id=com.princeeduhub&hl=en_IN"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 shadow-2xs hover:border-white/40 transition-all font-bold text-[10.5px] group"
            title="Download PCP Sikar App on Google Play"
          >
            <PlayStoreIcon className="w-3.5 h-3.5 group-hover:scale-110 transition-transform shrink-0" />
            <span>PCP Sikar</span>
          </a>
        </div>
      </div>
    </div>
  );
}
