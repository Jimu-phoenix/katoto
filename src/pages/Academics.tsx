import { PageHero } from "@/components/PageHero";
import { departments } from "@/data/content";
import { useState } from "react";

export function Academics() {
  const [openDept, setOpenDept] = useState<string | null>(null);

  return (
    <>
      <PageHero title="Academics" eyebrow="Learning at Katoto" />
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-12">
            {/* Departments */}
            <div>
              <p className="eyebrow text-navy-deep mb-4">Departments</p>
              <span className="inline-flex rounded-full border-2 border-navy px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-navy mb-6">Sample subjects, to be confirmed with the school</span>
              <div className="space-y-1">
                {departments.map((d) => {
                  const isOpen = openDept === d.name;
                  return (
                    <div key={d.name} className="border-b border-border">
                      <button
                        onClick={() => setOpenDept(isOpen ? null : d.name)}
                        className="flex justify-between w-full py-4 text-left outline-none"
                      >
                        <span className="font-display text-lg leading-[1] text-navy">{d.name}</span>
                      </button>
                      {isOpen && (
                        <div className="py-4 text-left">
                          <ul className="list-disc list-inside text-sm text-navy-deep/80 space-y-1">
                            {d.subjects.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MSCE results slot */}
            <div className="bg-white rounded-[2rem] border-2 border-navy p-6">
              <h3 className="font-display text-xl leading-[1] text-navy mb-3">MSCE results</h3>
              <p className="text-sm text-navy-deep/80">[Results summary to be added by the school]</p>
            </div>

            {/* YazaIT block */}
            <div className="bg-navy rounded-[2rem] p-6 sm:p-8 border border-navy">
              <p className="eyebrow text-butter/80 mb-4">Partner programme</p>
              <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-[1] text-butter mb-4">
                YazaIT Computer Studies for MSCE
              </h2>
              <p className="text-sm text-butter/80 mb-6 max-w-md">
                Lessons, quizzes, past papers and revision for MSCE Computer Studies, available from January 2027, with Katoto as launch partner.
              </p>
              <ul className="space-y-2 text-sm text-butter/80 mb-6">
                <li className="flex items-center gap-2">Voluntary for students</li>
                <li className="flex items-center gap-2">Katoto teacher input welcome</li>
                <li className="flex items-center gap-2">Pricing agreed in writing</li>
              </ul>
              <a href="https://yazait.com" target="_blank" rel="noopener noreferrer" className="pill pill-outline text-sm">
                Learn more at yazait.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
