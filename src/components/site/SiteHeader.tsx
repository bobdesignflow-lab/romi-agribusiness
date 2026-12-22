import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV, PHONES, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border bg-background/95 text-foreground shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-transparent text-primary-foreground",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-[90rem] items-center justify-between gap-4 px-6 2xl:gap-6 2xl:px-8">
        <Link to="/" aria-label="ROMI Agribusiness home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-gold after:scale-x-100" }}
              className="relative whitespace-nowrap py-2 text-sm font-medium tracking-wide transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-gold hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden h-10 items-center gap-2.5 rounded-md bg-gold px-4 text-sm font-medium whitespace-nowrap text-gold-foreground sm:flex">
            <Phone className="size-4 shrink-0" />
            {PHONES.map((p, i) => (
              <span key={p.intl} className="flex items-center gap-2.5">
                {i > 0 ? <span aria-hidden="true" className="opacity-50">|</span> : null}
                <a
                  href={telHref(p.intl)}
                  aria-label={`Call ${p.display}`}
                  className="underline-offset-4 hover:underline"
                >
                  {p.display}
                </a>
              </span>
            ))}
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                className="hover:bg-gold/20 hover:text-current xl:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-6!" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm bg-forest-deep p-8 text-primary-foreground">
              <SheetTitle className="font-display text-2xl font-normal tracking-[0.14em] text-primary-foreground">
                ROMI
              </SheetTitle>
              <nav aria-label="Mobile" className="mt-8 grid gap-1">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: true }}
                    activeProps={{ className: "text-gold" }}
                    onClick={() => setOpen(false)}
                    className="border-b border-primary-foreground/10 py-4 font-display text-2xl transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 grid gap-2">
                {PHONES.map((p) => (
                  <a key={p.intl} href={telHref(p.intl)} className="flex items-center gap-3 text-base">
                    <Phone className="size-4 text-gold" />
                    {p.display}
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
