export const BRAND = {
  name: "ROMI Agribusiness",
  tagline: "Rooted in Agriculture. Growing for Tomorrow.",
} as const;

export const PHONES = [
  { display: "0729 476 345", intl: "254729476345" },
  { display: "0713 911 222", intl: "254713911222" },
] as const;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/farms", label: "Our Farms" },
  { to: "/products", label: "Products & Produce" },
  { to: "/consultancy", label: "Farm Consultancy" },
  { to: "/institutional-supply", label: "Institutional Supply" },
  { to: "/contact", label: "Contact Us" },
] as const;

export const LOCATIONS = [
  {
    name: "Nyandarua County",
    role: "Crop farming",
    detail: "Irish potatoes, maize, beans, vegetables and seasonal crops.",
  },
  {
    name: "Limuru, Kiambu County",
    role: "Livestock farming",
    detail: "Poultry and eggs, sheep, goats and pigs.",
  },
] as const;

export function telHref(intl: string) {
  return `tel:+${intl}`;
}

export function whatsappUrl(intl: string, text?: string) {
  const base = `https://wa.me/${intl}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function pageHead(title: string, description: string) {
  const full = `${title} | ${BRAND.name}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
