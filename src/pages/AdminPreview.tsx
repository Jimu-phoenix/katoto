import { PageHero } from "@/components/PageHero";
import { useSiteContent } from "@/context/SiteContent";
import { useToast, Toaster } from "@/components/ui/sonner";
import { useState } from "react";

export function AdminPreview() {
  const { hero, setHero, news, addNews, removeNews } = useSiteContent();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<string>("news");
  const [line1, setLine1] = useState(hero.line1);
  const [line2, setLine2] = useState(hero.line2);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("School news");
  const [body, setBody] = useState("");

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    addNews({ title, slug: title.toLowerCase().replace(/\s+/g, "-"), excerpt: body.slice(0, 100), body: [body], category: category as any, date: new Date().toISOString().split("T")[0] });
    setTitle("");
    setBody("");
    toast({ title: "News post added (preview only, resets on reload)" });
  };

  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    setHero({ line1, line2 });
    toast({ title: "Homepage hero updated (preview only, resets on reload)" });
  };

  return (
    <>
      <PageHero title="Staff preview" eyebrow="Mock admin" />
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="bg-navy-deep rounded-[2rem] p-4 mb-8 text-center">
            <p className="text-[10px] font-bold uppercase text-butter">Preview only. No login and nothing is saved. Reload resets.</p>
          </div>
          <div className="grid w-full grid-cols-2 gap-2 mb-8">
            <button
              onClick={() => setActiveTab("news")}
              className={`px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === "news" ? "bg-butter text-navy-deep" : "bg-white text-navy-deep border border-border hover:bg-butter"}`}
            >
              Post news
            </button>
            <button
              onClick={() => setActiveTab("hero")}
              className={`px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === "hero" ? "bg-butter text-navy-deep" : "bg-white text-navy-deep border border-border hover:bg-butter"}`}
            >
              Edit homepage headline
            </button>
          </div>

          {activeTab === "news" && (
            <div className="space-y-6">
              <form onSubmit={handleAddNews} className="space-y-4 bg-white rounded-[2rem] border border-border p-6 sm:p-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy-deep">Title</label>
                  <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy" placeholder="[Sample] Term opening notice" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy-deep">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy">
                    <option>School news</option>
                    <option>Academics</option>
                    <option>Sports</option>
                    <option>Alumni</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy-deep">Body</label>
                  <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={4} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy" />
                </div>
                <button type="submit" className="w-full pill pill-navy">Add news post</button>
              </form>

              <div className="bg-white rounded-[2rem] border border-border p-6 sm:p-8">
                <p className="eyebrow text-navy-deep mb-4">Current posts</p>
                <ul className="space-y-3">
                  {news.map((n) => (
                    <li key={n.id} className="flex justify-between items-start p-3 bg-navy/10 rounded-lg">
                      <div>
                        <p className="font-display text-sm leading-[1] text-navy">{n.title}</p>
                        <p className="text-[10px] text-navy-deep/60 uppercase tracking-wider">{n.category}</p>
                      </div>
                      <button onClick={() => removeNews(n.id)} className="text-xs font-bold text-navy hover:text-butter transition-colors">Delete</button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "hero" && (
            <form onSubmit={handleSaveHero} className="bg-white rounded-[2rem] border border-border p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy-deep">Line 1</label>
                <input value={line1} onChange={(e) => setLine1(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy-deep">Line 2</label>
                <input value={line2} onChange={(e) => setLine2(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy" />
              </div>
              <div className="bg-navy rounded-xl p-6 text-center">
                <p className="eyebrow text-butter/80 mb-3">Live preview</p>
                <h1 className="font-display text-2xl leading-[1.0] text-white">{line1}<br /><span className="text-butter">{line2}</span></h1>
              </div>
              <button type="submit" className="w-full pill pill-navy">Save hero headline</button>
            </form>
          )}
        </div>
      </section>
      <Toaster />
    </>
  );
}
