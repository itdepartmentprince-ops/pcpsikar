import {
  FacebookIcon,
  InstagramIcon,
  PlayStoreIcon,
  TelegramIcon,
  YoutubeIcon,
} from "@/components/icons/PcpIcons";

export default function MegaMenuSideWidgets() {
  return (
    <div className="col-span-12 lg:col-span-3 flex flex-col justify-between pl-0 lg:pl-6 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-purple-100 space-y-4">
      <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-50 via-white to-purple-50/70 border border-purple-200/90 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11.5px] font-black uppercase tracking-wider text-[#280063] inline-flex items-center gap-1.5">
            <PlayStoreIcon className="w-4 h-4 shrink-0" />
            <span>PCP Official Apps</span>
          </span>
          <span className="text-[9.5px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-purple-200/80 text-[#280063]">
            Free
          </span>
        </div>
        <p className="text-[11px] text-slate-600 mb-3 leading-snug">
          Access live video classes, 12-hr doubt desks, OMR test analytics &amp; attendance.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <a
            href="https://play.google.com/store/apps/details?id=com.tucmxt.krjete&hl=en_IN"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-white hover:bg-purple-50 border border-purple-200 text-center transition-all group/app shadow-2xs hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-1 mb-1">
              <PlayStoreIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[11px] font-black text-[#280063] group-hover/app:text-purple-900 leading-none">
                PCP AIR
              </span>
            </div>
            <span className="text-[9px] text-slate-500 leading-none">Google Play</span>
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.princeeduhub&hl=en_IN"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-white hover:bg-purple-50 border border-purple-200 text-center transition-all group/app shadow-2xs hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-1 mb-1">
              <PlayStoreIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[11px] font-black text-[#280063] group-hover/app:text-purple-900 leading-none">
                PCP Sikar
              </span>
            </div>
            <span className="text-[9px] text-slate-500 leading-none">Google Play</span>
          </a>
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-white border border-purple-150 shadow-2xs">
        <span className="text-[11px] font-black uppercase tracking-wider text-[#280063] block mb-2">
          Official Social Media
        </span>
        <div className="flex items-center justify-between gap-2 px-1">
          <a
            href="https://www.youtube.com/@PCPSikar"
            target="_blank"
            rel="noopener noreferrer"
            title="YouTube @PCPSikar"
            className="p-2 rounded-xl hover:scale-125 transition-transform duration-200 flex items-center justify-center"
          >
            <YoutubeIcon className="w-6 h-4.5" />
          </a>
          <a
            href="https://www.instagram.com/pcpsikar/"
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram @pcpsikar"
            className="p-2 rounded-xl hover:scale-125 transition-transform duration-200 flex items-center justify-center"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
          <a
            href="https://www.facebook.com/PCPSikarOfficial/"
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook @PCPSikarOfficial"
            className="p-2 rounded-xl text-[#1877f2] hover:scale-125 transition-transform duration-200 flex items-center justify-center"
          >
            <FacebookIcon className="w-5 h-5 fill-current" />
          </a>
          <a
            href="https://t.me/pcpsikar"
            target="_blank"
            rel="noopener noreferrer"
            title="Telegram Channel"
            className="p-2 rounded-xl text-[#24a1de] hover:scale-125 transition-transform duration-200 flex items-center justify-center"
          >
            <TelegramIcon className="w-5 h-5 fill-current" />
          </a>
        </div>
      </div>
    </div>
  );
}
