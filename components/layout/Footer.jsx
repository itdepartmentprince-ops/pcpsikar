import { cacheLife } from "next/cache";
import { FOOTER_COURSES_LINKS, LIVE_ORIGIN } from "@/data/homeData";
import {
  AwardIcon,
  FacebookIcon,
  InstagramIcon,
  StarIcon,
  YoutubeIcon,
} from "@/components/icons/PcpIcons";
import FooterSubscribeForm from "@/components/layout/FooterSubscribeForm";
import ElasticMeshWordmark from "@/components/layout/ElasticMeshWordmark";

async function FooterYear() {
  "use cache";
  cacheLife("days");
  return <span id="footer-year">{new Date().getFullYear()}</span>;
}

export default function Footer() {
  return (
    <div className="cv-auto">
      <footer className="relative bg-gradient-to-b from-[#E0DCFF] via-white to-[#E0DCFF] text-slate-800 pt-14 pb-2 sm:pb-3 overflow-hidden w-full border-t border-purple-200/90 font-sans selection:bg-[#280063] selection:text-white select-none">
        <div
          className="absolute top-1/4 -left-20 w-[550px] h-[550px] bg-purple-200/40 rounded-full blur-[140px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-6 -left-10 w-[420px] h-[420px] bg-purple-100/50 rounded-full blur-[120px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/3 -right-20 w-[550px] h-[550px] bg-[#280063]/15 rounded-full blur-[140px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-10 -right-10 w-[450px] h-[450px] bg-purple-200/35 rounded-full blur-[130px] pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#280063]/60 to-transparent" />

        <div className="w-full max-w-[1520px] mx-auto relative z-10 px-4 sm:px-6 lg:px-8 pt-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-8 lg:gap-x-6 xl:gap-x-8 gap-y-10 lg:gap-y-0 mb-14 items-start">
            {/* Brand Identity */}
            <div className="col-span-2 lg:col-span-1 space-y-4">
              <div className="flex flex-col items-start gap-1">
                <span className="text-xs sm:text-[13px] font-bold text-[#280063] tracking-wide">
                  Your Search will End Here...
                </span>
                <div className="flex items-center gap-2 mt-0.5">
                  <h2 className="text-3xl sm:text-4xl font-black text-[#280063] tracking-tight leading-none">
                    PCP <span className="text-[#990100]">SIKAR</span>
                  </h2>
                  <div className="px-2.5 py-1 rounded-md bg-[#FFCC00] text-slate-950 text-xs font-black uppercase tracking-wider shadow-sm">
                    IIT-JEE • NEET
                  </div>
                </div>
                <p className="text-xs text-[#280063] font-bold tracking-wider uppercase mt-1">
                  Premier Division of Prince Eduhub • Sikar &amp; Jaipur
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal pt-1 max-w-xl lg:max-w-none">
                <strong>PCP Sikar (Prince Career Pioneer)</strong> is North India&apos;s premier classroom coaching institute for NEET-UG and IIT-JEE, operational since 2009. Running under the visionary aegis of <strong>Prince Eduhub</strong> (25+ years of academic excellence in Sikar, Rajasthan).
              </p>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href="https://www.facebook.com/pcpsikar"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PCP Sikar on Facebook"
                  className="w-9 h-9 rounded-full bg-white border border-purple-200/90 flex items-center justify-center text-[#280063] hover:text-white hover:bg-[#280063] hover:border-[#280063] transition-all duration-200 shadow-2xs hover:scale-105"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/@pcpsikar"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PCP Sikar on YouTube"
                  className="w-9 h-9 rounded-full bg-white border border-purple-200/90 flex items-center justify-center text-[#280063] hover:text-white hover:bg-[#280063] hover:border-[#280063] transition-all duration-200 shadow-2xs hover:scale-105"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/pcp_sikar"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PCP Sikar on Instagram"
                  className="w-9 h-9 rounded-full bg-white border border-purple-200/90 flex items-center justify-center text-[#280063] hover:text-white hover:bg-[#280063] hover:border-[#280063] transition-all duration-200 shadow-2xs hover:scale-105"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com/pcp_sikar"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PCP Sikar on X"
                  className="w-9 h-9 rounded-full bg-white border border-purple-200/90 flex items-center justify-center text-[#280063] hover:text-white hover:bg-[#280063] hover:border-[#280063] transition-all duration-200 shadow-2xs hover:scale-105"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Courses & Batches */}
            <div className="col-span-1 space-y-3">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span>Courses &amp; Batches</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-700 list-none p-0 m-0 font-semibold">
                {FOOTER_COURSES_LINKS.map((lnk) => (
                  <li key={lnk.label}>
                    <a
                      href={lnk.href}
                      className={`hover:text-[#280063] hover:translate-x-1 inline-block transition-transform${
                        lnk.bold ? " font-bold text-[#280063]" : ""
                      }`}
                    >
                      {lnk.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="col-span-1 space-y-3">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-[#280063] shrink-0" />
                <span>Quick Links</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-700 list-none p-0 m-0 font-semibold">
                <li>
                  <a
                    href={`${LIVE_ORIGIN}/results`}
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform font-bold text-[#280063]"
                  >
                    PCP Sikar Results (All Streams)
                  </a>
                </li>
                <li>
                  <a
                    href={`${LIVE_ORIGIN}/results/jee-main`}
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    JEE Main Results: Yearwise
                  </a>
                </li>
                <li>
                  <a
                    href={`${LIVE_ORIGIN}/results/jee-advanced`}
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    JEE Advanced Results: Yearwise
                  </a>
                </li>
                <li>
                  <a
                    href={`${LIVE_ORIGIN}/results/neet`}
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    NEET-UG Results: Yearwise
                  </a>
                </li>
                <li>
                  <a
                    href="#results-orbit"
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    PCP Hall of Fame
                  </a>
                </li>
                <li>
                  <a
                    href="#pcp-brief-section"
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    Our Campus Journey
                  </a>
                </li>
                <li>
                  <a
                    href="#reviews"
                    className="hover:text-[#280063] hover:translate-x-1 inline-flex items-center gap-1 transition-transform"
                  >
                    <span>Google Reviews (4.6</span>
                    <StarIcon className="w-3 h-3 fill-amber-400 text-amber-400 inline" />
                    <span>)</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#faq-section"
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    Frequently Asked Questions
                  </a>
                </li>
                <li>
                  <a
                    href={`${LIVE_ORIGIN}/about-us`}
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    About Prince Eduhub
                  </a>
                </li>
                <li>
                  <a
                    href={`${LIVE_ORIGIN}/jaipur`}
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    PCP Jaipur (Gopalpura)
                  </a>
                </li>
                <li>
                  <a
                    href={`${LIVE_ORIGIN}/fee-structure#scholarship-calculator`}
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    Scholarship Calculator
                  </a>
                </li>
                <li>
                  <a
                    href={`${LIVE_ORIGIN}/contact`}
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    Contact Counseling Desks
                  </a>
                </li>
                <li>
                  <a
                    href="https://pcpsikar.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform"
                  >
                    Official Portal
                  </a>
                </li>
              </ul>
            </div>

            {/* Admissions Updates */}
            <div className="col-span-2 lg:col-span-1 space-y-3">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span>Admissions Updates</span>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-normal max-w-lg lg:max-w-none">
                Receive updates on NEET/JEE exam alerts, answer keys, and P-SAT scholarship dates.
              </p>

              <FooterSubscribeForm />

              <div className="pt-2">
                <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-100 flex items-center gap-2.5 shadow-2xs max-w-md lg:max-w-none">
                  <AwardIcon className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="text-xs text-slate-800 font-semibold">
                    Rajasthan&apos;s Highest Selection Ratio in NEET &amp; JEE
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright & Legal Strip */}
          <div className="pt-8 border-t border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-700 font-medium">
            <div>
              © <FooterYear /> <strong>PCP Sikar (Prince Career Pioneer)</strong>. A constituent unit of <strong>Prince Eduhub</strong>. All rights reserved.
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <a
                href={`${LIVE_ORIGIN}/terms`}
                className="hover:text-[#280063] transition-colors"
              >
                Terms of Service
              </a>
              <span className="text-purple-200">•</span>
              <a
                href={`${LIVE_ORIGIN}/privacy`}
                className="hover:text-[#280063] transition-colors"
              >
                Privacy Policy
              </a>
              <span className="text-purple-200">•</span>
              <a
                href={`${LIVE_ORIGIN}/sitemap.xml`}
                className="hover:text-[#280063] transition-colors"
              >
                Sitemap
              </a>
              <span className="text-purple-200">•</span>
              <span className="text-[#280063] font-semibold">Sikar • Jaipur</span>
            </div>
          </div>
        </div>

        <ElasticMeshWordmark />
      </footer>
    </div>
  );
}
