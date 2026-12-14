import type { ReactNode } from "react";

export function StatementBlock({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-navy px-6 py-24 text-center sm:py-36">
      <p className="eyebrow text-butter/80">{eyebrow}</p>
      <h2 className="mx-auto mt-6 max-w-5xl text-[clamp(2.25rem,7vw,5.5rem)] leading-[1] text-butter">{children}</h2>
    </section>
  );
}
