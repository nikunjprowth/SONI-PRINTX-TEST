"use client";

import ProductCard from "./ProductCard";

export default function ProductSection({
  products = [],
  selectedProducts = [],
  onToggleProduct,
}) {
  return (
    <section id="bundle-products-section" className="w-full font-sans scroll-mt-24">
      {/* Products Heading */}
      <div className="mb-5 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">
          CREATE YOUR OWN BUNDLE
        </h2>

        <div className="w-12 h-1 bg-gradient-to-r from-[#8B35F5] to-[#D72CC3] rounded-full mb-2" />
        <p className="text-xs sm:text-sm text-slate-500">
          Select one or more products below — T-Shirt, Water Bottle, Pen, Note
          Book / Diary, Laptop Bag, Trophy, Carry Bags, or Money Gift Envelope —
          to create your custom bundle.
        </p>
      </div>

      {/* Responsive Grid of 8 Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {products.map((product) => (
          <ProductCard
            key={product.code}
            product={product}
            isSelected={selectedProducts.some((item) => item.code === product.code)}
            onToggle={onToggleProduct}
          />
        ))}
      </div>
    </section>
  );
}
