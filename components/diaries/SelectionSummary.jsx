"use client";

import { Bookmark } from "lucide-react";

export default function SelectionSummary({
  product,
  category = "DIARIES / NOTEPADS",
  // Diary specific
  size,
  binding,
  printType,
  // Notepad specific
  pages,
  coverPage,
  lamination,
  // Shared
  quantity,
  hasDesign,
  deliveryState,
  pinCode,
}) {
  if (!product) return null;

  const isNotepad = product.code === "D002";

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

        {isNotepad ? (
          <>
            {/* Notepad Specific Specifications */}
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Pages</dt>
              <dd className="font-semibold text-slate-800 text-right">
                {pages?.label || "80 Pages"}
              </dd>
            </div>

            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Cover Page</dt>
              <dd className="font-semibold text-slate-800 text-right">
                {coverPage?.label || "Multi Color"}
              </dd>
            </div>

            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Lamination</dt>
              <dd className="font-semibold text-slate-800 text-right">
                {lamination?.label || "Non Laminated"}
              </dd>
            </div>
          </>
        ) : (
          <>
            {/* Diary Specific Specifications */}
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Size</dt>
              <dd className="font-semibold text-slate-800 text-right">{size}</dd>
            </div>

            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Binding</dt>
              <dd className="font-semibold text-slate-800 text-right">
                {binding?.label || "Glue Binding"}
              </dd>
            </div>

            <div className="flex justify-between gap-2">
              <dt className="text-slate-500">Print Type</dt>
              <dd className="font-semibold text-slate-800 text-right">
                {printType?.label || "Multi Color"}
              </dd>
            </div>
          </>
        )}

        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Quantity</dt>
          <dd className="font-bold text-[#D72CC3]">
            {typeof quantity === "number" ? `${quantity.toLocaleString()} Copies` : quantity}
          </dd>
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
