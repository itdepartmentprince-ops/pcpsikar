import Image from "next/image";
import { HOME_SLIDES } from "@/data/homeData";

export default function HomeSliderSection() {
  const allSlides = [...HOME_SLIDES, ...HOME_SLIDES, ...HOME_SLIDES];

  return (
    <section
      id="pcp-home-slider-marquee"
      className="w-full bg-white pt-3 sm:pt-4 pb-4 sm:pb-5 overflow-hidden select-none relative"
      aria-label="PCP Continuous Sliding Banners"
    >
      <div className="absolute top-0 bottom-0 left-0 w-8 sm:w-16 md:w-28 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-8 sm:w-16 md:w-28 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />
      <div className="slide-marquee-container w-full overflow-hidden relative cursor-pointer">
        <div className="slide-marquee-track py-1" id="home-slider-track">
          {allSlides.map((s, idx) => (
            <div
              key={`${s.image}-${idx}`}
              className="shrink-0 w-[300px] sm:w-[440px] md:w-[560px] lg:w-[680px] xl:w-[760px] aspect-[2.4/1] rounded-2xl sm:rounded-3xl lg:rounded-[28px] overflow-hidden shadow-lg shadow-purple-950/10 border border-purple-100/90 bg-slate-900 group"
            >
              <a
                href={s.link}
                className="block w-full h-full relative overflow-hidden"
                title={s.title}
              >
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(max-width: 640px) 300px, (max-width: 768px) 440px, (max-width: 1024px) 560px, (max-width: 1280px) 680px, 760px"
                  loading={idx < 4 ? "eager" : "lazy"}
                  className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
