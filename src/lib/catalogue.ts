import { IMG } from "./images";
import { PHONES, whatsappUrl } from "./site";

export type Availability = "available" | "limited" | "enquire";

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  origin: string;
  unit?: string;
  image: string;
  availability: Availability;
};

export type Category = {
  id: string;
  name: string;
  intro: string;
  products: Product[];
};

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  available: "Available",
  limited: "Limited Availability",
  enquire: "Enquire for Availability",
};

export const PRIMARY_PRODUCT_WHATSAPP = PHONES[0];

export function productEnquiryMessage(productName: string): string {
  return `Hello ROMI Agribusiness, I am interested in ${productName}. Kindly share your current availability, pricing and supply options.`;
}

export function productWhatsappUrl(productName: string): string {
  return whatsappUrl(PRIMARY_PRODUCT_WHATSAPP.intl, productEnquiryMessage(productName));
}

export const GENERAL_PRODUCT_ENQUIRY_MESSAGE =
  "Hello ROMI Agribusiness, I would like to enquire about bulk orders or multiple products. Kindly share your current availability, pricing and supply options.";

export function generalProductWhatsappUrl(): string {
  return whatsappUrl(PRIMARY_PRODUCT_WHATSAPP.intl, GENERAL_PRODUCT_ENQUIRY_MESSAGE);
}

export const CATEGORIES: Category[] = [
  {
    id: "crops",
    name: "Crops & Fresh Produce",
    intro: "Grown on our farm in Nyandarua County.",
    products: [
      {
        id: "vegetables",
        name: "Fresh Vegetables",
        category: "Crops & Fresh Produce",
        description: "Farm-fresh vegetables harvested to order for homes, kitchens and resellers.",
        origin: "Nyandarua County",
        unit: "Crate",
        image: IMG.vegetables,
        availability: "available",
      },
      {
        id: "irish-potatoes",
        name: "Irish Potatoes",
        category: "Crops & Fresh Produce",
        description: "Highland-grown Irish potatoes for retail and bulk orders.",
        origin: "Nyandarua County",
        unit: "Bag",
        image: IMG.potatoes,
        availability: "available",
      },
      {
        id: "maize",
        name: "Maize",
        category: "Crops & Fresh Produce",
        description: "Maize from our Nyandarua fields, for individual and wholesale supply.",
        origin: "Nyandarua County",
        unit: "Bag",
        image: IMG.maize,
        availability: "available",
      },
      {
        id: "dried-beans",
        name: "Dried Beans",
        category: "Crops & Fresh Produce",
        description: "Sorted dried beans for households and institutions.",
        origin: "Nyandarua County",
        unit: "Bag",
        image: IMG.beans,
        availability: "available",
      },
    ],
  },
  {
    id: "poultry",
    name: "Poultry & Eggs",
    intro: "Raised on our livestock farm in Limuru, Kiambu County.",
    products: [
      {
        id: "eggs",
        name: "Fresh Eggs",
        category: "Poultry & Eggs",
        description:
          "Eggs from our layers, supplied by the tray for individual and wholesale orders.",
        origin: "Limuru, Kiambu County",
        unit: "Tray",
        image: IMG.eggs,
        availability: "available",
      },
      {
        id: "chicken",
        name: "Chicken — Broilers & Layers",
        category: "Poultry & Eggs",
        description: "Broilers, layers and chickens raised on our Limuru farm.",
        origin: "Limuru, Kiambu County",
        image: IMG.poultry,
        availability: "available",
      },
    ],
  },
  {
    id: "livestock",
    name: "Livestock",
    intro: "Sheep, goats and pigs from our Limuru farm.",
    products: [
      {
        id: "sheep",
        name: "Sheep",
        category: "Livestock",
        description: "Sheep reared on highland pasture in Limuru.",
        origin: "Limuru, Kiambu County",
        image: IMG.sheep,
        availability: "available",
      },
      {
        id: "goats",
        name: "Goats",
        category: "Livestock",
        description: "Goats reared on our Limuru farm.",
        origin: "Limuru, Kiambu County",
        image: IMG.goats,
        availability: "available",
      },
      {
        id: "pigs",
        name: "Pigs",
        category: "Livestock",
        description: "Pigs reared on our Limuru farm.",
        origin: "Limuru, Kiambu County",
        image: IMG.pigs,
        availability: "available",
      },
    ],
  },
];

export const ALL_PRODUCTS: Product[] = CATEGORIES.flatMap((c) => c.products);

export function productById(id: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}
