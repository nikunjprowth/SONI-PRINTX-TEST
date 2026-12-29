"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumbs({ currentTitle = "Flyers / Posters / Pamphlets" }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm text-slate-500 mb-6 font-sans select-none overflow-x-auto whitespace-nowrap py-1"
    >
      <Link
        href="/"
        className="flex items-center hover:text-[#8B35F5] transition-colors focus:outline-none"
      >
        <Home className="w-3.5 h-3.5 mr-1" />
        <span>Home</span>
      </Link>

      <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />

      <Link
        href="/#services"
        className="hover:text-[#8B35F5] transition-colors focus:outline-none"
      >
        Our Services
      </Link>

      <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />

      <span className="font-semibold text-slate-800">{currentTitle}</span>
    </nav>
  );
}
