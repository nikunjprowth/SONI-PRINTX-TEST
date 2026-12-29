"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "./Logo";

function FacebookIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function YoutubeIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 576 512">
      <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
    </svg>
  );
}

function MenuIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M3 13h18c0.552 0 1-0.448 1-1s-0.448-1-1-1h-18c-0.552 0-1 0.448-1 1s0.448 1 1 1zM3 7h18c0.552 0 1-0.448 1-1s-0.448-1-1-1h-18c-0.552 0-1 0.448-1 1s0.448 1 1 1zM3 19h18c0.552 0 1-0.448 1-1s-0.448-1-1-1h-18c-0.552 0-1 0.448-1 1s0.448 1 1 1z" />
    </svg>
  );
}

function CloseIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M18 6L6 18M6 6L18 18" />
    </svg>
  );
}

function PlusIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function MinusIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}


const servicesMegaMenu = [
  {
    id: "business-cards",
    title: "BUSINESS CARDS",
    href: "/services/business-cards",
    items: [
      { name: "Regular Cards", href: "/services/business-cards?variant=regular" },
      { name: "Standard Cards", href: "/services/business-cards?variant=standard" },
      { name: "Luxury Cards", href: "/services/business-cards?variant=luxury" },
    ],
  },
  {
    id: "sticker-printing",
    title: "STICKER PRINTING",
    href: "/services/sticker-printing",
    items: [
      { name: "Laminated & Gloss", href: "/services/sticker-printing" },
      { name: "PVC Vinyl Waterproof", href: "/services/sticker-printing" },
      { name: "Metallic & Golden", href: "/services/sticker-printing" },
    ],
  },
  {
    id: "document-files",
    title: "FILES / DR FILES",
    href: "/services/document-files",
    items: [
      { name: "PVC Document Files", href: "/services/document-files" },
      { name: "SBS Presentation Files", href: "/services/document-files" },
      { name: "Doctor Folders", href: "/services/document-files" },
    ],
  },
  {
    id: "brochure-printing",
    title: "BROCHURES",
    href: "/services/brochure-printing",
    items: [
      { name: "Corporate Profiles", href: "/services/brochure-printing" },
      { name: "Product Catalogues", href: "/services/brochure-printing" },
      { name: "Multi-Page Booklets", href: "/services/brochure-printing" },
    ],
  },
  {
    id: "led-sign-boards",
    title: "LED SIGN BOARDS",
    href: "/services/led-sign-boards",
    items: [
      { name: "Acrylic LED Letters", href: "/services/led-sign-boards" },
      { name: "Lollipop Boards", href: "/services/led-sign-boards" },
      { name: "Square Lollipop Board", href: "/services/led-sign-boards" },
    ],
  },
];

const promoData = {
  title: "Custom Printing & Branding",
  image: "/images/business-cards/standard.webp",
  href: "/services/business-cards",
};

export default function Header() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [prevMobileOpen, setPrevMobileOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [openSubcategory, setOpenSubcategory] = useState(null);
  const megaMenuRef = useRef(null);
  const timeoutRef = useRef(null);

  // Smooth hover handlers for mega menu with debounce buffer
  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsMegaMenuOpen(true);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Reset mobile accordion during render when mobile menu closes (no cascading useEffect)
  if (isMobileMenuOpen !== prevMobileOpen) {
    setPrevMobileOpen(isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      setIsMobileServicesOpen(false);
      setOpenSubcategory(null);
    }
  }

  // Close mega menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMegaMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close mega menu on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        isMegaMenuOpen &&
        megaMenuRef.current &&
        !megaMenuRef.current.contains(e.target)
      ) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMegaMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-slate-800 shadow-sm border-b border-slate-100 transition-all font-sans">
      {/* 1. Mobile Header (Visible on mobile/tablet < lg) */}
      <div className="relative flex lg:hidden w-full px-4 sm:px-6 py-2.5 items-center justify-center">
        <Logo dark={false} centered={true} />

        {/* Mobile hamburger menu toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 p-1.5 text-slate-700 hover:text-[#8B35F5] hover:bg-slate-100 rounded-lg transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {isMobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* 2. Desktop Header */}
      <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] w-full bg-white">
        {/* Tier 1: Left-aligned Logo */}
        <div className="col-span-full w-full">
          <div className="max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-2.5 sm:py-3 md:py-3.5 flex justify-start">
            <Logo dark={false} centered={false} />
          </div>
        </div>

        {/* Full-width Divider Line */}
        <div className="col-span-full border-t border-slate-100 w-full" />

        {/* Tier 2: Navigation menu in centered column, starting directly under Logo */}
        <nav className="col-start-2 relative flex items-center gap-9 xl:gap-12 2xl:gap-14 pt-2 sm:pt-2.5 pb-1 sm:pb-1.5 font-[-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_Roboto,_'Helvetica_Neue',_Arial,_sans-serif]">
          {/* Mega menu trigger on HOVER without arrow */}
          <div
            ref={megaMenuRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative py-1"
          >
              <Link
                href="/#services"
                className={`flex items-center text-[11.5px] xl:text-[12.5px] font-bold uppercase tracking-wider transition-colors ${
                  isMegaMenuOpen ? "text-[#EF280D]" : "text-slate-800 hover:text-[#EF280D]"
                }`}
              >
                <span>OUR SERVICES</span>
              </Link>

              {/* Mega Menu Dropdown */}
              {isMegaMenuOpen && (
                <div
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="absolute top-full left-0 w-[980px] xl:w-[1100px] 2xl:w-[1160px] max-w-[calc(100vw-2rem)] bg-white border border-slate-200 border-t-0 rounded-b-2xl shadow-2xl p-6 sm:p-8 duration-200 z-50 text-left font-[-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_Roboto,_'Helvetica_Neue',_Arial,_sans-serif]"
                >
                  <div className="grid grid-cols-12 gap-6 xl:gap-8 items-start">
                    <div className="col-span-9 xl:col-span-10 grid grid-cols-5 gap-6 xl:gap-8 2xl:gap-10">
                      {servicesMegaMenu.map((category) => (
                        <div key={category.id} className="text-left min-w-0">
                          <Link
                            href={category.href}
                            onClick={() => setIsMegaMenuOpen(false)}
                            className="block text-[12px] xl:text-[12.5px] font-bold uppercase tracking-wider text-slate-900 hover:text-[#EF280D] transition-colors mb-3.5 sm:mb-4 truncate"
                          >
                            {category.title}
                          </Link>
                          <ul className="space-y-1.5">
                            {category.items.map((item, idx) => (
                              <li key={idx}>
                                <Link
                                  href={item.href}
                                  onClick={() => setIsMegaMenuOpen(false)}
                                  className="block text-[12px] xl:text-[12.5px] font-normal text-slate-600 hover:text-[#EF280D] transition-colors leading-snug py-0.5 truncate"
                                >
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                            <li className="pt-1.5">
                              <Link
                                href={category.href}
                                onClick={() => setIsMegaMenuOpen(false)}
                                className="inline-flex items-center gap-1 text-[11px] xl:text-[11.5px] font-semibold text-[#8B35F5] hover:text-[#D72CC3] transition-colors whitespace-nowrap"
                              >
                                <span>View All</span>
                                <span>&rarr;</span>
                              </Link>
                            </li>
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Featured Image Card on Right */}
                    <div className="col-span-3 xl:col-span-2 flex flex-col items-center justify-center text-center pl-6 xl:pl-7 border-l border-slate-100 self-stretch">
                      <Link
                        href={promoData.href}
                        onClick={() => setIsMegaMenuOpen(false)}
                        className="group block w-full text-center"
                      >
                        <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#F3EEFE] p-2 mb-2 border border-[#8B35F5]/20 shadow-sm transition-transform group-hover:scale-[1.02]">
                          <Image
                            src={promoData.image}
                            alt="Custom Printing & Branding"
                            fill
                            sizes="200px"
                            className="object-cover rounded-lg"
                          />
                        </div>
                        <p className="text-[11.5px] text-slate-600 font-medium leading-tight group-hover:text-[#EF280D] transition-colors">
                          {promoData.title}
                        </p>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/services/business-cards"
              className="text-[11.5px] xl:text-[12.5px] font-bold uppercase tracking-wider text-slate-800 hover:text-[#EF280D] transition-colors"
            >
              BUSINESS CARDS
            </Link>

            <Link
              href="/services/sticker-printing"
              className="text-[11.5px] xl:text-[12.5px] font-bold uppercase tracking-wider text-slate-800 hover:text-[#EF280D] transition-colors"
            >
              STICKERS
            </Link>

            <Link
              href="/about"
              className="text-[11.5px] xl:text-[12.5px] font-bold uppercase tracking-wider text-slate-800 hover:text-[#EF280D] transition-colors"
            >
              ABOUT US
            </Link>

            <Link
              href="/contact"
              className="text-[11.5px] xl:text-[12.5px] font-bold uppercase tracking-wider text-slate-800 hover:text-[#EF280D] transition-colors"
            >
              CONTACT US
            </Link>

            {/* Subtle vertical separator */}
            <div className="h-4 w-[1px] bg-slate-200 mx-2 xl:mx-3" />

            {/* Social Links */}
            <div className="flex items-center gap-5 xl:gap-7">
              <a
                href="https://www.facebook.com/soniprintx"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#8B35F5] hover:opacity-80 transition-opacity"
              >
                <FacebookIcon className="w-4 h-4 text-[#8B35F5]" />
                <span>Facebook</span>
              </a>

              <a
                href="https://www.instagram.com/soniprintx"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#D72CC3] hover:opacity-80 transition-opacity"
              >
                <InstagramIcon className="w-4 h-4 text-[#D72CC3]" />
                <span>Instagram</span>
              </a>

              <a
                href="https://www.youtube.com/@soniprintX"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#FF4378] hover:opacity-80 transition-opacity"
              >
                <YoutubeIcon className="w-4 h-4 text-[#FF4378]" />
                <span>YouTube</span>
              </a>
            </div>
          </nav>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 top-[66px] sm:top-[74px] z-50 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="w-full max-h-[calc(100vh-4rem)] md:max-h-[calc(100vh-6rem)] bg-white overflow-y-auto px-5 sm:px-6 pt-2 pb-4 border-b border-slate-200 shadow-2xl flex flex-col space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Accordion Menu List */}
            <div className="flex flex-col divide-y divide-slate-100 border-b border-slate-100">
              {/* Accordion Item: OUR SERVICES */}
              <div className="py-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileServicesOpen(!isMobileServicesOpen);
                    setOpenSubcategory(null);
                  }}
                  className="w-full flex items-center justify-between py-3 text-left group"
                >
                  <span
                    className={`text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors ${
                      isMobileServicesOpen ? "text-[#EF280D]" : "text-slate-800 group-hover:text-[#EF280D]"
                    }`}
                  >
                    OUR SERVICES
                  </span>
                  <span className="text-slate-400 group-hover:text-slate-600 transition-colors">
                    {isMobileServicesOpen ? <MinusIcon className="w-4 h-4 text-[#EF280D]" /> : <PlusIcon className="w-4 h-4" />}
                  </span>
                </button>

                {/* Sub-menus for individual services */}
                {isMobileServicesOpen && (
                  <div className="pb-3 pt-1 pl-2 pr-1 space-y-1.5 divide-y divide-slate-100">
                    {servicesMegaMenu.map((category) => {
                      const isCatOpen = openSubcategory === category.id;
                      return (
                        <div key={category.id} className="pt-1.5 first:pt-0">
                          {/* Service Category Menu Header (Toggles Sub-items) */}
                          <button
                            type="button"
                            onClick={() => setOpenSubcategory(isCatOpen ? null : category.id)}
                            className="w-full flex items-center justify-between py-2 text-left group transition-colors"
                          >
                            <span
                              className={`text-xs font-semibold uppercase tracking-wider transition-colors ${
                                isCatOpen ? "text-[#EF280D]" : "text-slate-800 group-hover:text-[#EF280D]"
                              }`}
                            >
                              {category.title}
                            </span>
                            <span className="text-slate-400 group-hover:text-slate-600 transition-colors">
                              {isCatOpen ? (
                                <MinusIcon className="w-3.5 h-3.5 text-[#EF280D]" />
                              ) : (
                                <PlusIcon className="w-3.5 h-3.5" />
                              )}
                            </span>
                          </button>

                          {/* Sub-items list (Revealed on open) */}
                          {isCatOpen && (
                            <div className="pt-1 pb-2 pl-3 space-y-2 border-l-2 border-slate-100 ml-1 transition-all duration-200">
                              <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
                                {category.items.map((subItem, idx) => (
                                  <Link
                                    key={idx}
                                    href={subItem.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-[11.5px] text-slate-600 hover:text-[#EF280D] py-0.5 truncate block transition-colors"
                                  >
                                    {subItem.name}
                                  </Link>
                                ))}
                              </div>
                              <div className="pt-0.5">
                                <Link
                                  href={category.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8B35F5] hover:text-[#D72CC3] transition-colors"
                                >
                                  <span>View All</span>
                                  <span>&rarr;</span>
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Item: BUSINESS CARDS */}
              <div className="py-1">
                <Link
                  href="/services/business-cards"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 hover:text-[#EF280D] transition-colors"
                >
                  <span>BUSINESS CARDS</span>
                </Link>
              </div>

              {/* Item: STICKERS */}
              <div className="py-1">
                <Link
                  href="/services/sticker-printing"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 hover:text-[#EF280D] transition-colors"
                >
                  <span>STICKERS</span>
                </Link>
              </div>

              {/* Item: ABOUT US */}
              <div className="py-1">
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 hover:text-[#EF280D] transition-colors"
                >
                  <span>ABOUT US</span>
                </Link>
              </div>

              {/* Item: CONTACT US */}
              <div className="py-1">
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 hover:text-[#EF280D] transition-colors"
                >
                  <span>CONTACT US</span>
                </Link>
              </div>
            </div>

            {/* Social Links on Mobile */}
            <div className="flex items-center justify-between pt-2 pb-1">
              <a
                href="https://www.facebook.com/soniprintx"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#8B35F5] hover:opacity-80 transition-opacity"
              >
                <FacebookIcon className="w-4 h-4" />
                <span>Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/soniprintx"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#D72CC3] hover:opacity-80 transition-opacity"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.youtube.com/@soniprintX"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#FF4378] hover:opacity-80 transition-opacity"
              >
                <YoutubeIcon className="w-4 h-4" />
                <span>YouTube</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
