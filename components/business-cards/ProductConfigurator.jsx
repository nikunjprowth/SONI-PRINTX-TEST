"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, SlidersHorizontal, Check, Scissors } from "lucide-react";
import SelectionSummary from "./SelectionSummary";
import WhatsAppQuotation from "./WhatsAppQuotation";

const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const FOIL_COLOR_SWATCHES = {
  Gold: "bg-gradient-to-br from-[#F6D365] via-[#D4AF37] to-[#8C6212] border border-amber-300",
  Silver: "bg-gradient-to-br from-[#FFFFFF] via-[#D1D5DB] to-[#6B7280] border border-slate-300",
  Red: "bg-gradient-to-br from-[#F87171] via-[#DC2626] to-[#7F1D1D] border border-red-300",
  Blue: "bg-gradient-to-br from-[#60A5FA] via-[#2563EB] to-[#1E3A8A] border border-blue-300",
  Green: "bg-gradient-to-br from-[#4ADE80] via-[#16A34A] to-[#14532D] border border-emerald-300",
};

export default function ProductConfigurator({
  product,
  variantName = "Regular",
}) {
  // If no product is selected yet, show clean placeholder prompt
  if (!product) {
    return (
      <div className="w-full rounded-3xl bg-[#F8F9FA] border border-slate-200/80 p-8 sm:p-10 text-center shadow-sm font-sans">
        <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200/70 flex items-center justify-center mx-auto mb-4 text-[#8B35F5] shadow-sm">
          <SlidersHorizontal className="w-8 h-8" />
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
          Configure Your Quotation
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
          Select a product to configure your quotation.
        </p>
      </div>
    );
  }

  return (
    <ProductConfiguratorForm
      key={product.code}
      product={product}
      variantName={variantName}
    />
  );
}

function ProductConfiguratorForm({ product, variantName }) {
  // Gallery state
  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Determine if this is a Standard / Luxury card (with custom finish and foil options)
  const isSpecialFinishCard = Boolean(product.options?.cardFinish && product.options.cardFinish.length > 0);

  // 1. Card Finish (Standard & Luxury: Matte Finish / Velvet Finish)
  const cardFinishOptions = product.options?.cardFinish || null;
  const [cardFinish, setCardFinish] = useState(
    cardFinishOptions && cardFinishOptions.length > 0 ? cardFinishOptions[0] : null
  );

  // 2. Foil Color (Standard & Luxury: Gold, Silver, Red, Blue, Green)
  const foilColorOptions = product.options?.foilColor || null;
  const [foilColor, setFoilColor] = useState(
    foilColorOptions && foilColorOptions.length > 0 ? foilColorOptions[0] : null
  );

  // 3. Printing Side (Single Side (SS), Double Side (DS))
  const printingSideOptions = product.options?.printingSide || ["Single Side (SS)", "Double Side (DS)"];
  const [printingSide, setPrintingSide] = useState(printingSideOptions[0]);

  // 4. Lamination Type (Regular cards only)
  const laminationOptions = product.options?.lamination || null;
  const [lamination, setLamination] = useState(
    laminationOptions && laminationOptions.length > 0 ? laminationOptions[0] : null
  );

  // 4. UV Emboss (Raised gloss effect)
  const uvEmbossOptions = product.options?.uvEmboss || null;
  const [uvEmboss, setUvEmboss] = useState(
    uvEmbossOptions && uvEmbossOptions.length > 0 ? uvEmbossOptions[0] : null
  );

  // 5. Die Cut shape & Die Number (Standard & Luxury)
  const hasDieCut = Boolean(product.options?.hasDieCut);
  const [dieNumber, setDieNumber] = useState("");

  // 6. Quantity (Minimum order enforced)
  const baseQuantityOptions = product.options?.quantities || [product.minQty || "500 Cards"];
  const quantityOptions = [...baseQuantityOptions, "Custom"];
  const [quantity, setQuantity] = useState(quantityOptions[0]);
  const [customQuantityInput, setCustomQuantityInput] = useState("");

  const finalQuantity =
    quantity === "Custom"
      ? customQuantityInput.trim()
        ? `${customQuantityInput.trim()} Cards (Custom)`
        : "Custom Quantity"
      : quantity;

  // Other standard inquiry fields
  const [hasDesign, setHasDesign] = useState("yes");
  const [deliveryState, setDeliveryState] = useState("");
  const [stateTouched, setStateTouched] = useState(false);
  const [pinCode, setPinCode] = useState("");
  const [pinTouched, setPinTouched] = useState(false);

  const isPinValid = /^\d{6}$/.test(pinCode.trim());

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % gallery.length);
  };

  const handleValidationError = (field) => {
    if (field === "state") {
      setStateTouched(true);
      const stateEl = document.querySelector('select[name="deliveryState"]');
      if (stateEl) stateEl.focus();
    } else {
      setPinTouched(true);
      const pinEl = document.querySelector('input[name="pinCode"]');
      if (pinEl) pinEl.focus();
    }
  };

  let regularStepCounter = 1;

  return (
    <div
      id="product-configurator-form"
      className="w-full rounded-3xl bg-[#F8F9FA] border border-slate-200/80 p-5 sm:p-7 shadow-lg font-sans"
    >
      <div className="flex items-start justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-300">
              {product.code}
            </span>
            <span className="text-xs font-bold text-[#8B35F5] uppercase tracking-wider">
              {variantName}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
            {product.shortDescription}
          </p>
        </div>
      </div>

      <div className="mb-6">
        <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-slate-200/80 mb-3 shadow-inner group">
          <Image
            src={gallery[activeImageIndex] || product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover transition-all duration-300"
          />

          {/* Left / Right Navigation Arrows */}
          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous Image"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next Image"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnails Strip */}
        {gallery.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {gallery.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-14 h-11 sm:w-16 sm:h-12 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                  activeImageIndex === idx
                    ? "border-[#8B35F5] ring-2 ring-[#8B35F5]/30 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Configuration Fields */}
      <div className="space-y-5">
        {/* ========================================================= */}
        {/* BRANCH A: STANDARD & LUXURY CARDS FORM CONFIGURATION      */}
        {/* 1. Choose card finish (Matte / Velvet)                    */}
        {/* 2. Foil color (Gold, Silver, Red, Blue, Green)            */}
        {/* 3. Printing side (SS / DS)                                */}
        {/* 4. UV Emboss (Raised gloss effect - Single / Double side) */}
        {/* 5. Die Cut shape (Enter die number)                       */}
        {/* 6. Quantity (Minimum 500)                                 */}
        {/* ========================================================= */}
        {isSpecialFinishCard ? (
          <>
            {/* 1. Choose Your Card Finish */}
            {cardFinishOptions && cardFinishOptions.length > 0 && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  1. Choose Your Card Finish
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {cardFinishOptions.map((opt) => {
                    const isOptActive = cardFinish === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setCardFinish(opt)}
                        className={`py-3 px-3.5 rounded-xl text-xs sm:text-[13px] font-bold text-center transition-all flex items-center justify-center gap-2 border ${
                          isOptActive
                            ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                            : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <span>{opt}</span>
                        {isOptActive && (
                          <span className="w-4 h-4 rounded-full bg-[#8B35F5] text-white flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. Foil Color */}
            {foilColorOptions && foilColorOptions.length > 0 && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center justify-between">
                  <span>2. Foil Color</span>
                  {foilColor && (
                    <span className="text-[11px] font-bold text-[#8B35F5] capitalize">
                      Selected: {foilColor}
                    </span>
                  )}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {foilColorOptions.map((opt) => {
                    const isOptActive = foilColor === opt;
                    const swatch = FOIL_COLOR_SWATCHES[opt] || "bg-amber-400";
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFoilColor(opt)}
                        className={`py-2.5 px-3 rounded-xl text-xs sm:text-[12.5px] font-bold transition-all flex items-center justify-between gap-2 border ${
                          isOptActive
                            ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                            : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`w-3.5 h-3.5 rounded-full ${swatch} flex-shrink-0 shadow-inner`} />
                          <span className="truncate">{opt}</span>
                        </div>
                        {isOptActive && (
                          <span className="w-3.5 h-3.5 rounded-full bg-[#8B35F5] text-white flex items-center justify-center flex-shrink-0">
                            <Check className="w-2 h-2 stroke-[3]" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. Printing Side */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                3. Printing Side
              </label>
              <div className="grid grid-cols-2 gap-3">
                {printingSideOptions.map((opt) => {
                  const isOptActive = printingSide === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPrintingSide(opt)}
                      className={`py-3 px-3.5 rounded-xl text-xs sm:text-[13px] font-bold text-center transition-all flex items-center justify-center gap-2 border ${
                        isOptActive
                          ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                          : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <span>{opt}</span>
                      {isOptActive && (
                        <span className="w-4 h-4 rounded-full bg-[#8B35F5] text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. UV Emboss (Raised gloss effect) */}
            {uvEmbossOptions && uvEmbossOptions.length > 0 && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  4. UV Emboss (Raised gloss effect)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {uvEmbossOptions.map((opt) => {
                    const isOptActive = uvEmboss === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setUvEmboss(opt)}
                        className={`py-3 px-3.5 rounded-xl text-xs sm:text-[13px] font-bold text-center transition-all flex items-center justify-center gap-2 border ${
                          isOptActive
                            ? "bg-[#FF4378]/10 text-[#FF4378] border-[#FF4378] ring-2 ring-[#FF4378]/20 shadow-sm"
                            : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <span>{opt}</span>
                        {isOptActive && (
                          <span className="w-4 h-4 rounded-full bg-[#FF4378] text-white flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. Die Cut shape (Below it will come enter die number) */}
            {hasDieCut && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  5. Die Cut Shape
                </label>
                <div className="relative w-full rounded-xl overflow-hidden mb-3 border border-slate-200 bg-slate-50">
                  <Image
                    src="/die-cut-shape.png"
                    alt="Die Cut Shape Reference"
                    width={800}
                    height={500}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    value={dieNumber}
                    onChange={(e) => setDieNumber(e.target.value)}
                    placeholder="Enter Die Number (e.g. Die-27 or Custom Shape)"
                    className="w-full bg-white border border-slate-300 focus:border-[#D72CC3] rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all shadow-sm"
                  />
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Scissors className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Refer to the image above and enter your die number or custom shape preference.
                </p>
              </div>
            )}

            {/* 6. Quantity (Minimum 500 Cards) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                6. Quantity <span className="text-[11px] font-normal text-amber-700">(Minimum {product.minQty})</span>
              </label>
              <div className="relative">
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-white border-2 border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all cursor-pointer appearance-none shadow-sm"
                >
                  {quantityOptions.map((qty) => (
                    <option key={qty} value={qty} className="bg-white text-slate-900">
                      {qty === "Custom" ? "Custom (Enter Qty)" : qty}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#D72CC3] font-bold">
                  ▼
                </div>
              </div>

              {/* Custom Quantity Input Box */}
              {quantity === "Custom" && (
                <div className="mt-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Enter Custom Quantity
                  </label>
                  <input
                    type="number"
                    min="250"
                    step="250"
                    value={customQuantityInput}
                    onChange={(e) => setCustomQuantityInput(e.target.value)}
                    placeholder="e.g. 2500 or 5000"
                    className="w-full bg-white border border-slate-300 focus:border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all shadow-sm"
                  />
                </div>
              )}
            </div>
          </>
        ) : (
          /* ========================================================= */
          /* BRANCH B: REGULAR BUSINESS CARDS FORM CONFIGURATION       */
          /* Dynamic numbered steps for standard regular models        */
          /* ========================================================= */
          <>
            {/* Printing Side */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {regularStepCounter++}. Printing Side
              </label>
              <div className="grid grid-cols-2 gap-3">
                {printingSideOptions.map((opt) => {
                  const isOptActive = printingSide === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPrintingSide(opt)}
                      className={`py-3 px-3.5 rounded-xl text-xs sm:text-[13px] font-bold text-center transition-all flex items-center justify-center gap-2 border ${
                        isOptActive
                          ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                          : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <span>{opt}</span>
                      {isOptActive && (
                        <span className="w-4 h-4 rounded-full bg-[#8B35F5] text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lamination Type (Only if available for product) */}
            {laminationOptions && laminationOptions.length > 0 && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  {regularStepCounter++}. Lamination Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {laminationOptions.map((opt) => {
                    const isOptActive = lamination === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setLamination(opt)}
                        className={`py-3 px-3.5 rounded-xl text-xs sm:text-[13px] font-bold text-center transition-all flex items-center justify-center gap-2 border ${
                          isOptActive
                            ? "bg-[#F3EEFE] text-[#D72CC3] border-[#D72CC3] ring-2 ring-[#D72CC3]/20 shadow-sm"
                            : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <span>{opt}</span>
                        {isOptActive && (
                          <span className="w-4 h-4 rounded-full bg-[#D72CC3] text-white flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* UV Emboss Options (Only if available for product) */}
            {uvEmbossOptions && uvEmbossOptions.length > 0 && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  {regularStepCounter++}. Texture &amp; UV Emboss Option
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {uvEmbossOptions.map((opt) => {
                    const isOptActive = uvEmboss === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setUvEmboss(opt)}
                        className={`py-3 px-3.5 rounded-xl text-xs sm:text-[13px] font-bold text-center transition-all flex items-center justify-center gap-2 border ${
                          isOptActive
                            ? "bg-[#FF4378]/10 text-[#FF4378] border-[#FF4378] ring-2 ring-[#FF4378]/20 shadow-sm"
                            : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <span>{opt}</span>
                        {isOptActive && (
                          <span className="w-4 h-4 rounded-full bg-[#FF4378] text-white flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {regularStepCounter++}. Quantity <span className="text-[11px] font-normal text-amber-700">(Minimum {product.minQty})</span>
              </label>
              <div className="relative">
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-white border-2 border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all cursor-pointer appearance-none shadow-sm"
                >
                  {quantityOptions.map((qty) => (
                    <option key={qty} value={qty} className="bg-white text-slate-900">
                      {qty === "Custom" ? "Custom (Enter Qty)" : qty}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#D72CC3] font-bold">
                  ▼
                </div>
              </div>

              {/* Custom Quantity Input Box */}
              {quantity === "Custom" && (
                <div className="mt-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Enter Custom Quantity
                  </label>
                  <input
                    type="number"
                    min="250"
                    step="250"
                    value={customQuantityInput}
                    onChange={(e) => setCustomQuantityInput(e.target.value)}
                    placeholder="e.g. 2500 or 5000"
                    className="w-full bg-white border border-slate-300 focus:border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all shadow-sm"
                  />
                </div>
              )}
            </div>
          </>
        )}

        {/* Common Section: Do you have a design? */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            {isSpecialFinishCard ? "7" : regularStepCounter++}. Do you have a design?
          </label>
          <div className="space-y-2.5">
            <label
              onClick={() => setHasDesign("yes")}
              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                hasDesign === "yes"
                  ? "bg-[#F3EEFE] border-[#8B35F5] text-slate-900 shadow-sm"
                  : "bg-white border-slate-200/90 text-slate-700 hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name="design-option"
                checked={hasDesign === "yes"}
                onChange={() => setHasDesign("yes")}
                className="w-4 h-4 text-[#8B35F5] focus:ring-0 bg-transparent border-slate-400"
              />
              <span className="text-xs sm:text-[13px] font-semibold">Yes, I have my design ready</span>
            </label>

            <label
              onClick={() => setHasDesign("no")}
              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                hasDesign === "no"
                  ? "bg-[#F3EEFE] border-[#D72CC3] text-slate-900 shadow-sm"
                  : "bg-white border-slate-200/90 text-slate-700 hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name="design-option"
                checked={hasDesign === "no"}
                onChange={() => setHasDesign("no")}
                className="w-4 h-4 text-[#D72CC3] focus:ring-0 bg-transparent border-slate-400"
              />
              <span className="text-xs sm:text-[13px] font-semibold">No, I need design assistance</span>
            </label>
          </div>
        </div>

        {/* Common Section: Delivery State */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            {isSpecialFinishCard ? "8" : regularStepCounter++}. Delivery State
          </label>
          <div className="relative">
            <select
              name="deliveryState"
              value={deliveryState}
              onChange={(e) => {
                setDeliveryState(e.target.value);
                setStateTouched(true);
              }}
              className={`w-full bg-white border rounded-xl pl-4 pr-10 py-3 text-sm font-semibold focus:outline-none transition-all cursor-pointer appearance-none shadow-sm ${
                !deliveryState ? "text-slate-400" : "text-slate-900"
              } ${
                stateTouched && !deliveryState
                  ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-slate-300 focus:border-[#D72CC3] focus:ring-1 focus:ring-[#D72CC3]"
              }`}
            >
              <option value="" disabled className="text-slate-400">
                Select State
              </option>
              {INDIAN_STATES.map((stateName) => (
                <option key={stateName} value={stateName} className="text-slate-900 bg-white font-medium">
                  {stateName}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              ▼
            </div>
          </div>
          {stateTouched && !deliveryState && (
            <p className="text-[11px] text-red-500 mt-1.5 font-medium">
              Please select a delivery state.
            </p>
          )}
        </div>

        {/* Common Section: Delivery PIN Code */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            {isSpecialFinishCard ? "9" : regularStepCounter++}. Delivery PIN Code
          </label>
          <div className="relative">
            <input
              name="pinCode"
              type="text"
              maxLength={6}
              value={pinCode}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                setPinCode(val);
                setPinTouched(true);
              }}
              placeholder="Enter 6-digit PIN Code (e.g. 313001)"
              className={`w-full bg-white border rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all shadow-sm ${
                pinTouched && !isPinValid
                  ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  : isPinValid
                  ? "border-emerald-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  : "border-slate-300 focus:border-[#D72CC3] focus:ring-1 focus:ring-[#D72CC3]"
              }`}
            />
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              <MapPin className="w-4 h-4" />
            </div>
            {isPinValid && (
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
            )}
          </div>
          {pinTouched && !isPinValid && (
            <p className="text-[11px] text-red-500 mt-1.5 font-medium">
              Please enter a valid 6-digit Indian PIN code.
            </p>
          )}
        </div>

        {/* WhatsApp Quotation Button */}
        <div className="pt-2">
          <WhatsAppQuotation
            product={product}
            variantName={variantName}
            cardFinish={cardFinish}
            foilColor={foilColor}
            printingSide={printingSide}
            lamination={lamination}
            uvEmboss={uvEmboss}
            dieNumber={dieNumber}
            quantity={finalQuantity}
            hasDesign={hasDesign}
            deliveryState={deliveryState}
            pinCode={pinCode}
            isPinValid={isPinValid}
            onValidationError={handleValidationError}
          />
        </div>

        {/* Live Selection Summary */}
        <SelectionSummary
          product={product}
          variantName={variantName}
          cardFinish={cardFinish}
          foilColor={foilColor}
          printingSide={printingSide}
          lamination={lamination}
          uvEmboss={uvEmboss}
          dieNumber={dieNumber}
          quantity={finalQuantity}
          hasDesign={hasDesign}
          deliveryState={deliveryState}
          pinCode={pinCode}
        />
      </div>
    </div>
  );
}


