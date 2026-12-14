import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiteMenu } from "@/components/layout/SiteMenu";
import { images } from "@/data/images";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between p-5 sm:p-8">
      <Link to="/" aria-label="Katoto Secondary School, home" className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-full bg-white p-1 sm:size-14">
          <img src={images.logo.src} alt="" width={56} height={56} className="size-full rounded-full object-contain" />
        </span>
        <span className="hidden font-display text-lg uppercase leading-[1] tracking-wide text-white sm:block">
          Katoto<br />Secondary<br />School
        </span>
      </Link>
      <div className="flex items-center gap-2 sm:gap-3">
        <Link to="/admissions" className="hidden sm:block pill pill-outline">Admissions <ArrowRight className="size-4" /></Link>
        <SiteMenu />
      </div>
    </header>
  );
}
