import { createContext, useContext, useState, type ReactNode } from "react";
import { initialNews, initialEvents, type NewsPost, type EventItem } from "@/data/content";

type Ctx = {
  hero: { line1: string; line2: string };
  setHero: (h: { line1: string; line2: string }) => void;
  news: NewsPost[];
  addNews: (p: Omit<NewsPost, "id" | "sample">) => void;
  removeNews: (id: string) => void;
  events: EventItem[];
};
const C = createContext<Ctx | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [hero, setHero] = useState({ line1: "Striving for", line2: "Excellence." });
  const [news, setNews] = useState(initialNews);
  const addNews = (p: Omit<NewsPost, "id" | "sample">) =>
    setNews((n) => [{ ...p, id: crypto.randomUUID(), sample: false }, ...n]);
  const removeNews = (id: string) => setNews((n) => n.filter((x) => x.id !== id));
  return (
    <C.Provider value={{ hero, setHero, news, addNews, removeNews, events: initialEvents }}>
      {children}
    </C.Provider>
  );
}
export const useSiteContent = () => {
  const v = useContext(C);
  if (!v) throw new Error("SiteContentProvider missing");
  return v;
};
