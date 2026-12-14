import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent, SheetClose, SheetTitle } from "@/components/ui/sheet";
import { useState } from "react";

const links: [string, string][] = [
  ["Home", "/"], ["About", "/about"], ["Administration", "/administration"], ["Academics", "/academics"],
  ["News and events", "/news"], ["Admissions", "/admissions"], ["Gallery", "/gallery"], ["Contact", "/contact"],
];

export function SiteMenu() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <button className="pill pill-yellow" onClick={() => setOpen(true)}>
          Menu <Menu className="size-4" />
        </button>
      </SheetTrigger>
      <SheetContent className="w-full max-w-none gap-0 border-0 bg-navy-deep p-0 text-white sm:max-w-none">
        <SheetTitle className="sr-only">Site menu</SheetTitle>
        <div className="flex h-full flex-col overflow-y-auto p-6 sm:p-10">
          <div className="flex justify-end">
            <SheetClose onClick={() => setOpen(false)}>
              Close <X className="size-4" />
            </SheetClose>
          </div>
          <nav className="my-auto grid gap-1 py-8" aria-label="Main">
            {links.map(([label, to], i) => (
              <div key={to}>
                <NavLink to={to} onClick={() => setOpen(false)} className="font-display uppercase leading-[1] text-white transition-colors hover:text-butter text-[clamp(2.25rem,8vw,5.5rem)] block">
                  <span className="mr-4 align-top font-sans text-sm font-bold text-butter/70">0{i + 1}</span>{label}
                </NavLink>
              </div>
            ))}
          </nav>
          <p className="text-sm text-white/60">Draft prototype by YazaIT. Not the official school website.</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
