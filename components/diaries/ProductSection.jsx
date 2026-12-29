"use client";

import ProductCard from "./ProductCard";

export default function ProductSection({
  products = [],
  selectedProduct,
  onSelectProduct,
}) {
  return (
    <section className="w-full font-sans">
      {/* Products Heading */}
      <div className="mb-5 sm:mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
              CHOOSE YOUR DIARY &amp; NOTEPAD
            </h2>
            <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-300">
              Minimum Order Quantity: {selectedProduct?.minQty || "200 Copies"}
            </span>
          </div>
        </div>

        <div className="w-12 h-1 bg-gradient-to-r from-[#8B35F5] to-[#D72CC3] rounded-full mb-2" />
        <p className="text-xs sm:text-sm text-slate-500">
          Select between Executive Diary or Notepad below to configure your custom printing quotation with live specifications.
        </p>
      </div>

      {/* Grid of 2 Product Cards (Diary & Notepad) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-2xl">
        {products.map((product) => (
          <ProductCard
            key={product.code}
            product={product}
            isSelected={selectedProduct?.code === product.code}
            onSelect={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
}
