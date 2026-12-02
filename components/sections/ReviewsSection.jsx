import { GOOGLE_REVIEWS } from "@/data/homeData";
import {
  CheckCircleIcon,
  CheckIcon,
  ExternalLinkIcon,
  MapPinIcon,
  StarIcon,
} from "@/components/icons/PcpIcons";
import ReviewsHighlightText from "@/components/sections/ReviewsHighlightText";
import {
  ReviewAvatar,
  ReviewFooterWithReply,
} from "@/components/sections/ReviewCardIslands";

const MARQUEE_COLS = [
  { col: 0, trackClass: "marquee-up-fast", wrapperClass: "" },
  { col: 1, trackClass: "marquee-down-fast", wrapperClass: "hidden sm:block" },
  { col: 2, trackClass: "marquee-up-normal", wrapperClass: "hidden md:block" },
  { col: 3, trackClass: "marquee-down-normal", wrapperClass: "hidden lg:block" },
  { col: 4, trackClass: "marquee-up-slow", wrapperClass: "hidden xl:block" },
];

export default function ReviewsSection() {
  const verifiedBadge = (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200/70">
      <CheckCircleIcon className="w-2.5 h-2.5 text-emerald-600" />
      <span>Google Verified</span>
    </span>
  );

  return (
    <div className="cv-auto">
      <section
        id="reviews"
        className="relative z-10 pt-4 sm:pt-5 lg:pt-5 pb-1 sm:pb-1.5 lg:pb-2 bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] text-slate-900 overflow-hidden font-sans shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
        style={{ contentVisibility: "visible", contain: "none" }}
      >
        <div className="absolute top-0 left-10 w-[500px] h-[350px] bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] bg-[#280063]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-28 -translate-y-1/2 w-[350px] sm:w-[450px] h-[450px] bg-gradient-to-l from-amber-400/15 via-amber-500/8 to-transparent rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute -top-16 -right-20 w-[300px] h-[300px] bg-amber-400/12 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-16 -right-20 w-[300px] h-[300px] bg-amber-500/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-[14%] sm:w-[12%] bg-gradient-to-l from-amber-400/10 to-transparent pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Institutional Banner */}
          <div className="reveal-scroll rounded-xl sm:rounded-2xl bg-white border border-purple-200/90 shadow-[0_8px_30px_-12px_rgba(46,8,84,0.06)] p-3 sm:p-3.5 lg:p-4 mb-1 sm:mb-1.5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8">
              <div className="max-w-3xl flex-1">
                <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                  Trusted by <ReviewsHighlightText /> Across India
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-600 mt-1 font-normal leading-relaxed">
                  Live authentic reviews from aspirants and guardians enrolled in NEET-UG, IIT-JEE (Main + Advanced), and residential hostel programs at PCP Sikar.
                </p>
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5 pt-2 border-t border-purple-100">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-[#E0DCFF] text-[#280063] border border-[#D8CCFC]">
                    <CheckIcon className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span>100% Authenticated Google Feed</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-[#E0DCFF] text-[#280063] border border-[#D8CCFC]">
                    <CheckIcon className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span>Medical &amp; Engineering Selections</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-[#E0DCFF] text-[#280063] border border-[#D8CCFC]">
                    <CheckIcon className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span>Continuous Doubt &amp; Hostel Mentorship</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between shrink-0 gap-3 pt-3 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-purple-100/90">
                <div className="flex items-center gap-3 bg-gradient-to-br from-purple-50/80 via-white to-[#E0DCFF]/60 px-3.5 py-2 rounded-xl border border-purple-200/80 shadow-2xs">
                  <div className="w-9 h-9 rounded-lg bg-white shadow-2xs border border-purple-100 flex items-center justify-center shrink-0">
                    <svg className="w-4.5 h-4.5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-2xl font-black text-[#280063] tracking-tight leading-none">
                        4.6
                      </span>
                      <div className="flex items-center text-amber-400">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <StarIcon
                            key={i}
                            className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Excellent
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-600 mt-1 flex items-center gap-1.5">
                      <span className="text-[#280063] font-bold">1,315+ Reviews</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500">Palwas &amp; Piprali</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <a
                    href="https://search.google.com/local/writereview?placeid=ChIJR3xYQV6kbDkR9PbItQ6ea9A"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-[#280063] text-white font-bold text-xs whitespace-nowrap transition-all shadow-xs hover:shadow-md active:scale-98 group/btn"
                  >
                    <span>Review on Google</span>
                    <ExternalLinkIcon className="w-3.5 h-3.5 text-purple-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                  <a
                    href="https://maps.google.com/?q=PCP+Sikar+Palwas+Road"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full border border-purple-200/90 hover:border-[#280063] bg-white hover:bg-purple-50 text-slate-700 hover:text-[#280063] font-semibold text-xs whitespace-nowrap transition-all shadow-2xs"
                    title="View Campuses on Google Maps"
                  >
                    <MapPinIcon className="w-3.5 h-3.5 text-purple-600" />
                    <span>Campus on Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 5-Column Vertical Scrolling Reviews Container */}
          <div className="relative h-[360px] sm:h-[380px] lg:h-[390px] overflow-hidden rounded-xl">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-3 sm:h-4 z-20"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(37,6,69,0.7) 0%, transparent 100%)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-4 sm:h-5 z-20"
              style={{
                background:
                  "linear-gradient(to top, #280063 0%, rgba(28,3,51,0.6) 50%, transparent 100%)",
              }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-2.5 h-full">
              {MARQUEE_COLS.map(({ col, trackClass, wrapperClass }) => {
                const items = GOOGLE_REVIEWS.filter((_, i) => i % 5 === col);
                const doubled = [...items, ...items];
                return (
                  <div
                    key={col}
                    className={`marquee-column overflow-hidden h-full${
                      wrapperClass ? ` ${wrapperClass}` : ""
                    }`}
                  >
                    <div
                      className={`marquee-track ${trackClass} flex flex-col`}
                      data-review-col={col}
                    >
                      {doubled.map((rev, idx) => (
                        <div
                          key={`${col}-${rev.reviewerName}-${idx}`}
                          className="rev-card flex flex-col justify-between p-2.5 sm:p-3 rounded-xl bg-white border border-purple-200/80 shadow-[0_4px_14px_-4px_rgba(59,17,101,0.05)] hover:shadow-md hover:border-[#280063]/60 transition-all duration-300 mb-2 select-none group/card"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-1.5 mb-1.5">
                              <div className="flex items-center gap-2 min-w-0">
                                <ReviewAvatar
                                  src={rev.profilePhotoUrl}
                                  name={rev.reviewerName}
                                />
                                <div className="min-w-0">
                                  <h4 className="text-xs font-bold text-slate-900 leading-snug truncate">
                                    {rev.reviewerName}
                                  </h4>
                                  <span className="text-xs text-slate-400 block">
                                    {rev.timeAgo}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center text-amber-400 shrink-0">
                                {Array.from({ length: rev.starRating || 5 }).map(
                                  (_, sIdx) => (
                                    <StarIcon
                                      key={sIdx}
                                      className="w-3 h-3 fill-amber-400 text-amber-400"
                                    />
                                  )
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-slate-700 leading-relaxed font-normal mb-1.5 line-clamp-3 group-hover/card:line-clamp-none transition-all">
                              {rev.comment}
                            </p>
                          </div>

                          {rev.ownerReply ? (
                            <ReviewFooterWithReply
                              verifiedBadge={verifiedBadge}
                              ownerReply={rev.ownerReply}
                            />
                          ) : (
                            <div className="pt-1.5 border-t border-purple-50 flex items-center justify-between text-xs">
                              {verifiedBadge}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
