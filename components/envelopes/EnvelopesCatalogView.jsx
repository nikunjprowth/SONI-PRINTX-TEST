"use client";

import { useState } from "react";
import CategoryBanner from "./CategoryBanner";
import Breadcrumbs from "./Breadcrumbs";
import ProductSection from "./ProductSection";
import ProductConfigurator from "./ProductConfigurator";
import { envelopesData } from "@/data/envelopesData";

export default function EnvelopesCatalogView() {
  const {
    category,
    product,
    sizes,
    paperGSM,
    windowCutOptions,
    quantities,
  } = envelopesData;

  // Default to first product on load
  const [selectedProduct, setSelectedProduct] = useState(product);

  const handleSelectProduct = (p) => {
    setSelectedProduct(p);

    // On mobile (< 1024px), smooth scroll to the configurator form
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

      {/* 2-Column Desktop Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 xl:col-span-8">
          <ProductSection
            product={product}
            selectedProduct={selectedProduct}
            onSelectProduct={handleSelectProduct}
          />
        </div>

        {/* Right Column (Sticky Form on Desktop) */}
        <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
          <ProductConfigurator
            product={selectedProduct}
            sizes={sizes}
            paperGSM={paperGSM}
            windowCutOptions={windowCutOptions}
            quantities={quantities}
          />
        </div>
      </div>
    </div>
  );
}
