"use client";

import Image from "next/image";
import { Check, Plus } from "lucide-react";

export default function ProductCard({ product, isSelected, onToggle }) {
  return (
    <div
      onClick={() => onToggle(product)}
      className={`group relative rounded-2xl overflow-hidden transition-all duration-300 p-3.5 sm:p-4 flex flex-col justify-between cursor-pointer ${
        isSelected
          ? "bg-[#F3EEFE]/70 border-2 border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-[0_4px_24px_rgba(139,53,245,0.18)] -translate-y-1"
          : "bg-[#F8F9FA] hover:bg-white border border-slate-200/80 hover:border-[#8B35F5]/60 hover:-translate-y-1 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-lg"
      }`}
    >
      <div>
        <div className="relative w-full aspect-[16/11] rounded-xl overflow-hidden bg-white mb-3 border border-slate-200/70">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          <button
            type="button"
            role="checkbox"
            aria-checked={isSelected}
            aria-label={`Select ${product.name}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggle(product);
            }}
            className={`absolute top-2.5 left-2.5 w-5 h-5 sm:w-6 sm:h-6 rounded-md flex items-center justify-center transition-all duration-200 z-10 cursor-pointer ${
              isSelected
                ? "bg-[#8B35F5] border-2 border-[#8B35F5] text-white shadow-md"
                : "bg-white/95 border-2 border-slate-300 group-hover:border-[#8B35F5] shadow-sm"
            }`}
          >
            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </button>
        </div>

        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-300 shadow-sm">
            {product.code}
          </span>
          <span className="text-[10.5px] font-bold text-[#8B35F5] uppercase tracking-wider">
            {product.badge}
          </span>
          <span className="text-[10.5px] font-medium text-slate-500">
            Min. {product.minQty}
          </span>
        </div>

        {/* Product Title */}
        <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug mb-1 group-hover:text-[#8B35F5] transition-colors">
          {product.name}
        </h3>

        {/* Short Description */}
        <p className="text-[11.5px] text-slate-500 leading-relaxed font-normal mb-3 line-clamp-2">
          {product.shortDescription}
        </p>
      </div>

      {/* Bundle Toggle Button */}
      <button
        type="button"
        aria-pressed={isSelected}
        onClick={(e) => {
          e.stopPropagation();
          onToggle(product);
        }}
        className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
          isSelected
            ? "bg-[#8B35F5] text-white shadow-sm"
            : "bg-white group-hover:bg-[#8B35F5] text-slate-700 group-hover:text-white border border-slate-200 group-hover:border-[#8B35F5]"
        }`}
      >
        <span>{isSelected ? "Selected" : "Add to Bundle"}</span>
        {isSelected ? (
          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
        ) : (
          <Plus className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
        )}
      </button>
    </div>
  );
}
