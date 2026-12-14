import { PageHero } from "@/components/PageHero";
import { images } from "@/data/images";
import { values } from "@/data/content";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <>
      <PageHero title="About Katoto" eyebrow="Who we are" />
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div className="space-y-6">
                <p className="eyebrow text-navy-deep">Mission</p>
                <h2 className="text-[clamp(2.25rem,5.5vw,4rem)] leading-[1] text-navy">Our mission</h2>
                <p className="text-lg text-navy-deep/80 leading-7">
                  [Placeholder: Our mission is to provide quality secondary education that empowers students to achieve their full potential.]
                </p>
              </div>
              <div className="mt-8 space-y-6">
                <p className="eyebrow text-navy-deep">Vision</p>
                <h2 className="text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy">Our vision</h2>
                <p className="text-lg text-navy-deep/80 leading-7">
                  [Placeholder: To be a leading secondary school in Malawi, known for academic excellence and character development.]
                </p>
              </div>
            </Reveal>
            <Reveal className="relative">
              <div className="relative rounded-[2rem] overflow-hidden bg-navy">
                <img
                  src={images.about.src}
                  alt={images.about.alt}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="size-full object-cover" style={{ objectPosition: images.about.position }}
                />
                <div className="absolute inset-0 bg-navy-deep/30" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Reveal>
              <p className="eyebrow text-navy-deep">Our values</p>
              <h2 className="text-[clamp(2.25rem,5.5vw,4rem)] leading-[1] text-navy">What we stand for</h2>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-[2rem] border border-border p-6 text-center">
                <div className="mx-auto mb-4 bg-butter text-navy-deep rounded-full p-3">
                </div>
                <h3 className="font-display text-xl leading-[1] text-navy">{v.title}</h3>
                <p className="text-sm text-navy-deep/80 mt-2">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Crest + motto */}
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-shrink-0">
              <div className="mx-auto size-40 sm:size-48 rounded-full bg-white p-2">
                <img src={images.logo.src} alt="Katoto crest" width={300} height={300} className="size-full rounded-full object-contain" />
              </div>
            </div>
            <div>
              <Reveal>
                <p className="eyebrow text-navy-deep">Motto</p>
                <h2 className="text-[clamp(2.5rem,7vw,5rem)] leading-[1] text-navy mb-4">Striving for Excellence</h2>
                <p className="text-lg text-navy-deep/80 leading-7">
                  [Placeholder: Our motto guides everything we do at Katoto Secondary School, encouraging every student to aim higher.]
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* History timeline */}
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Reveal>
              <p className="eyebrow text-navy-deep">History</p>
              <h2 className="text-[clamp(2.25rem,5.5vw,4rem)] leading-[1] text-navy">Our journey</h2>
            </Reveal>
          </div>
          <div className="relative pl-12">
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-border" />
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative mb-12 pl-8 last:mb-0">
                <div className="absolute left-[calc(-8px-1px)] top-2 w-4 h-4 rounded-full bg-navy border-2 border-cream" />
                <span className="absolute -top-2 left-[calc(-8px-2px)] text-[10px] font-bold text-navy-deep/60">[Year]</span>
                <div className="bg-white rounded-[2rem] border border-border p-4">
                  <h3 className="font-display text-lg leading-[1] text-navy">[Event {i}]</h3>
                  <p className="text-sm text-navy-deep/80 mt-1">[Placeholder: A milestone in the school's history.]</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
