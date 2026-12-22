import { Link } from "@tanstack/react-router";

import { BRAND, LOCATIONS, NAV, PHONES, telHref } from "@/lib/site";

import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-primary-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-10 lg:py-20">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-primary-foreground/90">
            {BRAND.tagline}
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold font-sans">Explore</h3>
          <ul className="mt-5 grid gap-3 text-sm text-primary-foreground/75">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold font-sans">Our farms</h3>
          <ul className="mt-5 grid gap-4 text-sm text-primary-foreground/75">
            {LOCATIONS.map((l) => (
              <li key={l.name}>
                <span className="block text-primary-foreground">{l.name}</span>
                {l.role}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold font-sans">Call us</h3>
          <ul className="mt-5 grid gap-3">
            {PHONES.map((p) => (
              <li key={p.intl}>
                <a href={telHref(p.intl)} className="font-display text-xl transition-colors hover:text-gold">
                  {p.display}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto w-full max-w-7xl px-6 py-6 text-xs tracking-wide text-primary-foreground/55 lg:px-10">
          © {BRAND.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
