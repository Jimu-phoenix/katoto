import { SiteHeader } from "@/components/layout/SiteHeader";
import { images } from "@/data/images";
import { useSiteContent } from "@/context/SiteContent";
import { Link } from "react-router-dom";

export function Hero() {
  const { hero } = useSiteContent();
  return (
    <section className="bg-butter p-3 sm:p-5 lg:p-6">
      <div className="grain relative isolate flex min-h-[88svh] flex-col overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
        <img
          src={images.hero.src}
          alt={images.hero.alt}
          width={1600}
          height={1000}
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
          style={{ objectPosition: images.hero.position }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/25 to-navy-deep/35" />

        <SiteHeader />

        <div className="relative mt-auto px-5 pb-10 sm:px-10 sm:pb-14">
          <h1 className="text-[clamp(3.25rem,13vw,10.5rem)] leading-[1.0] tracking-tight text-white">
            {hero.line1}<br /><span className="text-butter">{hero.line2}</span>
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/admissions" className="pill pill-yellow">How to apply</Link>
            <Link to="/academics" className="pill pill-outline">Explore academics</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
