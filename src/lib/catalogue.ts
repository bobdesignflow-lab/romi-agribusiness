import { IMG } from "./images";

export type Availability = "available" | "seasonal";

export type Product = {
  id: string;
  name: string;
  description: string;
  origin: string;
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
  available: "Available now",
  seasonal: "Seasonal — enquire",
};

export const CATEGORIES: Category[] = [
  {
    id: "crops",
    name: "Crops & Fresh Produce",
    intro: "Grown on our farm in Nyandarua County.",
    products: [
      {
        id: "vegetables",
        name: "Fresh Vegetables",
        description: "Farm-fresh vegetables harvested to order for homes, kitchens and resellers.",
        origin: "Nyandarua County",
        image: IMG.vegetables,
        availability: "available",
      },
      {
        id: "irish-potatoes",
        name: "Irish Potatoes",
        description: "Highland-grown Irish potatoes for retail and bulk orders.",
        origin: "Nyandarua County",
        image: IMG.potatoes,
        availability: "available",
      },
      {
        id: "maize",
        name: "Maize",
        description: "Maize from our Nyandarua fields, for individual and wholesale supply.",
        origin: "Nyandarua County",
        image: IMG.maize,
        availability: "available",
      },
      {
        id: "dried-beans",
        name: "Dried Beans",
        description: "Sorted dried beans for households and institutions.",
        origin: "Nyandarua County",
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
        description: "Eggs from our layers, supplied by the tray for individual and wholesale orders.",
        origin: "Limuru, Kiambu County",
        image: IMG.eggs,
        availability: "available",
      },
      {
        id: "chicken",
        name: "Chicken — Broilers & Layers",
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
        description: "Sheep reared on highland pasture in Limuru.",
        origin: "Limuru, Kiambu County",
        image: IMG.sheep,
        availability: "available",
      },
      {
        id: "goats",
        name: "Goats",
        description: "Goats reared on our Limuru farm.",
        origin: "Limuru, Kiambu County",
        image: IMG.goats,
        availability: "available",
      },
      {
        id: "pigs",
        name: "Pigs",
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
