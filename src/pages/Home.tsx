import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { IntroBlobs } from "@/components/home/IntroBlobs";
import { StatementBlock } from "@/components/StatementBlock";
import { images } from "@/data/images";
import { Reveal } from "@/components/Reveal";
import { SampleBadge } from "@/components/SampleBadge";
import { useSiteContent } from "@/context/SiteContent";
import { cn } from "@/lib/utils";
import { initialEvents } from "@/data/content";

export function Home() {
  const { news } = useSiteContent();
  return (
    <>
      <Hero />
      <IntroBlobs />

      {/* Quick links */}
      <section className="bg-cream px-6 py-20 sm:py-28">
        <Reveal>
          <div className="mx-auto max-w-7xl">
            <p className="eyebrow text-navy-deep mb-6">Quick links</p>
            <h2 className="text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[1] text-navy mb-12">Explore Katoto</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Admissions", to: "/admissions", navy: true },
                { label: "Academics", to: "/academics", navy: false },
                { label: "News and events", to: "/news", navy: true },
                { label: "Gallery", to: "/gallery", navy: false },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.to}
                  className={cn(
                    "group relative block aspect-square rounded-[2rem] p-6 flex flex-col justify-between transition-colors",
                    link.navy ? "bg-navy text-white" : "bg-butter text-navy-deep border border-navy",
                  )}
                >
                  <div>
                    <h3 className="font-display text-[clamp(1.5rem,4vw,2.25rem)] leading-[1]">{link.label}</h3>
                    <p className="mt-2 text-sm opacity-90">[Placeholder description for {link.label.toLowerCase()}.]</p>
                  </div>
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Statement block */}
      <StatementBlock eyebrow="Our motto">Striving for excellence. In class. On the field. In life.</StatementBlock>

      {/* Photo with caption */}
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative rounded-[2rem] overflow-hidden bg-navy">
            <img
              src={images.wide.src}
              alt={images.wide.alt}
              width={1600}
              height={900}
              loading="lazy"
              className="size-full object-cover" style={{ objectPosition: images.wide.position }}
            />
            <div className="absolute inset-0 bg-navy-deep/40" />
            <div className="absolute bottom-0 left-0 p-8 sm:p-12">
              <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1] text-white">
                Learning that prepares you for what comes next.
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Exceptional learning */}
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Reveal>
              <p className="eyebrow text-navy-deep mb-4">Exceptional learning</p>
              <h2 className="text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[1] text-navy">Learning at Katoto</h2>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Qualified teachers", text: "[Placeholder: Our teachers are dedicated to student success.]" },
              { title: "Modern classrooms", text: "[Placeholder: Well-equipped learning spaces.]" },
              { title: "Student support", text: "[Placeholder: Guidance and counselling available.]" },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-[2rem] border border-border p-6">
                <h3 className="font-display text-xl leading-[1] text-navy mb-3">{f.title}</h3>
                <p className="text-sm text-navy-deep/80">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YazaIT block */}
      <section className="bg-navy px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grain relative isolate rounded-[2rem] bg-navy border-2 border-navy p-8 sm:p-12 text-center">
            <p className="eyebrow text-butter/80 mb-6">Partner programme</p>
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1] text-butter mb-6">
              YazaIT Computer Studies for MSCE
            </h2>
            <p className="text-sm text-butter/80 max-w-2xl mx-auto mb-8">
              Lessons, quizzes, past papers and revision for MSCE Computer Studies, available from January 2027, with Katoto as launch partner.
            </p>
            <ul className="flex flex-col sm:flex-row gap-4 justify-center text-sm text-butter/80">
              <li className="flex items-center gap-2">Voluntary for students</li>
              <li className="flex items-center gap-2">Katoto teacher input welcome</li>
              <li className="flex items-center gap-2">Pricing agreed in writing</li>
            </ul>
            <a href="https://yazait.com" target="_blank" rel="noopener noreferrer" className="mt-8 pill pill-outline">
              Learn more at yazait.com
            </a>
          </div>
        </div>
      </section>

      {/* Latest news + Upcoming events */}
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <SampleBadge />
                <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy">Latest news</h2>
              </div>
              <div className="space-y-6">
                {news.slice(0, 3).map((n) => (
                  <article key={n.id} className="flex gap-4">
                    <div className="shrink-0 bg-navy rounded-lg p-3">
                      <span className="text-[10px] font-bold uppercase text-butter">{n.category}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg leading-[1] text-navy">{n.title}</h3>
                      <p className="text-sm text-navy-deep/80 mt-1">{n.excerpt}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy mb-6">Upcoming events</h2>
              <ul className="space-y-4">
                {initialEvents.slice(0, 3).map((e) => (
                  <li key={e.id} className="flex gap-4 items-start">
                    <div className="shrink-0 bg-navy text-butter rounded-lg px-3 py-2">
                      <span className="font-display text-xl leading-none block">{new Date(e.date).getDate()}</span>
                      <span className="text-[10px] uppercase block">{new Date(e.date).toLocaleString("default", { month: "short" })}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg leading-[1] text-navy">{e.title}</h3>
                      <p className="text-sm text-navy-deep/80">{e.place}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Alumni strip */}
      <section className="bg-butter px-6 py-20 sm:py-28 relative overflow-hidden">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-navy p-8 sm:p-12 text-center relative z-10">
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1] text-butter mb-4">
            Katoto alumni: stay connected
          </h2>
          <p className="text-sm text-butter/90 mb-8 max-w-xl mx-auto">[Placeholder text about alumni network and staying connected.]</p>
          <button className="pill pill-navy" onClick={() => alert("Preview only. This is an optional service, not part of the free website.")}>
            Join the alumni list
          </button>
        </div>
      </section>

      {/* Facebook strip */}
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[2rem] bg-white p-8 sm:p-12 border border-border">
          <div>
            <p className="text-sm text-navy-deep">The school already has a community on Facebook.</p>
          </div>
          <a href="[Katoto Facebook page URL]" target="_blank" rel="noopener noreferrer" className="pill pill-outline-navy">
            Katoto Facebook page
          </a>
        </div>
      </section>
    </>
  );
}
