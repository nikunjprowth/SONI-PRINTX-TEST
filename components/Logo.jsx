"use client";

import Link from "next/link";
import Image from "next/image";

export default function Logo({ dark = false, centered = false, className = "", imageClassName = "" }) {
  return (
    <Link
      href="/"
      className={`inline-flex flex-col ${centered ? "items-center text-center" : "items-start text-left"} select-none group transition-transform hover:opacity-95 ${className}`}
      aria-label="Soni PrintX Homepage"
    >
      <div
        className={`relative inline-flex items-center ${
          dark ? "bg-white px-3 py-1.5 rounded-md shadow-sm" : ""
        }`}
      >
        <Image
          src="/images/soni-printx-logo.jpg"
          alt="Soni PrintX"
          width={220}
          height={32}
          loading="eager"
          className={`h-5 sm:h-6 md:h-[28px] lg:h-[30px] w-auto object-contain ${imageClassName}`}
        />
      </div>

      <span
        className={`text-[7.5px] sm:text-[8px] lg:text-[8.5px] font-medium leading-tight mt-0.5 tracking-tight ${
          dark ? "text-[#F3EEFE]/80" : "text-slate-600"
        }`}
      >
        Printing | Packaging | Labeling | Advertising
      </span>
    </Link>
  );
}
