"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 448 512">
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}

const formatOptionWithSublabel = (opt, fallback) => {
  if (!opt) return fallback;
  return opt.sublabel ? `${opt.label} ${opt.sublabel}` : opt.label;
};

export default function WhatsAppQuotation({
  product,
  size,
  flexMaterial,
  standType,
  baseSheet,
  printing,
  quantity,
  hasDesign,
  deliveryState,
  pinCode,
  isPinValid,
  onValidationError,
}) {
  const [isSent, setIsSent] = useState(false);

  const handleSendQuotation = (e) => {
    e.preventDefault();

    if (!deliveryState) {
      if (onValidationError) onValidationError("state");
      return;
    }

    if (!isPinValid) {
      if (onValidationError) onValidationError("pin");
      return;
    }

    const designText =
      hasDesign === "yes"
        ? "Yes, I have my design ready"
        : "No, I need design assistance from Soni PrintX";

    const formattedQty =
      typeof quantity === "number"
        ? `${quantity.toLocaleString()} ${quantity === 1 ? "Piece" : "Pieces"}`
        : quantity;

    const messageLines = [
      `*New Standees & Display Quotation Request via Soni PrintX Website*`,
      ``,
      `*Product Code:* ${product.code}`,
      `*Product:* ${product.name}`,
      `*Type:* ${product.badge || product.productType}`,
      `*Size:* ${size}`,
    ];

    if (product.code === "SD001") {
      messageLines.push(
        `*Flex Material:* ${formatOptionWithSublabel(flexMaterial, "Star Flex")}`
      );
    } else if (product.code === "SD002") {
      messageLines.push(
        `*Stand Type:* ${formatOptionWithSublabel(standType, "With Print Stand (Print on Sunboard)")}`,
        `*Base Sheet:* ${formatOptionWithSublabel(baseSheet, "5 mm Sunboard")}`
      );
    } else if (product.code === "SD003") {
      messageLines.push(
        `*Flex Material:* ${formatOptionWithSublabel(flexMaterial, "Star Flex")}`,
        `*Printing:* ${formatOptionWithSublabel(printing, "Double Side Print (Flex Both Sides)")}`
      );
    }

    messageLines.push(
      `*Quantity:* ${formattedQty}`,
      `*Design Preference:* ${designText}`,
      `*Delivery State:* ${deliveryState}`,
      `*Delivery PIN Code:* ${pinCode}`,
      ``,
      `Hi Soni PrintX, please share the official price quote, sample mockups, and dispatch timeline for this ${product.name.toLowerCase()} order.`
    );

    const fullMessage = messageLines.join("\n");
    const encodedUrl = `https://wa.me/919694859063?text=${encodeURIComponent(fullMessage)}`;

    setIsSent(true);
    setTimeout(() => {
      window.open(encodedUrl, "_blank");
      setTimeout(() => setIsSent(false), 2500);
    }, 400);
  };

  return (
    <button
      type="button"
      onClick={handleSendQuotation}
      className={`group w-full py-4 px-6 rounded-2xl font-bold uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-3 transition-all duration-300 shadow-xl cursor-pointer ${
        isSent
          ? "bg-emerald-600 text-white shadow-emerald-900/40"
          : "bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 hover:text-black shadow-[0_4px_25px_rgba(37,211,102,0.35)] hover:shadow-[0_6px_30px_rgba(37,211,102,0.5)] hover:-translate-y-0.5 active:translate-y-0"
      }`}
    >
      {isSent ? (
        <>
          <CheckCircle2 className="w-5 h-5 text-white" />
          <span>Opening WhatsApp...</span>
        </>
      ) : (
        <>
          <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
          <span>GET QUOTATION ON WHATSAPP</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </>
      )}
    </button>
  );
}
