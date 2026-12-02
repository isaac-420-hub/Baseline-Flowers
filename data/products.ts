/**
 * Centralized product data for Baseline Flowers.
 * `price` is null until the client confirms real prices.
 * `verified` marks names taken from the current website;
 * generic entries are samples and must not be presented as confirmed stock.
 */

export type Occasion =
  | "birthday" | "get-well" | "love" | "sympathy" | "weddings" | "everyday";

export type Colour =
  | "white" | "red" | "pink" | "yellow" | "purple" | "mixed" | "green";

export type ProductSize = {
  label: "Standard" | "Deluxe" | "Premium";
  priceLabel: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  occasion: Occasion;
  color: Colour;
  image: string;
  description: string;
  priceLabel: string;
  price: number | null;      // null = not confirmed yet
  featured: boolean;
  verified: boolean;         // false = generic sample
  sizes: ProductSize[];
};

const PRICE_PLACEHOLDER = "[Price – confirm with client]";

const SIZES: ProductSize[] = [
  { label: "Standard", priceLabel: PRICE_PLACEHOLDER },
  { label: "Deluxe", priceLabel: PRICE_PLACEHOLDER },
  { label: "Premium", priceLabel: PRICE_PLACEHOLDER },
];

export const PRODUCTS: Product[] = [
  { id: "oceanic-opulence", name: "Oceanic Opulence", category: "Designer's Choice", occasion: "love", color: "mixed", image: "/images/image 1.webp", description: "Cool-toned blooms inspired by the desert sky after rain.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: true, verified: true, sizes: SIZES },
  { id: "botanical-burst", name: "Botanical Burst", category: "Seasonal", occasion: "birthday", color: "green", image: "/images/image 2.webp", description: "A vibrant mix of seasonal flowers and foliage.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: true, verified: true, sizes: SIZES },
  { id: "sweetest-joy", name: "Sweetest Joy", category: "Love & Romance", occasion: "love", color: "pink", image: "/images/image 3.webp", description: "Delicate pink blooms arranged with care.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: true, verified: true, sizes: SIZES },
  { id: "the-perfect-dozen", name: "The Perfect Dozen", category: "Classic Roses", occasion: "love", color: "red", image: "/images/image 4.webp", description: "Twelve hand-selected roses, a timeless gesture.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: true, verified: true, sizes: SIZES },
  { id: "harvest-glow", name: "Harvest Glow", category: "Seasonal", occasion: "everyday", color: "yellow", image: "/images/image 5.webp", description: "Warm amber tones inspired by the Phoenix sunset.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: true, sizes: SIZES },
  { id: "cornucopia-garden", name: "Cornucopia Garden", category: "Seasonal", occasion: "everyday", color: "mixed", image: "/images/image 6.webp", description: "A generous, garden-style arrangement.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: true, sizes: SIZES },
  { id: "simply-sensational", name: "Simply Sensational", category: "Designer's Choice", occasion: "birthday", color: "mixed", image: "/images/image 7.webp", description: "Bold, cheerful and full of personality.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: true, sizes: SIZES },
  { id: "victorian-garden", name: "Victorian Garden", category: "Designer's Choice", occasion: "love", color: "pink", image: "/images/image 8.webp", description: "Romantic, old-world elegance in soft pastels.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: true, sizes: SIZES },
  { id: "seasonal-bouquet", name: "Seasonal Bouquet", category: "Seasonal", occasion: "everyday", color: "mixed", image: "/images/image 9.webp", description: "A hand-tied bouquet of the season's best blooms.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: false, sizes: SIZES },
  { id: "classic-rose-bouquet", name: "Classic Rose Bouquet", category: "Classic Roses", occasion: "love", color: "red", image: "/images/image 10.webp", description: "Long-stem roses in a classic hand-tied bouquet.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: false, sizes: SIZES },
  { id: "garden-gathering", name: "Garden Gathering", category: "Seasonal", occasion: "everyday", color: "green", image: "/images/image 11.webp", description: "Lush foliage and garden blooms gathered together.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: false, sizes: SIZES },
  { id: "spring-meadow", name: "Spring Meadow", category: "Get Well", occasion: "get-well", color: "yellow", image: "/images/image 12.webp", description: "Bright, uplifting blooms to bring a smile.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: false, sizes: SIZES },
  { id: "soft-pastel-arrangement", name: "Soft Pastel Arrangement", category: "Get Well", occasion: "get-well", color: "pink", image: "/images/image 13.webp", description: "Gentle pastel tones for a comforting gesture.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: false, sizes: SIZES },
  { id: "bright-celebration-bouquet", name: "Bright Celebration Bouquet", category: "Birthday", occasion: "birthday", color: "mixed", image: "/images/image 14.webp", description: "A festive mix of the season's brightest blooms.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: false, sizes: SIZES },
  { id: "elegant-white-blooms", name: "Elegant White Blooms", category: "Sympathy", occasion: "sympathy", color: "white", image: "/images/image 15.webp", description: "A respectful all-white arrangement.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: false, sizes: SIZES },
  { id: "designers-seasonal-mix", name: "Designer's Seasonal Mix", category: "Weddings & Events", occasion: "weddings", color: "mixed", image: "/images/image 16.webp", description: "A designer-led mix suited to events and celebrations.", priceLabel: PRICE_PLACEHOLDER, price: null, featured: false, verified: false, sizes: SIZES },
];

/* ---------- Helpers ---------- */
export const getFeaturedProducts = () => PRODUCTS.filter((p) => p.featured);
export const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);
export const getRelatedProducts = (id: string, limit = 3) => {
  const cur = getProductById(id);
  if (!cur) return [];
  return PRODUCTS.filter((p) => p.occasion === cur.occasion && p.id !== id).slice(0, limit);
};

/** True only when at least one product has a confirmed numeric price. */
export const hasConfirmedPrices = () => PRODUCTS.some((p) => typeof p.price === "number");

export const OCCASION_OPTIONS: { value: Occasion; label: string }[] = [
  { value: "birthday", label: "Birthday" },
  { value: "get-well", label: "Get Well" },
  { value: "love", label: "Love & Romance" },
  { value: "sympathy", label: "Sympathy" },
  { value: "weddings", label: "Weddings & Events" },
  { value: "everyday", label: "Everyday" },
];

export const COLOUR_OPTIONS: { value: Colour; label: string; swatch: string }[] = [
  { value: "white", label: "White", swatch: "#F5F2EC" },
  { value: "red", label: "Red", swatch: "#B23A32" },
  { value: "pink", label: "Pink", swatch: "#E3A6B4" },
  { value: "yellow", label: "Yellow", swatch: "#E4B84A" },
  { value: "purple", label: "Purple", swatch: "#7C5B86" },
  { value: "mixed", label: "Mixed", swatch: "linear-gradient(135deg,#E3A6B4,#E4B84A,#7C5B86)" },
  { value: "green", label: "Green", swatch: "#4E6B57" },
];