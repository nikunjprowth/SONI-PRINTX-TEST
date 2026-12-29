"use client";

import VariantCard from "./VariantCard";

export default function VariantSelector({
  variants = [],
  selectedVariantId,
  onSelectVariant,
}) {
  return (
    <section className="w-full font-sans">
      {/* Section Heading & Subtitle */}
      <div className="mb-4 sm:mb-5 text-center flex flex-col items-center">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight mb-1.5">
          <span>CHOOSE YOUR BUSINESS CARD CATEGORY</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Select the category as per your requirement.
        </p>
      </div>

      {/* 3 Variant Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
        {variants.map((v) => (
          <VariantCard
            key={v.id}
            variant={v}
            isSelected={selectedVariantId === v.id}
            onSelect={onSelectVariant}
          />
        ))}
      </div>
    </section>
  );
}

