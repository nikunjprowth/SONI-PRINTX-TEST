export const ledSignBoardsData = {
  category: {
    id: "led-sign-boards",
    title: "LED Sign Boards",
    subtitle: "Illuminated Signage Solutions for Your Brand",
    bannerImage: "/images/led-sign-boards/hero-banner.jpg",
  },

  products: [
    {
      code: "LD001",
      name: "Acrylic LED Letter Board",
      badge: "3D Illuminated Letters",
      shortDescription:
        "Acrylic letters with LED illumination for a premium look.",
      image: "/images/led-sign-boards/acrylic-led-board.jpg",
      gallery: [
        "/images/led-sign-boards/acrylic-led-board.jpg",
        "/images/led-sign-boards/hero-banner.jpg",
      ],
      minQty: "1 Piece",
      productType: "Acrylic LED Letter Board (Custom 3D Letters)",
      requirementPlaceholder:
        "Enter your board size, text, material, design, installation or any specific requirement...",
    },
    {
      code: "LD002",
      name: "Lollipop Boards",
      badge: "Round LED Display",
      shortDescription:
        "Round LED sign boards with pole/side mounting.",
      image: "/images/led-sign-boards/lollipop-board.jpg",
      gallery: [
        "/images/led-sign-boards/lollipop-board.jpg",
        "/images/led-sign-boards/hero-banner.jpg",
      ],
      minQty: "1 Piece",
      productType: "Lollipop Boards (Round LED Display)",
      requirementPlaceholder:
        "Enter your board text, material, design, installation or any specific requirement...",
    },
    {
      code: "LD003",
      name: "Square Lollipop Board",
      badge: "Square LED Display",
      shortDescription:
        "Square LED sign boards with pole/side mounting.",
      image: "/images/led-sign-boards/square-lollipop-board.jpg",
      gallery: [
        "/images/led-sign-boards/square-lollipop-board.jpg",
        "/images/led-sign-boards/hero-banner.jpg",
      ],
      minQty: "1 Piece",
      productType: "Square Lollipop Board (Square LED Display)",
      requirementPlaceholder:
        "Enter your board text, material, design, installation or any specific requirement...",
    },
  ],

  // Configuration for LD001 - Acrylic LED Letter Board
  acrylicConfig: {
    quantities: [1, 2, 5, 10, "Custom"],
  },

  // Shared configuration for LD002 (Lollipop Boards) & LD003 (Square Lollipop Board)
  lollipopConfig: {
    sizes: [
      { id: "15x15", name: "15 × 15 Inch", label: "15 × 15 Inch" },
      { id: "18x18", name: "18 × 18 Inch", label: "18 × 18 Inch" },
      { id: "24x24", name: "24 × 24 Inch", label: "24 × 24 Inch" },
    ],
    quantities: [1, 2, 5, 10, "Custom"],
  },
};
