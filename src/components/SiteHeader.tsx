import { Link } from "@tanstack/react-router";
import { profile } from "@/lib/content";

export function SiteHeader() {
  const link =
    "label text-muted-foreground transition-colors hover:text-foreground";
  return (
    <header>
      <div className="h-1.5 w-full bg-primary" />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-border px-6 py-5">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center bg-primary font-mono text-sm font-semibold text-primary-foreground">
            MQ
          </span>
          <span className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
            {profile.name}
          </span>
        </Link>
        <nav className="flex items-center gap-7">
          <Link
            to="/"
            className={link}
            activeProps={{ className: "label text-primary" }}
            activeOptions={{ exact: true }}
          >
            Projects
          </Link>
          <Link
            to="/blog"
            className={link}
            activeProps={{ className: "label text-primary" }}
          >
            Blog
          </Link>
          <a href={`mailto:${profile.email}`} className={link}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8">
        <p className="label text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="label text-muted-foreground">
          Built in the open · <span className="text-primary">v1.0</span>
        </p>
      </div>
    </footer>
  );
}
