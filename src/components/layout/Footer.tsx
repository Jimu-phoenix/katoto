import { Link } from "react-router-dom";
import { images } from "@/data/images";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white px-6 py-20 sm:py-28">
      <DraftRibbon />

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <h2 className="text-[clamp(3rem,10vw,6rem)] leading-[1] text-butter font-display uppercase">KATOTO</h2>
            <p className="mt-4 text-sm text-butter/80 max-w-sm">
              Website prototype by YazaIT, built by two Katoto alumni. Not the official school website.
            </p>
            <div className="mt-6 inline-flex items-center gap-2">
              <span className="grid size-10 place-items-center rounded-full bg-white p-1">
                <img src={images.logo.src} alt="" width={56} height={56} className="size-full rounded-full object-contain" />
              </span>
              <span className="text-sm text-butter/80">Striving for Excellence</span>
            </div>
          </div>

          <div className="sm:col-span-2 sm:col-start-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-butter mb-4">Quick links</h3>
            <ul className="space-y-2 text-sm text-butter/80">
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/academics" className="hover:text-white transition-colors">Academics</Link></li>
              <li><Link to="/admissions" className="hover:text-white transition-colors">Admissions</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="sm:col-span-3 sm:col-start-7">
            <h3 className="text-sm font-bold uppercase tracking-wider text-butter mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-butter/80">
              <li>Address: [to be added], Mzuzu, Malawi</li>
              <li>Phone: [to be added]</li>
              <li>Email: [to be added]</li>
              <li>Office hours: [to be added]</li>
            </ul>
          </div>

          <div className="sm:col-span-3 sm:col-start-10">
            <h3 className="text-sm font-bold uppercase tracking-wider text-butter mb-4">Facebook</h3>
            <p className="text-sm text-butter/80 mb-3">The school already has a community on Facebook.</p>
            <a href="[Katoto Facebook page URL]" target="_blank" rel="noopener noreferrer" className="pill pill-outline text-sm">
              Katoto Facebook page
            </a>
          </div>

          <div className="sm:col-span-12">
            <div className="mt-8 border-t border-navy/40 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-xs text-butter/60">
                {`\u00a9`} {new Date().getFullYear()} Katoto Secondary School prototype. All content is sample.
              </p>
              <Link to="/admin-preview" className="pill pill-outline-navy text-sm">Staff preview</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function DraftRibbon() {
  return (
    <div className="bg-navy-deep px-4 py-2 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-butter mb-6">
      Draft prototype by YazaIT. Not the official Katoto Secondary School website. Sample content.
    </div>
  );
}
