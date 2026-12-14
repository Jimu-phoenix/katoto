import { PageHero } from "@/components/PageHero";
import { staff } from "@/data/content";
import { SampleBadge } from "@/components/SampleBadge";

export function Administration() {
  return (
    <>
      <PageHero title="Administration" eyebrow="Meet our team" />
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <SampleBadge />
              <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy">Administration</h2>
            </div>
          </div>
          <p className="text-lg text-navy-deep/80 mb-12 max-w-2xl">
            [Placeholder: Meet the school administration team. These are sample entries to be replaced with real staff information.]
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {staff.map((s, i) => (
              <div key={i} className="bg-white rounded-[2rem] border border-border p-6 text-center">
                <div className="mx-auto size-20 sm:size-24 rounded-full bg-butter flex items-center justify-center mb-4">
                </div>
                <h3 className="font-display text-lg leading-[1] text-navy">{s.name}</h3>
                <p className="text-sm text-navy-deep/70 font-medium mt-1">{s.role}</p>
                <p className="text-xs text-navy-deep/60 mt-3">{s.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
