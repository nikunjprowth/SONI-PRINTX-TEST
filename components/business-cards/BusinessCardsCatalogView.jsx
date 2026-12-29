"use client";

import { useState } from "react";
import CategoryBanner from "./CategoryBanner";
import Breadcrumbs from "./Breadcrumbs";
import VariantSelector from "./VariantSelector";
import ProductGrid from "./ProductGrid";
import ProductConfigurator from "./ProductConfigurator";
import { businessCardsData } from "@/data/businessCards";

export default function BusinessCardsCatalogView() {
  const { category, variants, products } = businessCardsData;

  // Active variant state (REGULAR by default, or read from URL)
  const [selectedVariantId, setSelectedVariantId] = useState(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const variantParam = params.get("variant");
      if (variantParam && ["regular", "standard", "luxury"].includes(variantParam.toLowerCase())) {
        return variantParam.toLowerCase();
      }
    }
    return "regular";
  });

  // Selected product state (default to first regular card B001 on load)
  const [selectedProduct, setSelectedProduct] = useState(
    () => products[selectedVariantId]?.[0] || products.regular?.[0] || null
  );

  const activeVariant = variants.find((v) => v.id === selectedVariantId) || variants[0];
  const activeProducts = products[selectedVariantId] || [];

  // When customer selects another variant:
  // - Update active variant
  // - Pre-select first product in that variant
  const handleSelectVariant = (variantId) => {
    setSelectedVariantId(variantId);
    setSelectedProduct(products[variantId]?.[0] || null);
  };

  // When a product is selected:
  // - Update selected product
  // - On mobile (< 1024px), smoothly scroll to configuration form
  const handleSelectProduct = (product) => {
    setSelectedProduct(product);

    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setTimeout(() => {
        const formEl = document.getElementById("product-configurator-form");
        if (formEl) {
          formEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  return (
    <div className="w-full font-sans">
      {/* 1. Full-Sized Banner Image with Heading in Center */}
      <CategoryBanner category={category} />

      {/* 2. Breadcrumbs directly below banner */}
      <Breadcrumbs currentTitle={category.title} />

      {/* 3. 2-Column Desktop Grid: Left has Variants + Products, Right has Sticky Quotations Form aligned in the same line as variants */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column (Desktop 7-8 cols): Variants followed by 3-3 Product Grid */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8 sm:space-y-10">
          <VariantSelector
            variants={variants}
            selectedVariantId={selectedVariantId}
            onSelectVariant={handleSelectVariant}
          />

          <ProductGrid
            products={activeProducts}
            variantName={activeVariant.name}
            productHeading={activeVariant.productHeading}
            productSubtitle={activeVariant.productSubtitle}
            minOrderQty={activeVariant.minOrderQty}
            selectedProduct={selectedProduct}
            onSelectProduct={handleSelectProduct}
          />
        </div>

        {/* Right Column (Desktop 4-5 cols sticky): Quotations Form aligned in the same line as variants */}
        <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
          <ProductConfigurator
            product={selectedProduct}
            variantName={activeVariant.name}
          />
        </div>
      </div>
    </div>
  );
}
