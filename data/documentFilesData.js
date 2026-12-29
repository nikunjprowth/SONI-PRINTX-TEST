export const documentFilesData = {
  category: {
    id: "document-files",
    title: "Files / Dr Files",
    subtitle: "Premium PVC & SBS Files for Office, Corporate & Branding",
    bannerImage: "/images/files/hero-banner.jpg",
  },

  products: [
    {
      code: "PF001",
      name: "PVC File",
      material: "PP Sheet – 300 Micron",
      badge: "PP Sheet – 300 Micron",
      shortDescription:
        "Durable 300-micron waterproof polypropylene / PVC file folder with internal document clip.",
      image: "/images/files/pvc-file.jpg",
      gallery: [
        "/images/files/pvc-file.jpg",
        "/images/files/hero-banner.jpg",
      ],
      minQty: "1,000 Files",
      fileType: "PVC File (PP Sheet – 300 Micron)",
    },
    {
      code: "PF002",
      name: "SBS File",
      material: "SBS Paper – 260 / 320 GSM",
      badge: "SBS Paper – 260 / 320 GSM",
      shortDescription:
        "Premium virgin SBS paperboard presentation file with precision die-cut interior pocket.",
      image: "/images/files/sbs-file.jpg",
      gallery: [
        "/images/files/sbs-file.jpg",
        "/images/files/hero-banner.jpg",
      ],
      minQty: "1,000 Files",
      fileType: "SBS File (SBS Paper – 260 / 320 GSM)",
    },
  ],

  // Step 1: Size (9x12 inch, 9.5x12.5 inch, Custom Size)
  sizes: [
    {
      id: "9x12",
      name: "9 × 12 inch",
      dimensions: "228 × 305 mm",
      label: "9 × 12 inch",
    },
    {
      id: "9.5x12.5",
      name: "9.5 × 12.5 inch",
      dimensions: "241 × 317 mm",
      label: "9.5 × 12.5 inch",
    },
    {
      id: "custom",
      name: "Custom Size",
      dimensions: "Enter Size",
      label: "Custom Size",
      isCustom: true,
    },
  ],

  // Step 2: Lamination (Non Lamination, Gloss Lamination, Matt Lamination)
  laminationOptions: [
    {
      id: "non-lamination",
      label: "Non Lamination",
    },
    {
      id: "gloss-lamination",
      label: "Gloss Lamination",
    },
    {
      id: "matt-lamination",
      label: "Matt Lamination",
    },
  ],

  // Step 3: UV (Non UV, Spot UV)
  uvOptions: [
    {
      id: "non-uv",
      label: "Non UV",
    },
    {
      id: "spot-uv",
      label: "Spot UV",
    },
  ],

  // Step 4: Quantities (1,000, 2,000, 5,000, Custom)
  quantities: [1000, 2000, 5000, "Custom"],
};
