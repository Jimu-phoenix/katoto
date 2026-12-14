import { PageHero } from "@/components/PageHero";
import { useToast, Toaster } from "@/components/ui/sonner";

export function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Prototype only. Your message was not sent." });
  };

  return (
    <>
      <PageHero title="Contact us" eyebrow="Get in touch" />
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Info cards */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-[2rem] border border-border p-6">
                <h3 className="font-display text-lg leading-[1] text-navy mb-3">Address</h3>
                <p className="text-sm text-navy-deep/80">[to be added], Mzuzu, Malawi</p>
              </div>
              <div className="bg-white rounded-[2rem] border border-border p-6">
                <h3 className="font-display text-lg leading-[1] text-navy mb-3">Phone</h3>
                <p className="text-sm text-navy-deep/80">[to be added]</p>
              </div>
              <div className="bg-white rounded-[2rem] border border-border p-6">
                <h3 className="font-display text-lg leading-[1] text-navy mb-3">Email</h3>
                <p className="text-sm text-navy-deep/80">[to be added]</p>
              </div>
              <div className="bg-white rounded-[2rem] border border-border p-6">
                <h3 className="font-display text-lg leading-[1] text-navy mb-3">Office hours</h3>
                <p className="text-sm text-navy-deep/80">[to be added]</p>
              </div>
              <div className="bg-white rounded-[2rem] border border-border p-6">
                <h3 className="font-display text-lg leading-[1] text-navy mb-3">Map</h3>
                <p className="text-sm text-navy-deep/80">Map to be added. No external requests are made in this prototype.</p>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-8">
              <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] border border-border p-6 sm:p-10 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy-deep">Name</label>
                    <input type="text" required className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy-deep">Email</label>
                    <input type="email" required className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy-deep">Phone</label>
                  <input type="tel" className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy-deep">Subject</label>
                  <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy">
                    <option>General enquiry</option>
                    <option>Admissions</option>
                    <option>Academics</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy-deep">Message</label>
                  <textarea rows={4} required className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy" />
                </div>
                <button type="submit" className="w-full pill pill-navy">Send message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Toaster />
    </>
  );
}
