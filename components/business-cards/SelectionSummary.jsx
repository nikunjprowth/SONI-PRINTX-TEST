"use client";

import { Bookmark } from "lucide-react";

const FOIL_COLOR_SWATCHES = {
  Gold: "bg-gradient-to-br from-[#F6D365] via-[#D4AF37] to-[#8C6212] border border-amber-300",
  Silver: "bg-gradient-to-br from-[#FFFFFF] via-[#D1D5DB] to-[#6B7280] border border-slate-300",
  Red: "bg-gradient-to-br from-[#F87171] via-[#DC2626] to-[#7F1D1D] border border-red-300",
  Blue: "bg-gradient-to-br from-[#60A5FA] via-[#2563EB] to-[#1E3A8A] border border-blue-300",
  Green: "bg-gradient-to-br from-[#4ADE80] via-[#16A34A] to-[#14532D] border border-emerald-300",
};

export default function SelectionSummary({
  product,
  variantName,
  cardFinish,
  foilColor,
  printingSide,
  lamination,
  uvEmboss,
  dieNumber,
  quantity,
  hasDesign,
  deliveryState,
  pinCode,
}) {
  if (!product) return null;

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 mt-5 font-sans shadow-sm">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
        <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-[#D72CC3]" />
          <span>Your Selection Summary</span>
        </h4>
        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-300">
          {product.code}
        </span>
      </div>

      <dl className="space-y-2 text-xs sm:text-[13px]">
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Product Code</dt>
          <dd className="font-semibold text-slate-800">{product.code}</dd>
        </div>

        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Product</dt>
          <dd className="font-semibold text-slate-800 text-right">{product.name}</dd>
        </div>

        {variantName && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Category</dt>
            <dd className="font-semibold text-[#8B35F5]">{variantName}</dd>
          </div>
        )}

        {cardFinish && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Card Finish</dt>
            <dd className="font-semibold text-slate-800">{cardFinish}</dd>
          </div>
        )}

        {foilColor && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Foil Color</dt>
            <dd className="font-semibold text-slate-800 flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${FOIL_COLOR_SWATCHES[foilColor] || "bg-amber-400"}`} />
              <span>{foilColor}</span>
            </dd>
          </div>
        )}

        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Printing Side</dt>
          <dd className="font-semibold text-slate-800">{printingSide || "Not selected"}</dd>
        </div>

        {lamination && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Lamination</dt>
            <dd className="font-semibold text-slate-800">{lamination}</dd>
          </div>
        )}

        {uvEmboss && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">UV Emboss</dt>
            <dd className="font-semibold text-[#8B35F5]">{uvEmboss}</dd>
          </div>
        )}

        {dieNumber && dieNumber.trim() && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Die Number / Shape</dt>
            <dd className="font-semibold text-slate-800">{dieNumber.trim()}</dd>
          </div>
        )}

        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Quantity</dt>
          <dd className="font-bold text-[#D72CC3]">{quantity || product.minQty || "500 Cards"}</dd>
        </div>

        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Design</dt>
          <dd className="font-semibold text-slate-800">
            {hasDesign === "yes"
              ? "I have my design"
              : hasDesign === "no"
              ? "Need design assistance"
              : "Not selected"}
          </dd>
        </div>

        <div className="flex justify-between gap-2 pt-2 border-t border-slate-200">
          <dt className="text-slate-500">Delivery State</dt>
          <dd className="font-semibold text-slate-800">
            {deliveryState || "Not selected"}
          </dd>
        </div>

        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Delivery PIN Code</dt>
          <dd
            className={
              pinCode && pinCode.length === 6
                ? "font-bold text-emerald-600"
                : "font-semibold text-slate-400"
            }
          >
            {pinCode && pinCode.length === 6 ? pinCode : "Pending entry"}
          </dd>
        </div>
      </dl>
    </div>
  );
}

