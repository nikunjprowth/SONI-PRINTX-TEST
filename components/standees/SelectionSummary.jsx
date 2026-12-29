"use client";

import { Bookmark } from "lucide-react";

export default function SelectionSummary({
  product,
  category = "STANDEES & DISPLAY",
  size,
  flexMaterial,
  standType,
  baseSheet,
  printing,
  quantity,
  hasDesign,
  deliveryState,
  pinCode,
}) {
  if (!product) return null;

  const formattedQty =
    typeof quantity === "number"
      ? `${quantity.toLocaleString()} ${quantity === 1 ? "Piece" : "Pieces"}`
      : quantity;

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

        {category && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Category</dt>
            <dd className="font-semibold text-[#8B35F5]">{category}</dd>
          </div>
        )}

        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Size</dt>
          <dd className="font-semibold text-slate-800 text-right">{size}</dd>
        </div>

        {product.code === "SD001" && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Flex Material</dt>
            <dd className="font-semibold text-slate-800 text-right">
              {flexMaterial?.label || "Star Flex"}
            </dd>
          </div>
        )}

        {product.code === "SD002" && (
          <>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Stand Type</dt>
              <dd className="font-semibold text-slate-800 text-right">
                {standType?.label || "With Print Stand"}
              </dd>
            </div>

            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Base Sheet</dt>
              <dd className="font-semibold text-slate-800 text-right">
                {baseSheet?.label || "5 mm Sunboard"}
              </dd>
            </div>
          </>
        )}

        {product.code === "SD003" && (
          <>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Flex Material</dt>
              <dd className="font-semibold text-slate-800 text-right">
                {flexMaterial?.label || "Star Flex"}
              </dd>
            </div>

            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Printing</dt>
              <dd className="font-semibold text-slate-800 text-right">
                {printing?.label || "Double Side Print"}
              </dd>
            </div>
          </>
        )}

        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Quantity</dt>
          <dd className="font-bold text-[#D72CC3]">{formattedQty}</dd>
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
