import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/Logo";

const linkClass =
  "rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Personalized cover letters and resume summaries, tailored to each job and delivered to
            your inbox.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
          <Link to="/" className={linkClass}>
            Home
          </Link>
          <Link to="/" hash="features" className={linkClass}>
            Features
          </Link>
          <Link to="/" hash="how-it-works" className={linkClass}>
            How It Works
          </Link>
          <Link to="/generate" className={linkClass}>
            Generate Application
          </Link>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted-foreground sm:px-8">
          © {new Date().getFullYear()} AI Job Assistant. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
