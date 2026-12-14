import { PageHero } from "@/components/PageHero";
import { gallery } from "@/data/images";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useState } from "react";

const chips = ["All", "Campus", "Classes", "Events"];

export function Gallery() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  return (
    <>
      <PageHero title="Gallery" eyebrow="Our school in photos" />
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
            <div>
              <p className="eyebrow text-navy-deep mb-2">Photo gallery</p>
              <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy">Campus life</h2>
            </div>
            <div className="flex gap-2">
              {chips.map((c) => (
                <button key={c} className="px-4 py-2 rounded-full border border-border bg-white text-navy-deep text-sm font-bold uppercase tracking-wider hover:bg-butter transition-colors">
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((img, i) => (
              <div key={i} className="relative aspect-[4/3] rounded-[2rem] overflow-hidden bg-navy group" onClick={() => { setCurrent(i); setOpen(true); }}>
                <img src={img.src} alt={img.alt} width={800} height={600} loading="lazy"
                     className="size-full object-cover group-hover:scale-105 transition-transform duration-300" style={{ objectPosition: img.position }} />
                <div className="absolute bottom-0 left-0 p-4">
                  <span className="text-[10px] font-bold uppercase text-butter bg-navy-deep/80 px-2 py-1 rounded-t-xl">Photo {i + 1}</span>
                </div>
              </div>
            ))}
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden bg-navy border-2 border-navy-deep flex flex-col items-center justify-center p-6">
              <span className="mb-2 text-navy-deep/40">+</span>
              <p className="text-xs font-bold uppercase text-navy-deep/60">Photo coming soon</p>
            </div>
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden bg-butter border-2 border-butter flex flex-col items-center justify-center p-6">
              <span className="mb-2 text-navy-deep/40">+</span>
              <p className="text-xs font-bold uppercase text-navy-deep/60">Photo coming soon</p>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-navy-deep p-0 sm:max-w-[90vw] sm:max-h-[90vh]">
          <button onClick={() => setOpen(false)} className="absolute top-4 right-4 z-10 text-white opacity-70 hover:opacity-100">
            <X className="size-6" />
          </button>
          <div className="relative flex items-center justify-center p-4">
            <button
              onClick={() => setCurrent((c) => (c === 0 ? gallery.length - 1 : c - 1))}
              className="absolute left-0 z-20 text-white bg-navy-deep/80 px-4 py-2 rounded-full hover:bg-butter hover:text-navy-deep transition-colors"
            >
              <ArrowLeft className="size-5" />
            </button>
            <img src={gallery[current].src} alt={gallery[current].alt} width={1200} height={900}
                 className="max-w-full max-h-[70vh] rounded-xl object-cover" style={{ objectPosition: gallery[current].position }} />
            <button
              onClick={() => setCurrent((c) => (c === gallery.length - 1 ? 0 : c + 1))}
              className="absolute right-0 z-20 text-white bg-navy-deep/80 px-4 py-2 rounded-full hover:bg-butter hover:text-navy-deep transition-colors"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
