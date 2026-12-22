export type TestimonialCategory =
  "Farm Consultancy" | "Fresh Farm Produce" | "Poultry & Livestock" | "Institutional Supply";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  category: TestimonialCategory;
  location: string;
};

/**
 * Illustrative sample testimonials for layout and messaging preview only.
 * These are sample placeholders, not verified customer reviews.
 */
export const SAMPLE_TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "consultancy-nyandarua",
    quote:
      "When I started expanding my potato acreage, ROMI walked the shamba with me, helped sort out seed spacing and crop rotation, and checked in through the season. My last harvest was much more consistent.",
    name: "Sample Farmer — Kamau N.",
    category: "Farm Consultancy",
    location: "Ol Kalou, Nyandarua",
  },
  {
    id: "produce-household",
    quote:
      "Getting clean Irish potatoes, cabbages and dried beans straight from the farm saves me so much guesswork at the market. You can tell immediately when the produce is fresh.",
    name: "Sample Client — Wanjiru M.",
    category: "Fresh Farm Produce",
    location: "Westlands, Nairobi",
  },
  {
    id: "poultry-eggs",
    quote:
      "We buy our trays of eggs and broilers from the Limuru farm every other week. The eggs arrive clean, well-packed and the yolk quality is always solid.",
    name: "Sample Client — Otieno O.",
    category: "Poultry & Livestock",
    location: "Ruaka, Kiambu",
  },
  {
    id: "institutional-school",
    quote:
      "Our school kitchen needs reliable deliveries before the week starts. ROMI sticks to the agreed schedule for potatoes, vegetables and eggs without last-minute stories.",
    name: "Sample Buyer — Njeri K.",
    category: "Institutional Supply",
    location: "Thika, Kiambu",
  },
  {
    id: "consultancy-livestock",
    quote:
      "Before putting up our poultry and pig units, we needed practical advice on housing layout, feeding ratios and record keeping. Their team explained things plainly from real farm experience.",
    name: "Sample Farmer — Mwangi G.",
    category: "Farm Consultancy",
    location: "Gatundu, Kiambu",
  },
  {
    id: "livestock-goats-sheep",
    quote:
      "Sourcing healthy goats and sheep for our family event was straightforward. We visited the Limuru farm, saw how the animals are kept, and picked exactly what we needed.",
    name: "Sample Client — Kiprop T.",
    category: "Poultry & Livestock",
    location: "Limuru, Kiambu",
  },
  {
    id: "institutional-hotel",
    quote:
      "For a busy hotel kitchen, consistency matters more than anything. Whether it is maize, beans or fresh greens, the grading and weights match our order every time.",
    name: "Sample Buyer — Amina H.",
    category: "Institutional Supply",
    location: "Naivasha, Nakuru",
  },
] as const;
