"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { COURSES_DATA, LIVE_ORIGIN } from "@/data/homeData";
import {
  ArrowRightIcon,
  AtomIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseXIcon,
  PhoneIcon,
  SparklesIcon,
  StethoscopeIcon,
  TrophyIcon,
} from "@/components/icons/PcpIcons";

export default function CoursesClient() {
  const [activeCardId, setActiveCardId] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [modalCourseId, setModalCourseId] = useState(null);

  const modalCourse = modalCourseId
    ? COURSES_DATA.find((c) => c.id === modalCourseId) || null
    : null;

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") setModalCourseId(null);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start pt-2"
        id="courses-grid"
      >
        {COURSES_DATA.map((course) => {
          const isExpanded =
            hoveredCardId === course.id || activeCardId === course.id;

          return (
            <div
              key={course.id}
              data-course-id={course.id}
              onMouseEnter={() => setHoveredCardId(course.id)}
              onMouseLeave={() =>
                setHoveredCardId((prev) => (prev === course.id ? null : prev))
              }
              onClick={() =>
                setActiveCardId((prev) =>
                  prev === course.id ? null : course.id
                )
              }
              className={`course-card group relative rounded-[32px] sm:rounded-[36px] bg-white/95 backdrop-blur-xl transition-all duration-500 flex flex-col justify-between overflow-hidden cursor-pointer ${
                course.featured
                  ? "border border-purple-300/90 shadow-[0_20px_50px_rgba(91,64,207,0.16)] ring-2 ring-purple-600/25"
                  : "border border-purple-100/90 hover:border-purple-300 shadow-[0_12px_36px_rgba(46,8,84,0.06)] hover:shadow-[0_24px_50px_rgba(91,64,207,0.14)]"
              }${isExpanded ? " is-expanded" : ""}`}
            >
              {course.featuredBanner && (
                <div className="bg-[#280063] text-white text-xs font-black uppercase tracking-wider py-1.5 px-4 text-center flex items-center justify-center gap-1.5 shadow-inner">
                  <SparklesIcon className="w-3.5 h-3.5 text-[#FFCC00] animate-pulse" />
                  <span>{course.featuredBanner}</span>
                  <SparklesIcon className="w-3.5 h-3.5 text-[#FFCC00] animate-pulse" />
                </div>
              )}

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div className="course-upper transition-transform duration-400 ease-out transform">
                  <div className="relative mx-auto mb-4 flex flex-col items-center">
                    <div
                      className={`course-circle-ring w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1.5 bg-gradient-to-tr from-[#280063] via-[#280063] to-[#FFCC00] shadow-lg relative transition-all duration-500 border ${
                        course.featured
                          ? "shadow-amber-500/30 border-amber-300/60"
                          : course.avatarType === "trophy"
                          ? "shadow-purple-900/25 border-amber-300/50"
                          : "shadow-purple-900/25 border-amber-300/60"
                      }`}
                    >
                      <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#280063] to-[#1a0533] relative flex items-center justify-center shadow-inner">
                        {course.avatarType === "trophy" ? (
                          <div className="flex flex-col items-center justify-center text-center p-2">
                            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 mb-1">
                              <TrophyIcon className="w-5 h-5 text-[#FFCC00]" />
                            </div>
                            <span className="text-xs font-black uppercase tracking-wider text-purple-200">
                              OLYMPIAD
                            </span>
                          </div>
                        ) : (
                          <div className="relative w-full h-full">
                            <Image
                              src={course.avatarImage}
                              alt={course.avatarAlt}
                              width={160}
                              height={160}
                              loading="lazy"
                              className="course-avatar-img w-full h-full object-cover object-top filter brightness-105 contrast-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-1">
                              <div className="w-6 h-6 rounded-full bg-white/95 shadow-md flex items-center justify-center border border-white/80">
                                {course.avatarIcon === "atom" ? (
                                  <AtomIcon className="w-3 h-3 text-[#280063]" />
                                ) : (
                                  <StethoscopeIcon className="w-3 h-3 text-[#280063]" />
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-[-12px] z-10">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs sm:text-xs font-black uppercase tracking-wider shadow-md border border-white/80 ${course.circlePillClass}`}
                      >
                        {course.circlePill}
                      </span>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="mb-1.5">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-black uppercase tracking-wider border ${course.streamBadgeColor}`}
                      >
                        {course.stream}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-snug group-hover:text-[#280063] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm font-bold text-[#280063] mt-1">
                      {course.subtitle}
                    </p>
                    <div className="course-idle-pill transition-all duration-300 overflow-hidden max-h-24 opacity-100 mt-3">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-50/90 text-purple-900 text-xs font-bold border border-purple-200/90 shadow-2xs">
                        <SparklesIcon className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{course.idlePillText}</span>
                      </span>
                      <div className="mt-2.5 text-xs text-slate-600 font-semibold flex items-center justify-center gap-1">
                        <span>Hover to reveal curriculum &amp; doubt counters</span>
                        <ChevronDownIcon className="w-3.5 h-3.5 text-purple-600 animate-bounce" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="course-drawer transition-all duration-500 ease-out overflow-hidden max-h-0 opacity-0 mt-0 pt-0 pointer-events-none">
                  <p className="text-sm text-slate-700 leading-relaxed font-normal mb-3.5 text-center">
                    {course.description}
                  </p>
                  <div className="grid grid-cols-3 gap-2 py-2.5 px-2 rounded-2xl bg-slate-50/90 border border-slate-100 mb-3.5">
                    {course.stats.map((st) => (
                      <div key={st.label} className="text-center">
                        <span className="block text-sm font-black text-[#280063]">
                          {st.value}
                        </span>
                        <span className="block text-xs text-slate-600 font-medium truncate">
                          {st.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1.5 text-left mb-2">
                    {course.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-sm font-medium text-slate-700"
                      >
                        <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-0">
                <div
                  data-course-id={course.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setModalCourseId(course.id);
                  }}
                  className={`course-modal-trigger w-full rounded-2xl p-2.5 sm:p-3 border border-purple-200/90 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between gap-2.5 cursor-pointer group/oval ${
                    course.featured
                      ? "bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063]"
                      : course.id === "neet-ug"
                      ? "bg-gradient-to-r from-purple-50 via-[#E0DCFF] to-amber-50/40"
                      : "bg-gradient-to-r from-purple-50 via-[#E0DCFF] to-purple-50"
                  }`}
                >
                  <div className="flex items-center gap-2 pl-2 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center shrink-0 border border-purple-100">
                      <svg
                        className="w-3 h-3 text-purple-700"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M8 2v4" />
                        <path d="M16 2v4" />
                        <rect width="18" height="18" x="3" y="4" rx="2" />
                        <path d="M3 10h18" />
                      </svg>
                    </div>
                    <div className="truncate">
                      <div
                        className={`text-sm font-bold truncate leading-tight ${
                          course.featured ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {course.ctaTitle}
                      </div>
                      <div
                        className={`text-xs truncate mt-0.5 ${
                          course.featured
                            ? "text-amber-200 font-medium"
                            : "text-purple-700 font-semibold"
                        }`}
                      >
                        {course.ctaSub}
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all shadow-sm group-hover/oval:scale-105 ${
                        course.featured
                          ? "bg-[#FFCC00] hover:bg-white text-slate-950 font-black"
                          : "bg-[#280063] text-white"
                      }`}
                    >
                      <span>{course.ctaBtnText}</span>
                      <ArrowRightIcon className="w-3 h-3 group-hover/oval:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Course Details Modal */}
      <div
        id="course-modal"
        onClick={(e) => {
          if (e.target === e.currentTarget) setModalCourseId(null);
        }}
        className={`${
          modalCourse ? "" : "hidden "
        }fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm`}
      >
        <div
          id="course-modal-box"
          className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-purple-200 p-6 sm:p-8 relative animate-fade-in"
        >
          <button
            id="course-modal-close"
            type="button"
            aria-label="Close modal"
            onClick={() => setModalCourseId(null)}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          >
            <CloseXIcon className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3 mb-4">
            <span
              id="cm-stream"
              className={`px-2.5 py-0.5 rounded-md text-xs font-black uppercase tracking-wider border ${
                modalCourse ? modalCourse.streamBadgeColor : ""
              }`}
            >
              {modalCourse?.stream}
            </span>
            <span className="text-xs font-bold text-purple-700">
              Session 2026-27
            </span>
          </div>
          <h3
            id="cm-title"
            className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2"
          >
            {modalCourse?.title}
          </h3>
          <p
            id="cm-desc"
            className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed"
          >
            {modalCourse?.description}
          </p>
          <div className="space-y-4 mb-6">
            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#280063] mb-2 flex items-center gap-1.5">
                <svg
                  className="w-3.5 h-3.5 text-purple-700"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
                </svg>
                <span>Core Curriculum &amp; Subjects</span>
              </h4>
              <ul
                id="cm-subjects"
                className="space-y-1.5 text-xs text-slate-700 font-medium"
              >
                {modalCourse?.subjects.map((sub) => (
                  <li key={sub} className="flex items-center gap-2">
                    <CheckIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{sub}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100">
              <h4 className="text-xs font-black uppercase tracking-wider text-amber-950 mb-1 flex items-center gap-1.5">
                <svg
                  className="w-3.5 h-3.5 text-amber-700"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <span>Examination &amp; Mock Test Schedule</span>
              </h4>
              <p
                id="cm-tests"
                className="text-xs text-slate-700 font-medium leading-relaxed"
              >
                {modalCourse?.tests}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-1 flex items-center gap-1.5">
                <svg
                  className="w-3.5 h-3.5 text-purple-700"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span>Residential Hostels &amp; Scholarships</span>
              </h4>
              <p
                id="cm-hostel"
                className="text-xs text-slate-600 font-medium leading-relaxed"
              >
                {modalCourse
                  ? `${modalCourse.hostel} • ${modalCourse.scholarship}`
                  : ""}
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-4 border-t border-slate-100">
            <a
              id="cm-link"
              href={
                modalCourse
                  ? `${LIVE_ORIGIN}/courses/${modalCourse.id}`
                  : `${LIVE_ORIGIN}/courses`
              }
              className="w-full sm:flex-1 py-3 px-4 rounded-2xl bg-[#280063] text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-md transition-all no-underline text-center"
            >
              <span>View Full Course Syllabus &amp; Routine</span>
              <ArrowRightIcon className="w-4 h-4 text-amber-300" />
            </a>
            <a
              href="tel:9610892222"
              className="w-full sm:w-auto py-3 px-4 rounded-2xl bg-purple-50 hover:bg-purple-100 text-[#280063] text-xs font-black flex items-center justify-center gap-1.5 border border-purple-200 transition-all no-underline"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#280063]" />
              <span>9610892222</span>
            </a>
            <a
              href="https://wa.me/919610892222?text=Hello%20PCP%20Sikar,%20I%20want%20to%20know%20more%20about%20admissions"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-md transition-all no-underline"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
