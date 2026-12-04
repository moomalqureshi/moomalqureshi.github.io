import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";
import { profile, posts } from "@/lib/content";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: `Blog — ${profile.name}` },
      { name: "description", content: "Notes and write-ups on tech projects, design and learning." },
      { property: "og:title", content: `Blog — ${profile.name}` },
      { property: "og:description", content: "Notes and write-ups on tech projects, design and learning." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Blog,
});

function Blog() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <p className="label text-primary">Writing</p>
        <h1 className="mt-5 font-display text-5xl text-foreground md:text-6xl">
          Blog
        </h1>
        <div className="mt-6 h-1 w-24 bg-primary" />
        <p className="mt-6 text-lg text-muted-foreground">
          Writing about what I build and learn.
        </p>
        <div className="mt-12 border-t border-border">
          {posts.map((p, i) => (
            <article
              key={p.title}
              className="group grid gap-3 border-b border-border py-8 transition hover:bg-card md:grid-cols-[3rem_1fr] md:gap-6 md:px-4"
            >
              <span className="label pt-1 text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="label text-muted-foreground">
                  {p.date} · {p.read} read
                </p>
                <h2 className="mt-3 font-display text-2xl text-foreground transition group-hover:text-primary">
                  {p.title}
                </h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {p.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
