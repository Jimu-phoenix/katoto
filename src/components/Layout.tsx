import { Outlet } from "react-router-dom";
import { DraftRibbon } from "@/components/DraftRibbon";
import { Footer } from "@/components/layout/Footer";

export function Layout() {
  return (
    <div className="min-h-svh flex flex-col bg-cream">
      <DraftRibbon />
      <main className="flex-grow">{<Outlet />}</main>
      <Footer />
    </div>
  );
}
