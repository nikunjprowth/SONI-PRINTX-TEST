"use client";

import { useState } from "react";
import CategoryBanner from "./CategoryBanner";
import Breadcrumbs from "./Breadcrumbs";
import ProductSection from "./ProductSection";
import ProductConfigurator from "./ProductConfigurator";
import { diariesData } from "@/data/diariesData";

export default function DiariesCatalogView() {
  const {
    category,
    products,
    diaryConfig,
    notepadConfig,
  } = diariesData;

  // Default to D001 Diary on load
  const [selectedProduct, setSelectedProduct] = useState(products[0]);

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

  const isNotepad = selectedProduct?.code === "D002";

  return (
    <div className="w-full font-sans">
      {/* 1. Full-Sized Banner Image with Heading in Center */}
      <CategoryBanner
        category={category}
        title={isNotepad ? "Notepad (D002)" : "Diaries / Notepads"}
        subtitle={
          isNotepad
            ? "Custom Printed Writing Notepads for Office, Business & Promotion"
            : "Custom Printed Diaries & Notepads for Office, Corporate & Personal Use"
        }
      />

      {/* 2. Breadcrumbs directly below banner */}
      <Breadcrumbs currentTitle={isNotepad ? "Notepad (D002)" : category.title} />

      {/* 2-Column Desktop Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 xl:col-span-8">
          <ProductSection
            products={products}
            selectedProduct={selectedProduct}
            onSelectProduct={handleSelectProduct}
          />
        </div>

        {/* Right Column (Sticky Form on Desktop) */}
        <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
          <ProductConfigurator
            product={selectedProduct}
            diaryConfig={diaryConfig}
            notepadConfig={notepadConfig}
          />
        </div>
      </div>
    </div>
  );
}
