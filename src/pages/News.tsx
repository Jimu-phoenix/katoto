import { PageHero } from "@/components/PageHero";
import { initialNews, initialEvents } from "@/data/content";
import { SampleBadge } from "@/components/SampleBadge";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";

const categories = ["All", "School news", "Academics", "Sports", "Alumni"];

export function News() {
  const [activeCat, setActiveCat] = useState<string>("all");

  return (
    <>
      <PageHero title="News and events" eyebrow="Latest updates" />
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <SampleBadge />
                <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy">News</h2>
              </div>
              <div className="grid w-full grid-cols-4 sm:grid-cols-5 gap-2 mb-8">
                {categories.map((cat) => {
                  const isActive = activeCat === cat.toLowerCase();
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCat(cat.toLowerCase())}
                      className={`px-4 py-2 rounded-full border border-border bg-white text-navy-deep text-sm font-bold uppercase tracking-wider hover:bg-butter transition-colors ${isActive ? "bg-butter" : ""}`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-6">
                {initialNews
                  .filter((n) => activeCat === "all" || n.category === activeCat)
                  .map((n) => (
                    <article key={n.id} className="bg-white rounded-[2rem] border border-border p-6">
                      <div className="flex items-start gap-4">
                        <div className="shrink-0 bg-navy rounded-lg p-3 mt-1">
                          <span className="text-[10px] font-bold uppercase text-butter">{n.category}</span>
                        </div>
                        <div>
                          <Link to={`/news/${n.slug}`}>
                            <h3 className="font-display text-lg leading-[1] text-navy hover:text-butter transition-colors">{n.title}</h3>
                          </Link>
                          <p className="text-sm text-navy-deep/80 mt-2">{n.excerpt}</p>
                          <span className="text-xs text-navy-deep/60 mt-2 block">{n.date}</span>
                        </div>
                      </div>
                    </article>
                  ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-[1] text-navy mb-6">Upcoming events</h2>
              <ul className="space-y-4">
                {initialEvents.map((e) => (
                  <li key={e.id} className="flex gap-4 items-start bg-white rounded-[2rem] border border-border p-4">
                    <div className="shrink-0 bg-navy text-butter rounded-lg px-3 py-2">
                      <span className="font-display text-xl leading-none block">{new Date(e.date).getDate()}</span>
                      <span className="text-[10px] uppercase block">{new Date(e.date).toLocaleString("default", { month: "short" })}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg leading-[1] text-navy">{e.title}</h3>
                      <p className="text-sm text-navy-deep/80">{e.place}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function NewsDetail() {
  const { slug } = useParams<{ slug: string }>();
  const post = initialNews.find((n) => n.slug === slug);
  if (!post) return (
    <>
      <PageHero title="Article not found" eyebrow="News" />
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-navy-deep">[Sample] This article is not available.</p>
          <Link to="/news" className="pill pill-navy mt-6 inline-block">Back to news</Link>
        </div>
      </section>
    </>
  );
  return (
    <>
      <PageHero title={post.title} eyebrow={post.category} />
      <section className="bg-cream px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <article className="bg-white rounded-[2rem] border border-border p-6 sm:p-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] font-bold uppercase text-butter bg-navy px-2 py-0.5 rounded-full">{post.category}</span>
              <span className="text-xs text-navy-deep/60">{post.date}</span>
            </div>
            <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] leading-[1] text-navy mb-6">{post.title}</h1>
            <div className="space-y-6 text-navy-deep/90 leading-7">
              {post.body.map((p, i) => (
                <p key={i} className="text-lg">{p}</p>
              ))}
            </div>
            <Link to="/news" className="mt-8 inline-block pill pill-outline-navy">Back to news</Link>
          </article>
        </div>
      </section>
    </>
  );
}
