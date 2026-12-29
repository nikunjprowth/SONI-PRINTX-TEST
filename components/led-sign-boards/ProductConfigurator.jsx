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

function SizeButtonGrid({ options = [], selectedId, onSelect }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      {options.map((opt) => {
        const isSelected = selectedId === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelect(opt)}
            className={`py-3 px-3 rounded-xl text-center transition-all flex items-center justify-center gap-1.5 border cursor-pointer min-h-[54px] ${
              isSelected
                ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <span className="text-xs sm:text-[13px] font-bold">
              {opt.name || opt.label}
            </span>
            {isSelected && (
              <span className="w-3.5 h-3.5 rounded-full bg-[#8B35F5] text-white flex items-center justify-center flex-shrink-0">
                <Check className="w-2 h-2 stroke-[3]" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default function ProductConfigurator({
  product,
  acrylicConfig = {},
  lollipopConfig = {},
}) {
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
          Select between Acrylic LED Letter Board, Lollipop Boards, or Square Lollipop Board to configure your quotation.
        </p>
      </div>
    );
  }

  return (
    <ConfiguratorForm
      key={product.code}
      product={product}
      acrylicConfig={acrylicConfig}
      lollipopConfig={lollipopConfig}
    />
  );
}

function ConfiguratorForm({
  product,
  acrylicConfig = {},
  lollipopConfig = {},
}) {
  const isLollipop = product.code === "LD002" || product.code === "LD003";

  const gallery = product.gallery || [product.image];
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Size selection shared identically across LD002 (Lollipop Boards) & LD003 (Square Lollipop Board)
  const lollipopSizes = lollipopConfig.sizes || [];
  const [selectedSize, setSelectedSize] = useState(
    lollipopSizes[1] || lollipopSizes[0]
  );

  // Requirement / Details (Optional textarea for all 3 products)
  const [requirementDetails, setRequirementDetails] = useState("");

  // Shared Quantity State (Magenta Dropdown + Custom Option)
  const quantities =
    (isLollipop ? lollipopConfig.quantities : acrylicConfig.quantities) || [
      1,
      2,
      5,
      10,
      "Custom",
    ];
  const [selectedQuantity, setSelectedQuantity] = useState(quantities[0] || 1);
  const [customQuantityInput, setCustomQuantityInput] = useState("");

  // Standard Common Delivery & Design Fields (identical across all 9 services)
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

  const displaySize = isLollipop ? selectedSize?.name || "18 × 18 Inch" : null;

  const trimmedCustomQty = customQuantityInput.trim();
  const finalQuantity =
    selectedQuantity === "Custom"
      ? trimmedCustomQty
        ? `${trimmedCustomQty} ${Number(trimmedCustomQty) === 1 ? "Piece" : "Pieces"} (Custom)`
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

  let stepCounter = 1;

  return (
    <div
      id="product-configurator-form"
      className="w-full rounded-3xl bg-[#F8F9FA] border border-slate-200/80 p-5 sm:p-7 shadow-lg font-sans"
    >
      {/* Top Header: Code Badge + Title */}
      <div className="flex items-start justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-300">
              {product.code}
            </span>
            <span className="text-xs font-bold text-[#8B35F5] uppercase tracking-wider">
              {product.badge}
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

      {/* Form Controls */}
      <div className="space-y-5">
        {/* Size Selector (Shared identically across LD002 Lollipop Boards & LD003 Square Lollipop Board) */}
        {isLollipop && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              {stepCounter++}. Size (Select One)
            </label>
            <SizeButtonGrid
              options={lollipopSizes}
              selectedId={selectedSize?.id}
              onSelect={setSelectedSize}
            />
          </div>
        )}

        {/* Your Requirement / Details (Optional) */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            {stepCounter++}. Your Requirement / Details{" "}
            <span className="text-[11px] font-normal text-slate-400 lowercase">
              (optional)
            </span>
          </label>
          <textarea
            rows={4}
            value={requirementDetails}
            onChange={(e) => setRequirementDetails(e.target.value)}
            placeholder={
              product.requirementPlaceholder ||
              "Enter your board text, material, design, installation or any specific requirement..."
            }
            className="w-full bg-white border border-slate-300 focus:border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all shadow-sm resize-y min-h-[104px]"
          />
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            {stepCounter++}. Quantity{" "}
            <span className="text-[11px] font-normal text-amber-700">
              (Minimum 1 Piece)
            </span>
          </label>
          <div className="relative">
            <select
              value={selectedQuantity}
              onChange={(e) => {
                const val =
                  e.target.value === "Custom" ? "Custom" : Number(e.target.value);
                setSelectedQuantity(val);
              }}
              className="w-full bg-white border-2 border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all cursor-pointer appearance-none shadow-sm"
            >
              {quantities.map((qty) => (
                <option key={qty} value={qty} className="bg-white text-slate-900">
                  {typeof qty === "number"
                    ? `${qty.toLocaleString()} ${qty === 1 ? "Piece" : "Pieces"}`
                    : `${qty} (Enter Qty)`}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#D72CC3] font-bold">
              ▼
            </div>
          </div>

          {selectedQuantity === "Custom" && (
            <div className="mt-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Enter Custom Quantity
              </label>
              <input
                type="number"
                min="1"
                step="1"
                value={customQuantityInput}
                onChange={(e) => setCustomQuantityInput(e.target.value)}
                placeholder="e.g. 3 or 15"
                className="w-full bg-white border border-slate-300 focus:border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all shadow-sm"
              />
            </div>
          )}
        </div>

        {/* Do you have a design? (Identical across all 9 services) */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            {stepCounter++}. Do you have a design?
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
                name="led-design-option"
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
                name="led-design-option"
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

        {/* Delivery State */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            {stepCounter++}. Delivery State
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
                <option
                  key={stateName}
                  value={stateName}
                  className="text-slate-900 bg-white font-medium"
                >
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

        {/* Delivery PIN Code */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            {stepCounter++}. Delivery PIN Code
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

        {/* WhatsApp Quotation Button (COMES FIRST) */}
        <div className="pt-2">
          <WhatsAppQuotation
            product={product}
            size={displaySize}
            requirementDetails={requirementDetails}
            quantity={finalQuantity}
            hasDesign={hasDesign}
            deliveryState={deliveryState}
            pinCode={pinCode}
            isPinValid={isPinValid}
            onValidationError={handleValidationError}
          />
        </div>

        {/* Live Selection Summary (COMES SECOND, BELOW BUTTON) */}
        <SelectionSummary
          product={product}
          category="LED SIGN BOARDS"
          size={displaySize}
          requirementDetails={requirementDetails}
          quantity={finalQuantity}
          hasDesign={hasDesign}
          deliveryState={deliveryState}
          pinCode={pinCode}
        />
      </div>
    </div>
  );
}
