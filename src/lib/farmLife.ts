import { IMG } from "./images";

export type FarmStory = {
  id: string;
  tag: string;
  title: string;
  story: string;
  detail: string;
  image: string;
  alt: string;
};

export type FarmVideoItem = {
  id: string;
  title: string;
  location: string;
  category: string;
  durationLabel: string;
  description: string;
  poster: string;
  posterAlt: string;
  /**
   * Add a local `/videos/<filename>.mp4` file in `public/videos/` or a hosted MP4/WebM URL
   * once genuine ROMI farm footage is recorded. Leave undefined until real footage is ready.
   */
  videoSrc?: string;
};

export type FarmPhotoItem = {
  id: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  alt: string;
  featured?: boolean;
};

export const FARM_PREVIEW_PHOTOS: readonly FarmPhotoItem[] = [
  {
    id: "preview-nyandarua-sunrise",
    title: "Highland crop rows",
    location: "Nyandarua County",
    caption: "Morning light over flowering potato fields in the highlands.",
    image: IMG.hero,
    alt: "Rows of flowering potato plants on highland farmland at sunrise",
  },
  {
    id: "preview-potato-harvest",
    title: "Freshly lifted potatoes",
    location: "Nyandarua County",
    caption: "Sorted Irish potatoes packed straight from the field.",
    image: IMG.potatoes,
    alt: "Freshly harvested Irish potatoes in a basket",
  },
  {
    id: "preview-limuru-poultry",
    title: "Poultry houses",
    location: "Limuru, Kiambu County",
    caption: "Daily care in well-lit, ventilated layer and broiler units.",
    image: IMG.poultry,
    alt: "Brown layer hens in a clean poultry house",
  },
  {
    id: "preview-limuru-pasture",
    title: "Limuru paddocks",
    location: "Limuru, Kiambu County",
    caption: "Livestock sheds and green paddocks in the misty highlands.",
    image: IMG.limuru,
    alt: "Livestock sheds and paddocks in the Limuru highlands",
  },
] as const;

export const NYANDARUA_STORIES: readonly FarmStory[] = [
  {
    id: "nyandarua-potatoes",
    tag: "Root crops",
    title: "Cool highland ridges built for Irish potatoes.",
    story:
      "At high altitude in Nyandarua, cool nights and deep volcanic soil give potato tubers time to size evenly. Planting starts with clean seed selection, careful ridging and timely earthing-up before the rains settle.",
    detail: "Harvested in graded batches for households, traders and school kitchens.",
    image: IMG.potatoes,
    alt: "Freshly harvested Irish potatoes in a basket",
  },
  {
    id: "nyandarua-maize-beans",
    tag: "Field rotation",
    title: "Maize and beans in steady seasonal rotation.",
    story:
      "Maize fields and bean plots share the farming calendar so the soil is never overworked on a single crop. Beans return nitrogen to the ground between heavier cereal seasons, keeping yields dependable year after year.",
    detail: "Sun-dried and cleaned on the farm before bagging.",
    image: IMG.maize,
    alt: "Maize plants with ripening cobs in highland sunlight",
  },
  {
    id: "nyandarua-vegetables",
    tag: "Harvest to order",
    title: "Vegetables cut fresh on market and delivery mornings.",
    story:
      "Cabbages, kale, carrots and seasonal greens are watered, weeded and checked by hand. Instead of sitting in long storage, produce is cut early in the morning to match confirmed household and institutional orders.",
    detail: "Packed in ventilated crates straight from the field edge.",
    image: IMG.vegetables,
    alt: "Crate of fresh cabbages, kale and carrots",
  },
  {
    id: "nyandarua-beans",
    tag: "Post-harvest care",
    title: "Sorting and grading before anything leaves the store.",
    story:
      "Harvesting is only half the job. Dried beans and field crops are sorted carefully to remove damaged grain and stones so every bag looks the same at the bottom as it does on top.",
    detail: "Consistent weights and clean grading for bulk and retail buyers.",
    image: IMG.beans,
    alt: "Dried speckled beans in a woven tray",
  },
] as const;

export const LIMURU_STORIES: readonly FarmStory[] = [
  {
    id: "limuru-poultry",
    tag: "Poultry & eggs",
    title: "Clean poultry houses, steady feeds and daily egg trays.",
    story:
      "In Limuru, our poultry unit raises both layers and broilers under close daily routine. Clean drinkers, dry litter, balanced rations and calm handling keep egg production steady and birds healthy.",
    detail: "Eggs collected, wiped and trayed each day for local and wholesale orders.",
    image: IMG.poultry,
    alt: "Brown layer hens in a clean poultry house",
  },
  {
    id: "limuru-sheep",
    tag: "Sheep",
    title: "Sheep grazing green highland paddocks.",
    story:
      "Limuru's cool climate and lush grass suit pasture-fed sheep. Flocks rotate across paddocks with shelter at night, regular deworming and close observation during lambing.",
    detail: "Healthy highland stock raised with calm, patient stewardship.",
    image: IMG.sheep,
    alt: "Sheep grazing on green highland pasture",
  },
  {
    id: "limuru-goats",
    tag: "Goats",
    title: "Raised timber pens keeping goats dry and thriving.",
    story:
      "Highland mist requires dry footing. Our goats are housed in raised, well-ventilated timber pens with clean feed racks, mineral supplementation and fresh browse.",
    detail: "Managed for herd health, strong growth and reliable supply.",
    image: IMG.goats,
    alt: "Goats in a raised timber pen",
  },
  {
    id: "limuru-pigs",
    tag: "Pigs",
    title: "Structured feeding and warm straw bedding for pigs.",
    story:
      "Each pig pen is cleaned daily and bedded with fresh straw to protect animals from highland chill. Feeding schedules are measured carefully by growth stage.",
    detail: "Clean housing and disciplined herd records from farrowing to finishing.",
    image: IMG.pigs,
    alt: "Pigs in a clean pen with straw bedding",
  },
] as const;

export const FARM_VIDEOS: readonly FarmVideoItem[] = [
  {
    id: "video-nyandarua-fields",
    title: "Morning Walk Across the Nyandarua Crop Fields",
    location: "Nyandarua County",
    category: "Crop Farming",
    durationLabel: "Footage slot",
    description:
      "Field walkthrough covering potato ridges, seasonal vegetable plots and morning harvest preparation.",
    poster: IMG.hero,
    posterAlt: "Rows of flowering potato plants on highland farmland at sunrise",
  },
  {
    id: "video-limuru-poultry",
    title: "Inside the Limuru Poultry & Egg Collection Routine",
    location: "Limuru, Kiambu County",
    category: "Poultry",
    durationLabel: "Footage slot",
    description:
      "A closer look at layer house ventilation, morning feeding and packing fresh egg trays.",
    poster: IMG.eggs,
    posterAlt: "Trays of fresh brown eggs stacked on a table",
  },
  {
    id: "video-limuru-livestock",
    title: "Limuru Paddocks: Sheep, Goats & Pig Housing",
    location: "Limuru, Kiambu County",
    category: "Livestock",
    durationLabel: "Footage slot",
    description:
      "Pasture rotation for sheep, raised timber goat housing and clean pig pens in Limuru.",
    poster: IMG.limuru,
    posterAlt: "Livestock sheds and paddocks in the Limuru highlands",
  },
  {
    id: "video-consultancy-field",
    title: "On-Farm Consultancy & Planning in Action",
    location: "Kenya Highlands",
    category: "Consultancy",
    durationLabel: "Footage slot",
    description:
      "Practical field guidance with farmers on crop spacing, soil care and livestock setup.",
    poster: IMG.consultancy,
    posterAlt: "Two farmers discussing crops in a vegetable field",
  },
] as const;

export const FARM_GALLERY: readonly FarmPhotoItem[] = [
  {
    id: "gallery-hero",
    title: "Sunrise over the potato ridges",
    location: "Nyandarua County",
    caption: "Early morning inspection before field work begins.",
    image: IMG.hero,
    alt: "Rows of flowering potato plants on highland farmland at sunrise",
    featured: true,
  },
  {
    id: "gallery-consultancy",
    title: "Field consultancy walk",
    location: "Nyandarua County",
    caption: "Reviewing crop health and spacing alongside fellow farmers.",
    image: IMG.consultancy,
    alt: "Two farmers discussing crops in a vegetable field",
  },
  {
    id: "gallery-eggs",
    title: "Morning egg grading",
    location: "Limuru, Kiambu County",
    caption: "Fresh brown eggs trayed and checked for dispatch.",
    image: IMG.eggs,
    alt: "Trays of fresh brown eggs stacked on a table",
  },
  {
    id: "gallery-supply",
    title: "Produce ready for dispatch",
    location: "Nyandarua & Limuru",
    caption: "Sorted farm harvests prepared for household and wholesale delivery.",
    image: IMG.supply,
    alt: "Freshly packed farm produce ready for delivery",
  },
  {
    id: "gallery-institutional",
    title: "Bulk kitchen orders",
    location: "Institutional Supply",
    caption: "Crates of vegetables and trays of eggs staged for schools and hotels.",
    image: IMG.institutional,
    alt: "Crates of vegetables and trays of eggs in an institutional kitchen store",
  },
  {
    id: "gallery-limuru",
    title: "Highland livestock compound",
    location: "Limuru, Kiambu County",
    caption: "Sheds and green grazing paddocks across the Limuru farm.",
    image: IMG.limuru,
    alt: "Livestock sheds and paddocks in the Limuru highlands",
    featured: true,
  },
] as const;
