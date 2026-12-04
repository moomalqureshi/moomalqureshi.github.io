import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-jungle.jpg";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";
import { profile, projects } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.name} — Projects` },
      { name: "description", content: profile.intro },
      { property: "og:title", content: `${profile.name} — Projects` },
      { property: "og:description", content: profile.intro },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6">
        <section className="grid-concrete -mx-6 grid items-center gap-10 border-b border-border px-6 py-16 md:grid-cols-2 md:px-12 md:py-24">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="label text-primary">{profile.role}</p>
            <h1 className="mt-6 font-display text-5xl leading-[0.95] text-foreground md:text-7xl">
              Hi, I'm
              <br />
              {profile.name.split(" ")[0]}.
            </h1>
            <div className="mt-6 h-1 w-24 bg-primary" />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              {profile.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#work"
                className="label bg-primary px-7 py-4 font-semibold text-primary-foreground transition hover:shadow-block-muted"
              >
                See my work
              </a>
              <Link
                to="/blog"
                className="label border border-border px-7 py-4 font-semibold text-foreground transition hover:border-primary hover:text-primary"
              >
                Read the blog
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -bottom-3 -right-3 h-full w-full border border-primary" />
            <img
              src={hero}
              alt="Laptop on a desk deep inside a jungle"
              width={1280}
              height={960}
              className="relative aspect-[4/3] w-full border border-border object-cover"
            />
          </div>
        </section>

        <section id="work" className="py-16">
          <div className="flex items-end justify-between gap-6 border-b border-border pb-4">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">
              Selected projects
            </h2>
            <span className="label text-muted-foreground">
              {String(projects.length).padStart(2, "0")} shipped
            </span>
          </div>
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <article
                key={p.title}
                className="group relative bg-card p-6 transition hover:bg-secondary"
              >
                <div className="flex items-center justify-between">
                  <span className="label text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="label text-muted-foreground">{p.tag}</span>
                </div>
                <h3 className="mt-6 font-display text-xl text-card-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="label border border-border px-2 py-1 text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
