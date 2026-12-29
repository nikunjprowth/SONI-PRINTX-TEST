"use client";

import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

export default function VariantCard({
  variant,
  isSelected,
  onSelect,
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(variant.id)}
      className={`group relative text-left w-full rounded-2xl overflow-hidden transition-all duration-300 p-3.5 sm:p-4 flex flex-col justify-between cursor-pointer ${
        isSelected
          ? "bg-[#F3EEFE]/70 border-2 border-[#D72CC3] shadow-[0_4px_20px_rgba(215,44,195,0.18)] -translate-y-1"
          : "bg-[#F8F9FA] hover:bg-white border border-slate-200/80 hover:border-[#8B35F5]/60 hover:-translate-y-0.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
      }`}
    >
      {/* Top Image */}
      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-white mb-3 sm:mb-3.5 border border-slate-200/70">
        <Image
          src={variant.image}
          alt={variant.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {isSelected && (
          <div className="absolute top-2 right-2 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-[#8B35F5] to-[#D72CC3] text-white flex items-center justify-center shadow-lg">
            <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
          </div>
        )}
      </div>

      {/* Info Content */}
      <div className="flex items-start justify-between gap-2 w-full">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 mb-0.5">
            <h3 className="text-sm sm:text-base font-black tracking-wider uppercase transition-colors truncate text-slate-900 group-hover:text-[#8B35F5]">
              {variant.name}
            </h3>
          </div>
          <p className="text-[11px] sm:text-xs font-bold text-[#8B35F5] leading-tight mb-1 line-clamp-1">
            {variant.tagline}
          </p>
          <p className="text-[10px] sm:text-[11px] text-slate-500 leading-normal line-clamp-2">
            {variant.description}
          </p>
        </div>

        {/* Arrow selection circle */}
        <div
          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
            isSelected
              ? "bg-[#D72CC3] text-white shadow-md rotate-90"
              : "bg-slate-100 border border-slate-200 text-slate-400 group-hover:bg-[#F3EEFE] group-hover:text-[#8B35F5]"
          }`}
        >
          <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        </div>
      </div>
    </button>
  );
}

