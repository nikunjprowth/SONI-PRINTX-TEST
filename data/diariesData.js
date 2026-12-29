export const diariesData = {
  category: {
    id: "diaries-notepads",
    title: "Diaries / Notepads",
    subtitle: "Custom Printed Diaries & Notepads for Office, Corporate & Personal Use",
    bannerImage: "/images/diaries/hero-banner.jpg",
  },

  products: [
    {
      code: "D001",
      name: "Diary",
      badge: "Executive Hardcover",
      shortDescription:
        "Premium corporate executive hardbound diary with gold foil branding & ribbon bookmark.",
      image: "/images/diaries/diary.jpg",
      gallery: [
        "/images/diaries/diary.jpg",
        "/images/diaries/hero-banner.jpg",
      ],
      minQty: "200 Copies",
      productType: "Diary (Hardbound / Leatherette)",
    },
    {
      code: "D002",
      name: "Notepad",
      badge: "Writing Pad",
      shortDescription:
        "Custom printed writing notepads for office, business & promotion.",
      image: "/images/diaries/notepad.jpg",
      gallery: [
        "/images/diaries/notepad.jpg",
        "/images/diaries/hero-banner.jpg",
      ],
      minQty: "1,000 Copies",
      productType: "Notepad (Writing Pad)",
    },
  ],

  diaryConfig: {
    sizes: [
      {
        id: "a5",
        name: "A5",
        dimensions: "5.8 × 8.3 in",
        label: "A5 (5.8 × 8.3 in)",
      },
      {
        id: "a4",
        name: "A4",
        dimensions: "8.3 × 11.7 in",
        label: "A4 (8.3 × 11.7 in)",
      },
      {
        id: "custom",
        name: "Custom Size",
        dimensions: "Enter Size",
        label: "Custom Size (Enter Size)",
        isCustom: true,
      },
    ],
    // 2. Binding (Select One)
    bindingOptions: [
      {
        id: "spiral-binding",
        label: "Spiral Binding",
        sublabel: "",
      },
      {
        id: "glue-binding",
        label: "Glue Binding",
        sublabel: "(Perfect Binding)",
      },
    ],
    // 3. Print Type (Select One)
    printTypes: [
      {
        id: "single-color",
        label: "Single Color",
        sublabel: "(1 Color Print)",
      },
      {
        id: "multi-color",
        label: "Multi Color",
        sublabel: "(Fully Colored)",
      },
    ],
    // 4. Quantities (Min 200 Copies)
    quantities: [200, 300, 500, "Custom"],
  },

  notepadConfig: {
    pages: [
      {
        id: "80-pages",
        label: "80 Pages",
      },
      {
        id: "120-pages",
        label: "120 Pages",
      },
    ],
    // 2. Cover Page (Select One)
    coverPages: [
      {
        id: "single-color",
        label: "Single Color",
        sublabel: "(1 Color Print)",
      },
      {
        id: "multi-color",
        label: "Multi Color",
        sublabel: "(Fully Colored)",
      },
    ],
    // 3. Lamination (Select One)
    laminationOptions: [
      {
        id: "non-laminated",
        label: "Non Laminated",
        sublabel: "",
      },
      {
        id: "laminated",
        label: "Laminated",
        sublabel: "(Gloss / Matt)",
      },
    ],
    // 4. Quantities (Min 1,000 Copies)
    quantities: [1000, 2000, 5000, "Custom"],
  },
};
