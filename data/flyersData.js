export const flyersData = {
  category: {
    id: "flyers-posters-pamphlets",
    title: "Flyers / Posters / Pamphlets",
    subtitle: "High-Quality, Eye-Catching Prints for Promotions, Events & Branding",
    bannerImage: "/images/flyers/hero-banner.jpg",
  },

  product: {
    code: "P001",
    name: "Flyer / Poster / Pamphlet",
    badge: "Promotional Print",
    shortDescription:
      "High-Impact Promotional Prints for Mass Marketing, Events, Product Launches & Store Openings.",
    image: "/images/flyers/product-showcase.jpg",
    gallery: [
      "/images/flyers/product-showcase.jpg",
      "/images/flyers/sample-food.jpg",
      "/images/flyers/sample-sale.jpg",
      "/images/flyers/sample-event.jpg",
    ],
    minQty: "1,000 Pieces",
  },

  paperMaterials: [
    {
      id: "70gsm",
      label: "70 GSM",
      badge: "Single Side Only",
      singleSideOnly: true,
      description: "Cost-effective paper for mass newspaper inserts & handouts",
    },
    {
      id: "90gsm",
      label: "90 GSM",
      badge: "Single / Double",
      singleSideOnly: false,
      description: "Standard promotional paper for handouts and street marketing",
    },
    {
      id: "115gsm",
      label: "115 GSM",
      badge: "Single / Double",
      singleSideOnly: false,
      description: "Gloss art paper with smooth sheen for retail promotions",
    },
    {
      id: "170gsm",
      label: "170 GSM",
      badge: "Single / Double",
      singleSideOnly: false,
      description: "Premium thick art paper for luxury events and posters",
    },
  ],

  printingSides: [
    { id: "single", label: "Single Side (SS)", code: "SS" },
    { id: "double", label: "Double Side (DS)", code: "DS" },
  ],

  sizes: [
    {
      id: "a5",
      name: "A5",
      dimensions: "148 × 210 mm",
      minQty: 2000,
      description: "Compact & handy leaflet size",
    },
    {
      id: "a4",
      name: "A4",
      dimensions: "210 × 297 mm",
      minQty: 1000,
      description: "Most popular standard flyer size",
    },
    {
      id: "a3",
      name: "A3",
      dimensions: "297 × 420 mm",
      minQty: 1000,
      description: "Double A4, great for wall posters & notices",
    },
    {
      id: "12x18",
      name: "12 × 18 in",
      dimensions: "305 × 457 mm",
      minQty: 1000,
      description: "Digital commercial press sheet size",
    },
    {
      id: "18x23",
      name: "18 × 23 in",
      dimensions: "457 × 584 mm",
      minQty: 1000,
      description: "Large format poster display",
    },
    {
      id: "custom",
      name: "Custom Size",
      dimensions: "Enter Width × Height",
      isCustom: true,
      minQty: 1000,
      description: "Custom width & height tailored to your campaign",
    },
  ],

  quantities: [1000, 2000, 4000, 8000, 16000, "Custom"],
};
