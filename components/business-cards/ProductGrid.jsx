"use client";

import ProductCard from "./ProductCard";

export default function ProductGrid({
  products = [],
  variantName = "REGULAR",
  productHeading = "REGULAR BUSINESS CARDS",
  productSubtitle = "High quality cards for your everyday business needs",
  minOrderQty = "1,000 Cards",
  selectedProduct,
  onSelectProduct,
}) {
  return (
    <section className="w-full font-sans">
      <div className="mb-5 sm:mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
              {productHeading}
            </h2>
            {minOrderQty && (
              <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-300">
                Minimum Order Quantity: {minOrderQty}
              </span>
            )}
          </div>
        </div>

        <div className="w-12 h-1 bg-gradient-to-r from-[#8B35F5] to-[#D72CC3] rounded-full mb-2" />
        <p className="text-xs sm:text-sm text-slate-500">
          {productSubtitle}
        </p>
      </div>

      {/* Grid of Product Cards in 3-3 layout */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {products.map((p) => (
            <ProductCard
              key={p.code}
              product={p}
              isSelected={selectedProduct?.code === p.code}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="py-12 px-6 rounded-2xl bg-white border border-slate-200 text-center shadow-sm">
          <p className="text-sm sm:text-base font-semibold text-slate-800 mb-1">
            {variantName} category products are coming soon!
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            We are curating custom {variantName.toLowerCase()} finish samples. You can also contact our team directly on WhatsApp for tailored inquiries.
          </p>
        </div>
      )}
    </section>
  );
}
