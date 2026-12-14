import { images, gallery } from "@/data/images";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

const blobs = [
  { img: gallery[0], shape: "rounded-[58%_42%_55%_45%/50%_60%_40%_50%]", bg: "bg-butter" },
  { img: gallery[1], shape: "rounded-full", bg: "bg-navy" },
  { img: gallery[2], shape: "rounded-t-full rounded-b-[2rem]", bg: "bg-white" },
];

export function IntroBlobs() {
  return (
    <section className="relative bg-cream px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <Reveal>
          <h2 className="text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[1] text-navy">
            A school that grows with every student.
          </h2>
        </Reveal>
        <Reveal>
          <p className="max-w-md text-lg text-navy-deep/80">
            [Two or three sentences from the school about its mission and what students can expect. Replace this text
            with the school's own words.]
          </p>
        </Reveal>
      </div>

      <ul className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-4">
        {blobs.map((b, i) => (
          <li key={i} className={cn("aspect-square overflow-hidden", b.shape, b.bg)}>
            <img src={b.img.src} alt={b.img.alt} width={600} height={600} loading="lazy"
                 className="size-full object-cover" style={{ objectPosition: b.img.position }} />
          </li>
        ))}
        <li className="grid aspect-square place-items-center rounded-full bg-navy">
          <span className="grid size-2/3 place-items-center rounded-full bg-white p-2">
            <img src={images.logo.src} alt="Katoto crest" width={300} height={300} loading="lazy" className="size-full rounded-full object-contain" />
          </span>
        </li>
      </ul>
    </section>
  );
}
