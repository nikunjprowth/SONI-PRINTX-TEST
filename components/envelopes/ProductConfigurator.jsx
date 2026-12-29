"use client";

import { useState } from "react";
import Image from "next/image";
import {
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Check,
  MapPin,
} from "lucide-react";
import WhatsAppQuotation from "./WhatsAppQuotation";
import SelectionSummary from "./SelectionSummary";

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

export default function ProductConfigurator({
  product,
  sizes = [],
  paperGSM = [],
  windowCutOptions = [],
  quantities = [],
}) {
  // Empty State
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
          Select a product from the left to configure your quotation.
        </p>
      </div>
    );
  }

  return (
    <ConfiguratorForm
      key={product.code}
      product={product}
      sizes={sizes}
      paperGSM={paperGSM}
      windowCutOptions={windowCutOptions}
      quantities={quantities}
    />
  );
}

function ConfiguratorForm({
  product,
  sizes = [],
  paperGSM = [],
  windowCutOptions = [],
  quantities = [],
}) {
  const gallery = product.gallery || [product.image];
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Step 1: Envelope Size (Default 9x4)
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [customDimensions, setCustomDimensions] = useState("");

  // Step 2: Paper GSM (Default 90 GSM)
  const [selectedGSM, setSelectedGSM] = useState(paperGSM[1] || paperGSM[0]);

  // Step 3: Window Cut (Default Without Window)
  const [selectedWindowCut, setSelectedWindowCut] = useState(windowCutOptions[0]);

  // Step 4: Quantity (Default 1000)
  const [selectedQuantity, setSelectedQuantity] = useState(quantities[0] || 1000);
  const [customQuantityInput, setCustomQuantityInput] = useState("");

  // Delivery & Design Fields
  const [hasDesign, setHasDesign] = useState("yes");
  const [deliveryState, setDeliveryState] = useState("");
  const [stateTouched, setStateTouched] = useState(false);
  const [pinCode, setPinCode] = useState("");
  const [pinTouched, setPinTouched] = useState(false);

  const isPinValid = /^\d{6}$/.test(pinCode.trim());

  const handleSelectSize = (sz) => {
    setSelectedSize(sz);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % gallery.length);
  };

  const displaySize = selectedSize?.isCustom
    ? customDimensions.trim()
      ? `Custom (${customDimensions.trim()})`
      : "Custom Size"
    : `${selectedSize?.name || "9 × 4"} (${selectedSize?.dimensions || "229 × 102 mm"})`;

  const finalQuantity =
    selectedQuantity === "Custom"
      ? customQuantityInput.trim()
        ? `${customQuantityInput.trim()} Pieces (Custom)`
        : "Custom Quantity"
      : selectedQuantity;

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

  return (
    <div
      id="product-configurator-form"
      className="w-full rounded-3xl bg-[#F8F9FA] border border-slate-200/80 p-5 sm:p-7 shadow-lg font-sans"
    >
      {/* Top Header: Code Badge + Title */}
      <div className="flex items-start justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-300">
              {product.code}
            </span>
            <span className="text-xs font-bold text-[#8B35F5] uppercase tracking-wider">
              Envelope Printing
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

      {/* Product Image Gallery Preview with Navigation */}
      <div className="mb-6">
        <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-slate-200/80 mb-3 shadow-inner group">
          <Image
            src={gallery[activeImageIndex] || product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover transition-all duration-300"
          />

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

      {/* Form Fields */}
      <div className="space-y-5">
        {/* 1. Envelope Size (3-3-2 format with generous spacing, NO images inside buttons) */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            1. Envelope Size
          </label>
          <div className="space-y-2.5">
            {/* Row 1: 3 items (9x4, 10.75x4.75, 9.70x4.20) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
              {sizes.slice(0, 3).map((sz) => {
                const isSelected = selectedSize?.id === sz.id;
                return (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => handleSelectSize(sz)}
                    className={`py-3 px-2 rounded-xl text-xs font-bold text-center transition-all flex flex-col items-center justify-center gap-0.5 border cursor-pointer min-h-[64px] ${
                      isSelected
                        ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                        : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1 flex-wrap">
                      <span>{sz.name}</span>
                      {isSelected && (
                        <span className="w-3.5 h-3.5 rounded-full bg-[#8B35F5] text-white flex items-center justify-center flex-shrink-0">
                          <Check className="w-2 h-2 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 font-normal leading-tight">
                      ({sz.dimensions})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Row 2: 3 items (5x7, 6x8, 8.60x10.60) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
              {sizes.slice(3, 6).map((sz) => {
                const isSelected = selectedSize?.id === sz.id;
                return (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => handleSelectSize(sz)}
                    className={`py-3 px-2 rounded-xl text-xs font-bold text-center transition-all flex flex-col items-center justify-center gap-0.5 border cursor-pointer min-h-[64px] ${
                      isSelected
                        ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                        : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1 flex-wrap">
                      <span>{sz.name}</span>
                      {isSelected && (
                        <span className="w-3.5 h-3.5 rounded-full bg-[#8B35F5] text-white flex items-center justify-center flex-shrink-0">
                          <Check className="w-2 h-2 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 font-normal leading-tight">
                      ({sz.dimensions})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Row 3: 2 items (9.40x12.40, Custom Size) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              {sizes.slice(6, 8).map((sz) => {
                const isSelected = selectedSize?.id === sz.id;
                return (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => handleSelectSize(sz)}
                    className={`py-3 px-3 rounded-xl text-xs font-bold text-center transition-all flex flex-col items-center justify-center gap-0.5 border cursor-pointer min-h-[64px] ${
                      isSelected
                        ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                        : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1.5 flex-wrap">
                      <span>{sz.name}</span>
                      {isSelected && (
                        <span className="w-3.5 h-3.5 rounded-full bg-[#8B35F5] text-white flex items-center justify-center flex-shrink-0">
                          <Check className="w-2 h-2 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 font-normal leading-tight">
                      ({sz.dimensions})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Single Custom Dimension Input Box */}
          {selectedSize?.isCustom && (
            <div className="mt-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Enter Custom Dimensions
              </label>
              <input
                type="text"
                value={customDimensions}
                onChange={(e) => setCustomDimensions(e.target.value)}
                placeholder="e.g. 7.5 × 4.5 in or 210 × 110 mm"
                className="w-full bg-white border border-slate-300 focus:border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all shadow-sm"
              />
            </div>
          )}
        </div>

        {/* 2. Paper GSM */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            2. Paper GSM
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {paperGSM.map((gsm) => {
              const isSelected = selectedGSM?.id === gsm.id;
              return (
                <button
                  key={gsm.id}
                  type="button"
                  onClick={() => setSelectedGSM(gsm)}
                  className={`py-3 px-2.5 sm:px-3.5 rounded-xl text-xs sm:text-[13px] font-bold text-center transition-all flex items-center justify-center gap-1.5 sm:gap-2 border cursor-pointer ${
                    isSelected
                      ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex flex-col items-center leading-tight">
                    <span>{gsm.label}</span>
                    {gsm.badge && (
                      <span className="text-[10px] font-normal mt-0.5 text-slate-500">
                        ({gsm.badge})
                      </span>
                    )}
                  </div>
                  {isSelected && (
                    <span className="w-4 h-4 rounded-full bg-[#8B35F5] text-white flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Window Cut (Optional) */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            3. Window Cut (Optional)
          </label>
          <div className="grid grid-cols-2 gap-3">
            {windowCutOptions.map((opt) => {
              const isSelected = selectedWindowCut?.id === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedWindowCut(opt)}
                  className={`py-3 px-3.5 rounded-xl text-xs sm:text-[13px] font-bold text-center transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                    isSelected
                      ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && (
                    <span className="w-4 h-4 rounded-full bg-[#8B35F5] text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Quantity */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            4. Quantity{" "}
            <span className="text-[11px] font-normal text-amber-700">
              (Minimum 1,000 Pieces)
            </span>
          </label>
          <div className="relative">
            <select
              value={selectedQuantity}
              onChange={(e) => {
                const val = e.target.value === "Custom" ? "Custom" : Number(e.target.value);
                setSelectedQuantity(val);
              }}
              className="w-full bg-white border-2 border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all cursor-pointer appearance-none shadow-sm"
            >
              {quantities.map((qty) => (
                <option key={qty} value={qty} className="bg-white text-slate-900">
                  {typeof qty === "number" ? `${qty.toLocaleString()} Pieces` : `${qty} (Enter Qty)`}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#D72CC3] font-bold">
              ▼
            </div>
          </div>

          {/* Custom Quantity Input Box */}
          {selectedQuantity === "Custom" && (
            <div className="mt-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Enter Custom Quantity
              </label>
              <input
                type="number"
                min="500"
                step="500"
                value={customQuantityInput}
                onChange={(e) => setCustomQuantityInput(e.target.value)}
                placeholder="e.g. 7500 or 10000"
                className="w-full bg-white border border-slate-300 focus:border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all shadow-sm"
              />
            </div>
          )}
        </div>

        {/* 5. Do you have a design? */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            5. Do you have a design?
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
                name="envelope-design-option"
                checked={hasDesign === "yes"}
                onChange={() => setHasDesign("yes")}
                className="w-4 h-4 text-[#8B35F5] focus:ring-0 bg-transparent border-slate-400"
              />
              <span className="text-xs sm:text-[13px] font-semibold">
                Yes, I have my design ready
              </span>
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
                name="envelope-design-option"
                checked={hasDesign === "no"}
                onChange={() => setHasDesign("no")}
                className="w-4 h-4 text-[#D72CC3] focus:ring-0 bg-transparent border-slate-400"
              />
              <span className="text-xs sm:text-[13px] font-semibold">
                No, I need design assistance
              </span>
            </label>
          </div>
        </div>

        {/* 6. Delivery State */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            6. Delivery State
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

        {/* 7. Delivery PIN Code */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            7. Delivery PIN Code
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
            size={displaySize}
            paperGSM={selectedGSM}
            windowCut={selectedWindowCut}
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
          category="ENVELOPE PRINTING"
          size={displaySize}
          paperGSM={selectedGSM}
          windowCut={selectedWindowCut}
          quantity={finalQuantity}
          hasDesign={hasDesign}
          deliveryState={deliveryState}
          pinCode={pinCode}
        />
      </div>
    </div>
  );
}
