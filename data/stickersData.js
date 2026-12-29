export const stickersData = {
  category: {
    id: "stickers-labels",
    title: "Stickers & Labels",
    subtitle: "Custom Stickers for Branding, Packaging, Products & Promotions",
    bannerImage: "/images/stickers/hero-banner.jpg",
  },

  products: [
    {
      code: "ST001",
      name: "Non Laminated Paper Sticker",
      badge: "Paper Sticker",
      shortDescription:
        "Economical matte paper stickers for packaging, shipping, carton labeling & general indoor branding.",
      image: "/images/stickers/non-laminated-sticker.jpg",
      gallery: [
        "/images/stickers/non-laminated-sticker.jpg",
        "/images/stickers/hero-banner.jpg",
      ],
      minQty: "1,000 Stickers",
      materialName: "Non Laminated Paper Sticker",
    },
    {
      code: "ST002",
      name: "Laminated Paper Sticker",
      badge: "Gloss / Matte",
      shortDescription:
        "Glossy or matte laminated paper stickers with extra scratch, moisture & scuff resistance for retail products.",
      image: "/images/stickers/laminated-sticker.jpg",
      gallery: [
        "/images/stickers/laminated-sticker.jpg",
        "/images/stickers/hero-banner.jpg",
      ],
      minQty: "1,000 Stickers",
      materialName: "Laminated Paper Sticker",
    },
    {
      code: "ST003",
      name: "PVC Sticker",
      badge: "Waterproof Vinyl",
      shortDescription:
        "100% waterproof, tear-proof white vinyl stickers built for outdoor gear, bottles & heavy handling.",
      image: "/images/stickers/pvc-sticker.jpg",
      gallery: [
        "/images/stickers/pvc-sticker.jpg",
        "/images/stickers/hero-banner.jpg",
      ],
      minQty: "1,000 Stickers",
      materialName: "PVC Sticker",
    },
    {
      code: "ST004",
      name: "Metallic Sticker",
      badge: "Gold / Silver Foil",
      shortDescription:
        "Ultra-luxurious radiant gold and silver foil metallic stickers for premium luxury branding and gift packaging.",
      image: "/images/stickers/metallic-sticker.jpg",
      gallery: [
        "/images/stickers/metallic-sticker.jpg",
        "/images/stickers/hero-banner.jpg",
      ],
      minQty: "1,000 Stickers",
      materialName: "Metallic Sticker",
    },
  ],

  sizes: [
    {
      id: "a5",
      name: "A5",
      dimensions: "148 × 210 mm",
      minQty: 1000,
      description: "Compact promotional sticker sheet",
    },
    {
      id: "a4",
      name: "A4",
      dimensions: "210 × 297 mm",
      minQty: 1000,
      description: "Standard commercial sticker sheet",
    },
    {
      id: "a3",
      name: "A3",
      dimensions: "297 × 420 mm",
      minQty: 1000,
      description: "Large format press sheet for high volume labels",
    },
    {
      id: "custom",
      name: "Custom Size",
      dimensions: "Enter Width × Height",
      isCustom: true,
      minQty: 1000,
      description: "Custom width & height tailored to your label dimensions",
    },
  ],

  dieCutOptions: [
    {
      id: "without-die-cut",
      label: "Without Die-Cut (Rectangular / Square)",
      description: "Standard straight cut edges in rectangular or square sheet",
    },
    {
      id: "with-die-cut",
      label: "With Die-Cut (Custom Shape Cutting)",
      description: "Precision outline contour blade cutting for circles, ovals & custom logos",
    },
  ],

  quantities: [1000, 2000, 4000, 8000, 16000, "Custom"],
};
