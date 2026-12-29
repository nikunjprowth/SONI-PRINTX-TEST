export const cataloguesData = {
  category: {
    id: "catalogues",
    title: "Catalogue & Brochure",
    subtitle: "Professional Printing for Company Profiles, Product Catalogues & Brochures",
    bannerImage: "/images/catalogues/hero-banner.jpg",
  },

  products: [
    {
      code: "CAT001",
      name: "Catalogue",
      badge: "Multi-page",
      shortDescription:
        "Multi-page bound product catalogues and company profiles with vibrant full-color printing.",
      image: "/images/catalogues/catalogue.jpg",
      gallery: [
        "/images/catalogues/catalogue.jpg",
        "/images/catalogues/hero-banner.jpg",
      ],
      minQty: "1,000 Copies",
    },
    {
      code: "CAT002",
      name: "Brochure",
      badge: "Folded Design",
      shortDescription:
        "Folded bi-fold and tri-fold corporate marketing brochures for services and product introductions.",
      image: "/images/catalogues/brochure.jpg",
      gallery: [
        "/images/catalogues/brochure.jpg",
        "/images/catalogues/hero-banner.jpg",
      ],
      minQty: "1,000 Copies",
    },
  ],

  paperGSM: [
    {
      id: "170-gsm",
      gsm: "170 GSM",
      paperType: "Art Paper",
      label: "170 GSM (Art Paper)",
    },
    {
      id: "250-gsm",
      gsm: "250 GSM",
      paperType: "Art Card",
      label: "250 GSM (Art Card)",
    },
    {
      id: "300-gsm",
      gsm: "300 GSM",
      paperType: "Art Card",
      label: "300 GSM (Art Card)",
    },
  ],

  pages: [
    {
      id: "8-pages",
      label: "8 Pages",
      sheets: "4 Sheets",
    },
    {
      id: "12-pages",
      label: "12 Pages",
      sheets: "6 Sheets",
    },
    {
      id: "16-pages",
      label: "16 Pages",
      sheets: "8 Sheets",
    },
    {
      id: "24-pages",
      label: "24 Pages",
      sheets: "12 Sheets",
    },
    {
      id: "32-pages",
      label: "32 Pages",
      sheets: "16 Sheets",
    },
    {
      id: "custom",
      label: "Custom",
      sheets: "Enter Pages",
      isCustom: true,
    },
  ],

  bindingOptions: [
    {
      id: "centre-staple",
      label: "Centre Staple",
      sublabel: "",
    },
    {
      id: "perfect-binding",
      label: "Perfect Binding",
      sublabel: "(Book Binding)",
    },
    {
      id: "wiro-binding",
      label: "Wiro Binding",
      sublabel: "(Spiral)",
    },
    {
      id: "hardcover-binding",
      label: "Hardcover Binding",
      sublabel: "",
    },
    {
      id: "other",
      label: "Other",
      sublabel: "(Specify)",
      isCustom: true,
    },
  ],

  quantities: [1000, 2000, 3000, 4000, 5000, "Custom"],
};
