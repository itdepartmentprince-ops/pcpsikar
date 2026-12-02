import { ExternalLinkIcon } from "@/components/icons/PcpIcons";
import VideoReviewsClient from "@/components/sections/VideoReviewsClient";

export default function VideoReviewsSection() {
  const headerSlot = (
    <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 text-center relative z-10 pointer-events-auto">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
        Real Journey. Real Rankers.{" "}
        <span className="text-[#280063]">Real Video Voices.</span>
      </h2>
      <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto font-normal">
        Hover and click any video card to expand and watch live classroom, faculty doubt desks, and topper journey reels directly in action.
      </p>
    </div>
  );

  const footerSlot = (
    <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 relative z-10 pointer-events-auto">
      <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-purple-200/90 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center shrink-0 shadow-xs">
            <svg
              className="w-4 h-4 fill-white text-white ml-0.5"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
            </svg>
          </div>
          <div>
            <p className="text-xs sm:text-sm font-extrabold text-[#280063]">
              200+ Topper Video Interviews &amp; Daily Classroom Lectures
            </p>
            <p className="text-xs text-slate-500">
              Subscribe to official PCP Sikar YouTube channel (@PCPSikar) for complete video archives.
            </p>
          </div>
        </div>
        <a
          href="https://www.youtube.com/@PCPSikar"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shrink-0 transition-transform hover:scale-105"
        >
          <span>Open YouTube @PCPSikar</span>
          <ExternalLinkIcon className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="cv-auto">
      <VideoReviewsClient headerSlot={headerSlot} footerSlot={footerSlot} />
    </div>
  );
}
