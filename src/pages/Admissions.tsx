import { PageHero } from "@/components/PageHero";
import { admissionSteps, faqs } from "@/data/content";
import { useState } from "react";

export function Admissions() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <PageHero title="Admissions" eyebrow="How to apply" />
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Steps */}
          <div className="mb-16">
            <p className="eyebrow text-navy-deep mb-4">Admission steps</p>
            <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy mb-8">Join us</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {admissionSteps.map((s) => (
                <div key={s.step} className="bg-white rounded-[2rem] border border-border p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-display text-2xl leading-none text-butter bg-navy rounded-full p-2">{s.step}</span>
                    <h3 className="font-display text-lg leading-[1] text-navy">{s.title}</h3>
                  </div>
                  <p className="text-sm text-navy-deep/80">{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-flex rounded-full border-2 border-navy px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-navy">Requirements</span>
              <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy">Entry requirements</h2>
            </div>
            <div className="bg-white rounded-[2rem] border border-border p-6">
              <ul className="list-disc list-inside text-sm text-navy-deep/80 space-y-2">
                <li>[Requirement 1 to be confirmed by the school]</li>
                <li>[Requirement 2 to be confirmed by the school]</li>
                <li>[Requirement 3 to be confirmed by the school]</li>
                <li>[Requirement 4 to be confirmed by the school]</li>
              </ul>
            </div>
          </div>

          {/* Key dates */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-flex rounded-full border-2 border-navy px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-navy">Key dates</span>
              <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy">Important dates</h2>
            </div>
            <div className="bg-white rounded-[2rem] border border-border p-6">
              <ul className="list-disc list-inside text-sm text-navy-deep/80 space-y-2">
                <li>[Opening date: to be confirmed by the school]</li>
                <li>[Closing date: to be confirmed by the school]</li>
                <li>[Interview dates: to be confirmed by the school]</li>
              </ul>
            </div>
          </div>

          {/* Application form button */}
          <div className="mb-16">
            <p className="eyebrow text-navy-deep mb-4">Application form</p>
            <button disabled className="pill pill-navy">Download application form — form coming soon</button>
          </div>

          {/* Fees */}
          <div className="text-sm text-navy-deep/60">
            [Fees: to be confirmed by the school]
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <p className="eyebrow text-navy-deep mb-4">Frequently asked questions</p>
            <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy">Questions & answers</h2>
          </div>
          <div className="space-y-1 border-b border-border">
            {faqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className="border-t border-border">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex justify-between w-full py-4 text-left outline-none"
                  >
                    <span className="font-display text-lg leading-[1] text-navy">{f.q}</span>
                  </button>
                  {isOpen && (
                    <div className="py-4 text-left">
                      <p className="text-sm text-navy-deep/80">{f.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
