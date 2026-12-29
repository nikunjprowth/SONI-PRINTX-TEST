export const businessCardsData = {
  category: {
    id: "business-cards",
    title: "Business Cards",
    subtitle: "High-Quality Custom Printed Business Cards for Professional Branding",
    bannerImage: "/images/business-cards/hero-banner.webp",
  },

  variants: [
    {
      id: "regular",
      name: "REGULAR",
      tagline: "Best for everyday use",
      description: "Budget Friendly & Professional",
      image: "/images/business-cards/regular.webp",
      minOrderQty: "1,000 Cards",
      productHeading: "REGULAR BUSINESS CARDS",
      productSubtitle: "High quality cards for your everyday business needs",
    },
    {
      id: "standard",
      name: "STANDARD",
      tagline: "Enhanced Finishing",
      description: "With Premium Look",
      image: "/images/business-cards/standard.webp",
      minOrderQty: "500 Cards",
      productHeading: "STANDARD BUSINESS CARDS",
      productSubtitle: "Elevated textures and protective laminations for growing businesses",
    },
    {
      id: "luxury",
      name: "LUXURY",
      tagline: "High-End Finishing",
      description: "Stand Out from the Crowd",
      image: "/images/business-cards/luxury.webp",
      minOrderQty: "500 Cards",
      productHeading: "LUXURY BUSINESS CARDS",
      productSubtitle: "Gold foils, velvet touch & edge-gilded masterpiece cards",
    },
  ],

  products: {
    regular: [
      {
        code: "B001",
        name: "250 GSM Non-Lamination Card",
        shortDescription: "Simple & Cost Effective. Ideal for Bulk Use",
        image: "/images/business-cards/B001.webp",
        gallery: [
          "/images/business-cards/B001.webp",
        ],
        minQty: "1,000 Cards",
        options: {
          printingSide: ["Single Side (SS)", "Double Side (DS)"],
          lamination: null,
          quantities: ["1,000 Cards", "2,000 Cards", "5,000 Cards", "10,000 Cards"],
        },
      },
      {
        code: "B002",
        name: "250 GSM Lamination Card",
        shortDescription: "Gloss/Matt Lamination • Professional Look",
        image: "/images/business-cards/B002.webp",
        gallery: [
          "/images/business-cards/B002.webp",
          "/images/business-cards/B002-gallery-1.webp",
          "/images/business-cards/B002-gallery-2.webp",
          "/images/business-cards/B002-gallery-3.webp",
        ],
        minQty: "1,000 Cards",
        options: {
          printingSide: ["Single Side (SS)", "Double Side (DS)"],
          lamination: ["Gloss Lamination", "Matte Lamination"],
          quantities: ["1,000 Cards", "2,000 Cards", "5,000 Cards", "10,000 Cards"],
        },
      },
      {
        code: "B003",
        name: "300 GSM Business Card",
        shortDescription: "Thicker & Premium Feel. Smooth Finish",
        image: "/images/business-cards/B003.webp",
        gallery: [
          "/images/business-cards/B003.webp",
        ],
        minQty: "1,000 Cards",
        options: {
          printingSide: ["Single Side (SS)", "Double Side (DS)"],
          lamination: ["Gloss Lamination", "Matte Lamination"],
          quantities: ["1,000 Cards", "2,000 Cards", "5,000 Cards", "10,000 Cards"],
        },
      },
      {
        code: "B004",
        name: "400 GSM Business Card",
        shortDescription: "Extra Thick & Durable. Premium Quality",
        image: "/images/business-cards/B004.webp",
        gallery: [
          "/images/business-cards/B004.webp",
        ],
        minQty: "1,000 Cards",
        options: {
          printingSide: ["Single Side (SS)", "Double Side (DS)"],
          lamination: ["Gloss Lamination", "Matte Lamination", "Velvet Touch"],
          quantities: ["1,000 Cards", "2,000 Cards", "5,000 Cards"],
        },
      },
      {
        code: "B005",
        name: "180 Micron NT Card",
        shortDescription: "Tear Resistant (NT). Lamination / Non-Lamination",
        image: "/images/business-cards/B005.webp",
        gallery: [
          "/images/business-cards/B005.webp",
        ],
        minQty: "1,000 Cards",
        options: {
          printingSide: ["Single Side (SS)", "Double Side (DS)"],
          lamination: ["Non-Lamination", "Gloss Lamination", "Matte Lamination"],
          quantities: ["1,000 Cards", "2,000 Cards", "5,000 Cards"],
        },
      },
      {
        code: "B006",
        name: "350 GSM Matte Lamination",
        shortDescription: "Elegant Matte Finish. Classy & Professional",
        image: "/images/business-cards/B006.webp",
        gallery: [
          "/images/business-cards/B006.webp",
        ],
        minQty: "1,000 Cards",
        options: {
          printingSide: ["Single Side (SS)", "Double Side (DS)"],
          lamination: ["Thermal Matte Lamination"],
          quantities: ["1,000 Cards", "2,000 Cards", "5,000 Cards"],
        },
      },
      {
        code: "B007",
        name: "400 GSM + UV Emboss Card",
        shortDescription: "Premium Texture with UV. Stand Out in Every Hand",
        image: "/images/business-cards/B007.webp",
        gallery: [
          "/images/business-cards/B007.webp",
        ],
        minQty: "1,000 Cards",
        options: {
          printingSide: ["Single Side (SS)", "Double Side (DS)"],
          lamination: ["Matte Lamination"],
          uvEmboss: ["Single Side UV Emboss", "Both Sides UV Emboss"],
          quantities: ["1,000 Cards", "2,000 Cards", "5,000 Cards"],
        },
      },
    ],

    standard: [
      {
        code: "SBC 01",
        name: "500 GSM Business Card",
        shortDescription: "Ultra-Thick 500 GSM • Custom Finish & Foil Stamped",
        image: "/images/business-cards/sbc-01.jpg",
        gallery: [
          "/images/business-cards/sbc-01.jpg",
        ],
        minQty: "500 Cards",
        options: {
          cardFinish: ["Matte Finish", "Velvet Finish"],
          foilColor: ["Gold", "Silver", "Red", "Blue", "Green"],
          printingSide: ["Single Side (SS)", "Double Side (DS)"],
          uvEmboss: ["Single Side", "Double Side"],
          hasDieCut: true,
          quantities: ["500 Cards", "1,000 Cards", "2,000 Cards", "5,000 Cards"],
        },
      },
    ],
    luxury: [
      {
        code: "LBC 01",
        name: "800 GSM Luxury Business Card",
        shortDescription: "Ultra-Heavyweight 800 GSM • Foil Stamping & Gilded Edges",
        image: "/images/business-cards/lbc-01.jpg",
        gallery: [
          "/images/business-cards/lbc-01.jpg",
        ],
        minQty: "500 Cards",
        options: {
          cardFinish: ["Matte Finish", "Velvet Finish"],
          foilColor: ["Gold", "Silver", "Red", "Blue", "Green"],
          printingSide: ["Single Side (SS)", "Double Side (DS)"],
          uvEmboss: ["Single Side", "Double Side"],
          hasDieCut: true,
          quantities: ["500 Cards", "1,000 Cards", "2,000 Cards", "5,000 Cards"],
        },
      },
    ],
  },
};
