export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" className="fill-primary" />
        <path d="M32 50V30" className="stroke-gold" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M32 34c-10 0-16-6-16-17 10 0 16 6 16 17Z" className="fill-cream" />
        <path d="M32 30c0-9 5-15 15-16 0 10-5 16-15 16Z" className="fill-gold" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-2xl tracking-[0.14em]">ROMI</span>
        <span className="mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.34em] opacity-75">
          Agribusiness
        </span>
      </span>
    </span>
  );
}
