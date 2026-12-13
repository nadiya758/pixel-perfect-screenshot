import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const links = (
    <>
      <Link to="/" className={linkClass} onClick={close}>
        Home
      </Link>
      <Link to="/" hash="how-it-works" className={linkClass} onClick={close}>
        How It Works
      </Link>
      <Link to="/" hash="features" className={linkClass} onClick={close}>
        Features
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to="/"
          aria-label="AI Job Assistant home"
          className="rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          onClick={close}
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden h-10 rounded-lg px-5 sm:inline-flex">
            <Link to="/generate">Get Started</Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="flex flex-col gap-1 border-t border-border/70 px-5 py-4 md:hidden"
        >
          {links}
          <Button asChild className="mt-2 h-11 rounded-lg">
            <Link to="/generate" onClick={close}>
              Get Started
            </Link>
          </Button>
        </nav>
      ) : null}
    </header>
  );
}
