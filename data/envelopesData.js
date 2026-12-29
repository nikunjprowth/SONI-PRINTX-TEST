export const envelopesData = {
  category: {
    id: "envelopes",
    title: "Envelopes",
    subtitle: "Custom Printed Envelopes for Business & Personal Use",
    bannerImage: "/images/envelopes/hero-banner.jpg",
  },

  product: {
    code: "EN001",
    name: "Envelope",
    badge: "Envelope Printing",
    shortDescription:
      "High-Quality Custom Printed Envelopes for Business, Corporate & Personal Correspondence.",
    image: "/images/envelopes/product-showcase.jpg",
    gallery: [
      "/images/envelopes/product-showcase.jpg",
      "/images/envelopes/gallery-corporate.jpg",
      "/images/envelopes/gallery-window.jpg",
      "/images/envelopes/gallery-set.jpg",
    ],
    minQty: "1,000 Pieces",
  },

  sizes: [
    {
      id: "9x4",
      name: "9 × 4",
      dimensions: "229 × 102 mm",
      minQty: 1000,
      description: "Standard #10 commercial business envelope",
    },
    {
      id: "10-75x4-75",
      name: "10.75 × 4.75",
      dimensions: "273 × 121 mm",
      minQty: 1000,
      description: "Large commercial envelope with window cutout option",
    },
    {
      id: "9-70x4-20",
      name: "9.70 × 4.20",
      dimensions: "246 × 107 mm",
      minQty: 1000,
      description: "Executive stationery envelope for premium correspondence",
    },
    {
      id: "5x7",
      name: "5 × 7",
      dimensions: "127 × 178 mm",
      minQty: 1000,
      description: "Greeting card, invitation, and announcement envelope",
    },
    {
      id: "6x8",
      name: "6 × 8",
      dimensions: "152 × 203 mm",
      minQty: 1000,
      description: "Booklet, pamphlet, and brochure mailer envelope",
    },
    {
      id: "8-60x10-60",
      name: "8.60 × 10.60",
      dimensions: "218 × 269 mm",
      minQty: 1000,
      description: "Catalog and document presentation envelope",
    },
    {
      id: "9-40x12-40",
      name: "9.40 × 12.40",
      dimensions: "239 × 315 mm",
      minQty: 1000,
      description: "Full A4 / Legal document jacket envelope",
    },
    {
      id: "custom",
      name: "Custom Size",
      dimensions: "Enter Width × Height",
      isCustom: true,
      minQty: 1000,
      description: "Custom width & height tailored to your stationery specifications",
    },
  ],

  paperGSM: [
    {
      id: "70gsm",
      label: "70 GSM",
      badge: "Economical",
      description: "Lightweight economical paper for mass mailing and billing",
    },
    {
      id: "90gsm",
      label: "90 GSM",
      badge: "Standard",
      description: "Standard executive bond paper with balanced opacity & feel",
    },
    {
      id: "100gsm",
      label: "100 GSM",
      badge: "Premium",
      description: "Heavyweight premium paper stock for high-end corporate identity",
    },
  ],

  windowCutOptions: [
    {
      id: "without-window",
      label: "Without Window",
      description: "Solid seamless front face with edge-to-edge printing area",
    },
    {
      id: "with-window",
      label: "With Window (Window Cut)",
      description: "Precision die-cut transparent cellophane window for address visibility",
    },
  ],

  quantities: [1000, 2000, 3000, 4000, 5000, "Custom"],
};
