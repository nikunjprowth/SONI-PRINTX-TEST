"use client";

import { useState } from "react";
import { Check, MapPin, X } from "lucide-react";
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
  selectedProducts = [],
  onRemoveProduct,
}) {
  const [requirementDetails, setRequirementDetails] = useState("");
  const [hasDesign, setHasDesign] = useState("yes");
  const [deliveryState, setDeliveryState] = useState("");
  const [stateTouched, setStateTouched] = useState(false);
  const [pinCode, setPinCode] = useState("");
  const [pinTouched, setPinTouched] = useState(false);
  const [productsTouched, setProductsTouched] = useState(false);

  const isPinValid = /^\d{6}$/.test(pinCode.trim());
  const showProductsError = productsTouched && selectedProducts.length === 0;

  const handleValidationError = (field) => {
    if (field === "products") {
      setProductsTouched(true);
      if (typeof window !== "undefined" && window.innerWidth < 1024) {
        const productsEl = document.getElementById("bundle-products-section");
        if (productsEl) {
          productsEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    } else if (field === "state") {
      setStateTouched(true);
      const stateEl = document.querySelector('select[name="deliveryState"]');
      if (stateEl) stateEl.focus();
    } else if (field === "pin") {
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
      {/* Top Header */}
      <div className="flex items-start justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-300">
              BUNDLE
            </span>
            <span className="text-xs font-bold text-[#8B35F5] uppercase tracking-wider">
              Customized Products
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">
            Your Custom Bundle
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Select one or more products from the catalog to request a combined quotation.
          </p>
        </div>
      </div>

      {/* Selected Bundle Products Pill Chips */}
      <div className="mb-5">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
          Selected Products ({selectedProducts.length})
        </label>

        {selectedProducts.length > 0 ? (
          <div className="flex flex-wrap gap-2 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            {selectedProducts.map((item) => (
              <span
                key={item.code}
                className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full text-xs font-bold bg-[#F3EEFE] text-[#8B35F5] border border-[#8B35F5]/25"
              >
                <span>{item.name}</span>
                <button
                  type="button"
                  onClick={() => onRemoveProduct(item.code)}
                  aria-label={`Remove ${item.name} from bundle`}
                  className="w-4 h-4 rounded-full hover:bg-[#8B35F5] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        ) : (
          <div
            className={`rounded-2xl border border-dashed p-3.5 text-xs leading-relaxed transition-all ${
              showProductsError
                ? "bg-red-50/70 border-red-400 text-red-600 font-semibold"
                : "bg-white border-slate-300 text-slate-400 font-medium"
            }`}
          >
            {showProductsError
              ? "Please select at least one product from the list to create your bundle."
              : "No products selected yet. Click products on the left to add them to your bundle."}
          </div>
        )}
      </div>

      {/* Form Controls */}
      <div className="space-y-5">
        {/* 1. Your Requirement / Details (Optional) */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            1. Your Requirement / Details{" "}
            <span className="text-[11px] font-normal text-slate-400 lowercase">
              (optional)
            </span>
          </label>
          <textarea
            rows={4}
            value={requirementDetails}
            onChange={(e) => setRequirementDetails(e.target.value)}
            placeholder="Enter your bundle details here (e.g. quantity per item, sizes, colors, logo printing, text to be printed, etc.)..."
            className="w-full bg-white border border-slate-300 focus:border-[#D72CC3] rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#D72CC3] transition-all shadow-sm resize-y min-h-[104px]"
          />
        </div>

        {/* 2. Do you have a design? */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            2. Do you have a design?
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
                name="customized-design-option"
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
                name="customized-design-option"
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

        {/* 3. Delivery State */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            3. Delivery State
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

        {/* 4. Delivery PIN Code */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            4. Delivery PIN Code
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
            selectedProducts={selectedProducts}
            requirementDetails={requirementDetails}
            hasDesign={hasDesign}
            deliveryState={deliveryState}
            pinCode={pinCode}
            isPinValid={isPinValid}
            onValidationError={handleValidationError}
          />
        </div>

        {/* Live Selection Summary */}
        <SelectionSummary
          selectedProducts={selectedProducts}
          category="CUSTOMIZED PRODUCTS"
          requirementDetails={requirementDetails}
          hasDesign={hasDesign}
          deliveryState={deliveryState}
          pinCode={pinCode}
        />
      </div>
    </div>
  );
}
