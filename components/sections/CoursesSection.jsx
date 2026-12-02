import CoursesClient from "@/components/sections/CoursesClient";

export default function CoursesSection() {
  return (
    <div className="cv-auto">
      <section
        id="courses"
        className="py-10 sm:py-12 lg:py-14 bg-white text-slate-900 relative overflow-hidden select-none scroll-mt-20"
      >
        <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/25 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/25 rounded-full blur-[110px] pointer-events-none" />

        <div className="relative z-10 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-4.5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Our Flagship <span className="text-[#280063]">Classroom Programs</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2.5 font-normal max-w-2xl mx-auto leading-relaxed">
              Engineered with 25 years of academic discipline, North India’s only 12-hour continuous faculty doubt desks, and national AIR 1 benchmarks.
            </p>
          </div>

          <CoursesClient />
        </div>
      </section>
    </div>
  );
}
