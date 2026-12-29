"use client";

import Image from "next/image";

export default function CategoryBanner({ category }) {
  return (
    <div className="w-full mb-6 sm:mb-8 font-sans">
      <div className="relative w-full h-[180px] sm:h-[230px] md:h-[270px] lg:h-[300px] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-xl group">
        <Image
          src={category?.bannerImage || "/images/catalogues/hero-banner.jpg"}
          alt={category?.title || "Catalogue & Brochure Banner"}
          fill
          preload
          sizes="(max-width: 1536px) 100vw, 1400px"
          className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-slate-950/60 pointer-events-none" />

        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 text-center z-10 pointer-events-none">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[52px] font-black tracking-tight leading-[1.2] animated-gradient-heading drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            {category?.title || "Catalogue & Brochure"}
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-slate-200/90 max-w-xl mx-auto mt-2 font-normal drop-shadow">
            {category?.subtitle ||
              "Professional Printing for Company Profiles, Product Catalogues & Brochures"}
          </p>
        </div>
      </div>
    </div>
  );
}
