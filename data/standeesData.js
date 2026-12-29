export const standeesData = {
  category: {
    id: "standees-display",
    title: "Standees & Display",
    subtitle: "Display & Branding Solutions for Indoor & Outdoor Promotions",
    bannerImage: "/images/standees/hero-banner.jpg",
  },

  products: [
    {
      code: "SD001",
      name: "Roll-up Standee",
      badge: "Indoor & Outdoor",
      shortDescription:
        "Portable, retractable banner stand for indoor & outdoor use.",
      image: "/images/standees/rollup-standee.jpg",
      gallery: [
        "/images/standees/rollup-standee.jpg",
        "/images/standees/hero-banner.jpg",
      ],
      minQty: "1 Piece",
      productType: "Roll-up Standee (Retractable Aluminum Base)",
    },
    {
      code: "SD002",
      name: "Hizal Stand with Sunboard",
      badge: "Wooden Display Stand",
      shortDescription:
        "Wooden display stand (hizal) for posters, menus & promotions.",
      image: "/images/standees/hizal-stand.jpg",
      gallery: [
        "/images/standees/hizal-stand.jpg",
        "/images/standees/hero-banner.jpg",
      ],
      minQty: "1 Piece",
      productType: "Hizal Stand with Sunboard (3mm / 5mm)",
    },
    {
      code: "SD003",
      name: "Iron Standee Flex Board (Outdoor)",
      badge: "Heavy-Duty Outdoor",
      shortDescription:
        "Heavy-duty outdoor display with flex print and iron stand.",
      image: "/images/standees/iron-standee.jpg",
      gallery: [
        "/images/standees/iron-standee.jpg",
        "/images/standees/hero-banner.jpg",
      ],
      minQty: "1 Piece",
      productType: "Iron Standee Flex Board (Outdoor Frame)",
    },
  ],

  // Specific configuration for SD001 - Roll-up Standee
  rollupConfig: {
    sizes: [
      { id: "5x3", name: "5 × 3 ft", label: "5 × 3 ft" },
      { id: "6x2.5", name: "6 × 2.5 ft", label: "6 × 2.5 ft" },
      { id: "6x3", name: "6 × 3 ft", label: "6 × 3 ft" },
    ],
    flexMaterials: [
      { id: "normal-flex", label: "Normal Flex", sublabel: "" },
      { id: "star-flex", label: "Star Flex", sublabel: "" },
    ],
    quantities: [1, 2, 5, 10, "Custom"],
  },

  // Specific configuration for SD002 - Hizal Stand with Sunboard
  hizalConfig: {
    sizes: [
      { id: "4x3", name: "4 × 3 ft", label: "4 × 3 ft" },
      {
        id: "custom",
        name: "Custom Size",
        label: "Custom Size (Enter Size)",
        isCustom: true,
      },
    ],
    standTypes: [
      {
        id: "only-stand",
        label: "Only Stand",
        sublabel: "(Without Print)",
      },
      {
        id: "with-print-stand",
        label: "With Print Stand",
        sublabel: "(Print on Sunboard)",
      },
    ],
    baseSheets: [
      { id: "3mm-sunboard", label: "3 mm Sunboard", sublabel: "" },
      { id: "5mm-sunboard", label: "5 mm Sunboard", sublabel: "" },
    ],
    quantities: [1, 2, 5, 10, "Custom"],
  },

  // Specific configuration for SD003 - Iron Standee Flex Board (Outdoor)
  ironStandeeConfig: {
    sizes: [
      { id: "4x2", name: "4 × 2 ft", label: "4 × 2 ft" },
      { id: "4x3", name: "4 × 3 ft", label: "4 × 3 ft" },
      { id: "5x2.5", name: "5 × 2.5 ft", label: "5 × 2.5 ft" },
      { id: "5x3", name: "5 × 3 ft", label: "5 × 3 ft" },
    ],
    flexMaterials: [
      { id: "normal-flex", label: "Normal Flex", sublabel: "" },
      { id: "star-flex", label: "Star Flex", sublabel: "" },
    ],
    printingOptions: [
      { id: "front-print-only", label: "Front Print Only", sublabel: "" },
      {
        id: "double-side-print",
        label: "Double Side Print",
        sublabel: "(Flex Both Sides)",
      },
    ],
    quantities: [1, 2, 5, 10, "Custom"],
  },
};
