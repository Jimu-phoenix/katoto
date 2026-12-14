import { SiteHeader } from "@/components/layout/SiteHeader";

export function PageHero({ title, eyebrow }: { title: string; eyebrow: string }) {
  return (
    <section className="bg-butter p-3 sm:p-5 lg:p-6">
      <div className="grain relative isolate flex min-h-[60svh] flex-col overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] bg-navy">
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/25 to-navy-deep/35" />

        <SiteHeader />

        <div className="relative mt-auto px-5 pb-10 sm:px-10 sm:pb-14">
          <p className="eyebrow text-butter/80">{eyebrow}</p>
          <h1 className="text-[clamp(3.25rem,13vw,10.5rem)] leading-[1.0] tracking-tight text-white">
            {title.split(" ").map((word, i) => (
              <span key={i} className={i === title.split(" ").length - 1 ? "text-butter" : "text-white"}>
                {word}
              </span>
            ))}
          </h1>
        </div>
      </div>
    </section>
  );
}
