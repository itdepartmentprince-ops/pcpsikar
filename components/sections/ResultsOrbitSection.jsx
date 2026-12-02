import ResultsOrbitClient from "@/components/sections/ResultsOrbitClient";

export default function ResultsOrbitSection() {
  return (
    <div className="cv-auto">
      <section
        id="results-orbit"
        className="relative scroll-mt-24 pt-10 sm:pt-12 lg:pt-14 pb-6 sm:pb-8 lg:pb-10 bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] text-white overflow-hidden font-sans select-none shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-purple-600/20 via-[#280063]/20 to-[#FFCC00]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <ResultsOrbitClient />
        </div>
      </section>
    </div>
  );
}
