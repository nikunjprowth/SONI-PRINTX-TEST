"use client";

import { useState } from "react";
import CategoryBanner from "./CategoryBanner";
import Breadcrumbs from "./Breadcrumbs";
import ProductSection from "./ProductSection";
import ProductConfigurator from "./ProductConfigurator";
import { customizedProductsData } from "@/data/customizedProductsData";

export default function CustomizedProductsCatalogView() {
  const { category, products } = customizedProductsData;

  const [selectedProducts, setSelectedProducts] = useState([]);

  const handleToggleProduct = (product) => {
    setSelectedProducts((prev) => {
      const exists = prev.some((item) => item.code === product.code);
      if (exists) {
        return prev.filter((item) => item.code !== product.code);
      }
      return [...prev, product];
    });
  };

  const handleRemoveProduct = (productCode) => {
    setSelectedProducts((prev) => prev.filter((item) => item.code !== productCode));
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
            products={products}
            selectedProducts={selectedProducts}
            onToggleProduct={handleToggleProduct}
          />
        </div>

        {/* Right Column (Sticky Form on Desktop) */}
        <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
          <ProductConfigurator
            selectedProducts={selectedProducts}
            onRemoveProduct={handleRemoveProduct}
          />
        </div>
      </div>
    </div>
  );
}
