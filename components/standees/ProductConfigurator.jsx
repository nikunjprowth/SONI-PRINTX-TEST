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

function OptionButtonGrid({ options = [], selectedId, onSelect, colsClass = "grid-cols-2" }) {
  return (
    <div className={`grid ${colsClass} gap-2.5`}>
      {options.map((opt) => {
        const isSelected = selectedId === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelect(opt)}
            className={`py-3 px-3 rounded-xl text-center transition-all flex flex-col items-center justify-center gap-1 border cursor-pointer min-h-[58px] ${
              isSelected
                ? "bg-[#F3EEFE] text-[#8B35F5] border-[#8B35F5] ring-2 ring-[#8B35F5]/20 shadow-sm"
                : "bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-center justify-center gap-1.5 flex-wrap">
              <span className="text-xs sm:text-[13px] font-bold">
                {opt.name || opt.label}
              </span>
              {isSelected && (
                <span className="w-3.5 h-3.5 rounded-full bg-[#8B35F5] text-white flex items-center justify-center flex-shrink-0">
                  <Check className="w-2 h-2 stroke-[3]" />
                </span>
              )}
            </div>
            {opt.sublabel && (
              <span className="text-[10px] text-slate-500 font-normal leading-tight">
                {opt.sublabel}
              </span>
            )}
            {opt.isCustom && (
              <span className="text-[10px] text-slate-400 font-normal leading-tight">
                (Enter Size)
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
  rollupConfig = {},
  hizalConfig = {},
  ironStandeeConfig = {},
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
          Select between Roll-up Standee, Hizal Stand with Sunboard, or Iron Standee Flex Board to configure your quotation.
        </p>
      </div>
    );
  }

  return (
    <ConfiguratorForm
      key={product.code}
      product={product}
      rollupConfig={rollupConfig}
      hizalConfig={hizalConfig}
      ironStandeeConfig={ironStandeeConfig}
    />
  );
}

function ConfiguratorForm({
  product,
  rollupConfig = {},
  hizalConfig = {},
  ironStandeeConfig = {},
}) {
  const isRollup = product.code === "SD001";
  const isHizal = product.code === "SD002";
  const isIron = product.code === "SD003";

  const gallery = product.gallery || [product.image];
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // --- SD001: Roll-up Standee States ---
  const rollupSizes = rollupConfig.sizes || [];
  const rollupMaterials = rollupConfig.flexMaterials || [];
  const rollupQuantities = rollupConfig.quantities || [1, 2, 5, 10, "Custom"];

  const [selectedRollupSize, setSelectedRollupSize] = useState(
    rollupSizes[2] || rollupSizes[0]
  );
  const [selectedRollupMaterial, setSelectedRollupMaterial] = useState(
    rollupMaterials[1] || rollupMaterials[0]
  );

  // --- SD002: Hizal Stand with Sunboard States ---
  const hizalSizes = hizalConfig.sizes || [];
  const hizalStandTypes = hizalConfig.standTypes || [];
  const hizalBaseSheets = hizalConfig.baseSheets || [];
  const hizalQuantities = hizalConfig.quantities || [1, 2, 5, 10, "Custom"];

  const [selectedHizalSize, setSelectedHizalSize] = useState(hizalSizes[0]);
  const [customHizalDimensions, setCustomHizalDimensions] = useState("");
  const [selectedStandType, setSelectedStandType] = useState(
    hizalStandTypes[1] || hizalStandTypes[0]
  );
  const [selectedBaseSheet, setSelectedBaseSheet] = useState(
    hizalBaseSheets[1] || hizalBaseSheets[0]
  );

  // --- SD003: Iron Standee Flex Board States ---
  const ironSizes = ironStandeeConfig.sizes || [];
  const ironMaterials = ironStandeeConfig.flexMaterials || [];
  const ironPrintings = ironStandeeConfig.printingOptions || [];
  const ironQuantities = ironStandeeConfig.quantities || [1, 2, 5, 10, "Custom"];

  const [selectedIronSize, setSelectedIronSize] = useState(
    ironSizes[1] || ironSizes[0]
  );
  const [selectedIronMaterial, setSelectedIronMaterial] = useState(
    ironMaterials[1] || ironMaterials[0]
  );
  const [selectedIronPrinting, setSelectedIronPrinting] = useState(
    ironPrintings[1] || ironPrintings[0]
  );

  // --- Shared Quantity State ---
  const activeQuantities = isRollup
    ? rollupQuantities
    : isHizal
    ? hizalQuantities
    : ironQuantities;

  const [selectedQuantity, setSelectedQuantity] = useState(activeQuantities[0] || 1);
  const [customQuantityInput, setCustomQuantityInput] = useState("");

  // Delivery & Design Fields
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

  const displaySize = isRollup
    ? selectedRollupSize?.name || "6 × 3 ft"
    : isHizal
    ? selectedHizalSize?.isCustom
      ? customHizalDimensions.trim()
        ? `Custom (${customHizalDimensions.trim()})`
        : "Custom Size"
      : selectedHizalSize?.name || "4 × 3 ft"
    : selectedIronSize?.name || "4 × 3 ft";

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
        {isRollup && (
          /* ================= SD001: ROLL-UP STANDEE FIELDS ================= */
          <>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {stepCounter++}. Size (Select One)
              </label>
              <OptionButtonGrid
                options={rollupSizes}
                selectedId={selectedRollupSize?.id}
                onSelect={setSelectedRollupSize}
                colsClass="grid-cols-3"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {stepCounter++}. Flex Material (Select One)
              </label>
              <OptionButtonGrid
                options={rollupMaterials}
                selectedId={selectedRollupMaterial?.id}
                onSelect={setSelectedRollupMaterial}
                colsClass="grid-cols-2"
              />
            </div>
          </>
        )}

        {isHizal && (
          /* ================= SD002: HIZAL STAND WITH SUNBOARD FIELDS ================= */
          <>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {stepCounter++}. Size (Select One)
              </label>
              <OptionButtonGrid
                options={hizalSizes}
                selectedId={selectedHizalSize?.id}
                onSelect={setSelectedHizalSize}
                colsClass="grid-cols-2"
              />

              {selectedHizalSize?.isCustom && (
                <div className="mt-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Enter Custom Dimensions
                  </label>
                  <input
                    type="text"
                    value={customHizalDimensions}
                    onChange={(e) => setCustomHizalDimensions(e.target.value)}
                    placeholder="e.g. 3 × 2 ft or 36 × 24 in"
                    className="w-full bg-white border border-slate-300 focus:border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all shadow-sm"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {stepCounter++}. Stand Type (Select One)
              </label>
              <OptionButtonGrid
                options={hizalStandTypes}
                selectedId={selectedStandType?.id}
                onSelect={setSelectedStandType}
                colsClass="grid-cols-1 sm:grid-cols-2"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {stepCounter++}. Base Sheet (Sunboard Thickness)
              </label>
              <OptionButtonGrid
                options={hizalBaseSheets}
                selectedId={selectedBaseSheet?.id}
                onSelect={setSelectedBaseSheet}
                colsClass="grid-cols-1 sm:grid-cols-2"
              />
            </div>
          </>
        )}

        {isIron && (
          /* ================= SD003: IRON STANDEE FLEX BOARD FIELDS ================= */
          <>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {stepCounter++}. Size (Select One)
              </label>
              <OptionButtonGrid
                options={ironSizes}
                selectedId={selectedIronSize?.id}
                onSelect={setSelectedIronSize}
                colsClass="grid-cols-2 sm:grid-cols-4"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {stepCounter++}. Flex Material (Select One)
              </label>
              <OptionButtonGrid
                options={ironMaterials}
                selectedId={selectedIronMaterial?.id}
                onSelect={setSelectedIronMaterial}
                colsClass="grid-cols-2"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                {stepCounter++}. Printing (Select One)
              </label>
              <OptionButtonGrid
                options={ironPrintings}
                selectedId={selectedIronPrinting?.id}
                onSelect={setSelectedIronPrinting}
                colsClass="grid-cols-1 sm:grid-cols-2"
              />
            </div>
          </>
        )}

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
              {activeQuantities.map((qty) => (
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
                placeholder="e.g. 15 or 25"
                className="w-full bg-white border border-slate-300 focus:border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all shadow-sm"
              />
            </div>
          )}
        </div>

        {/* Do you have a design? */}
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
                name="standees-design-option"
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
                name="standees-design-option"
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
            flexMaterial={isRollup ? selectedRollupMaterial : selectedIronMaterial}
            standType={selectedStandType}
            baseSheet={selectedBaseSheet}
            printing={selectedIronPrinting}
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
          category="STANDEES & DISPLAY"
          size={displaySize}
          flexMaterial={isRollup ? selectedRollupMaterial : selectedIronMaterial}
          standType={selectedStandType}
          baseSheet={selectedBaseSheet}
          printing={selectedIronPrinting}
          quantity={finalQuantity}
          hasDesign={hasDesign}
          deliveryState={deliveryState}
          pinCode={pinCode}
        />
      </div>
    </div>
  );
}
