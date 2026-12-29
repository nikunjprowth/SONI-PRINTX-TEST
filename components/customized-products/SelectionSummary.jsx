"use client";

import { Bookmark } from "lucide-react";

export default function SelectionSummary({
  selectedProducts = [],
  category = "CUSTOMIZED PRODUCTS",
  requirementDetails,
  hasDesign,
  deliveryState,
  pinCode,
}) {
  const itemCount = selectedProducts.length;

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 mt-5 font-sans shadow-sm">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
        <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-[#D72CC3]" />
          <span>Your Selection Summary</span>
        </h4>
        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-300">
          {itemCount} {itemCount === 1 ? "Item" : "Items"}
        </span>
      </div>

      <dl className="space-y-2 text-xs sm:text-[13px]">
        <div className="flex justify-between gap-3">
          <dt className="text-slate-500 flex-shrink-0">Bundle Products</dt>
          <dd className="font-semibold text-slate-800 text-right">
            {itemCount > 0 ? (
              selectedProducts.map((item) => item.name).join(", ")
            ) : (
              <span className="text-slate-400">None selected</span>
            )}
          </dd>
        </div>

        {category && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Category</dt>
            <dd className="font-semibold text-[#8B35F5]">{category}</dd>
          </div>
        )}

        {requirementDetails?.trim() && (
          <div className="flex justify-between gap-3">
            <dt className="text-slate-500 flex-shrink-0">Requirements</dt>
            <dd className="font-semibold text-slate-800 text-right break-words max-w-[190px] line-clamp-2">
              {requirementDetails.trim()}
            </dd>
          </div>
        )}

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
