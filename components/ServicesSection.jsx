"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const servicesData = [
  {
    id: "business-cards",
    title: "Business Cards",
    tags: ["Regular | Premium", "Luxury | Custom Shape"],
    image: "/images/categories/business-cards.jpg",
    href: "/services/business-cards",
  },
  {
    id: "flyers-pamphlets",
    title: "Flyers, Pamphlets & Posters",
    tags: ["A4, A3, A2, Custom Size", "Marketing Materials"],
    image: "/images/categories/flyers-pamphlets.jpg",
    href: "/services/pamphlet-printing",
  },
  {
    id: "stickers-labels",
    title: "Stickers & Labels",
    tags: [
      "Paper | Gloss | PVC",
      "Metallic | Golden | Die-Cut",
      "Customized Stickers",
    ],
    image: "/images/categories/stickers-labels.jpg",
    href: "/services/sticker-printing",
  },
  {
    id: "catalogue-brochure",
    title: "Catalogue & Brochure",
    tags: ["Company Profile", "Product Catalogue", "Corporate Brochures"],
    image: "/images/categories/catalogue-brochure.jpg",
    href: "/services/brochure-printing",
  },
  {
    id: "envelopes",
    title: "Envelopes",
    tags: ["9 × 4, 10 × 4", "A4, A5, A3", "Custom Size"],
    image: "/images/categories/envelopes.jpg",
    href: "/services/envelopes",
  },
  {
    id: "document-files",
    title: "Files / Dr Files",
    tags: ["DR Files | PVC Files", "Document Folders", "Custom Printing"],
    image: "/images/categories/document-files.jpg",
    href: "/services/document-files",
  },
  {
    id: "diaries-notebooks",
    title: "Diaries & Notebooks",
    tags: ["Diary | Pocket Diary", "Annual Diary | Notepad", "Custom Design"],
    image: "/images/categories/diaries-notebooks.jpg",
    href: "/services/diaries-notebooks",
  },
  {
    id: "standees-display",
    title: "Standees & Display",
    tags: ["Hizal Stand with Sunboard", "Rollup Standee", "Stand Boards"],
    image: "/images/categories/standees-display.jpg",
    href: "/services/standees-display",
  },
  {
    id: "led-sign-boards",
    title: "LED Sign Boards",
    tags: ["Acrylic LED Letters", "Lollipop Boards", "Square LED | Custom LED"],
    image: "/images/categories/led-sign-boards.jpg",
    href: "/services/led-sign-boards",
  },
  {
    id: "customized-products",
    title: "Customized Products",
    tags: [
      "Mugs | T-Shirts | Keychains",
      "Calendars | Gift Items",
      "And More...",
    ],
    image: "/images/categories/customized-products.jpg",
    href: "/services/customized-products",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-10 sm:py-12 lg:py-14 bg-white border-t border-slate-100 overflow-hidden font-sans"
    >
      <div className="relative max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="animated-gradient-heading text-[31px] min-[380px]:text-[33px] sm:text-[38px] font-bold tracking-normal leading-[1.2] mb-[6px] select-none">
            OUR SERVICES
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto font-normal">
            Explore our premium range of commercial and luxury printing
            solutions crafted to perfection.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-4 lg:gap-5">
          {servicesData.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="group relative w-full text-left bg-white border border-slate-200/80 hover:border-[#8B35F5]/50 rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_28px_rgba(139,53,245,0.12)]"
            >
              <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-slate-100">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2.5 flex-1">
                <div className="flex-1 min-w-0 text-left">
                  <h3 className="text-[15px] sm:text-[16px] font-bold text-slate-900 group-hover:text-[#8B35F5] leading-snug transition-colors mb-1.5 line-clamp-2">
                    {service.title}
                  </h3>

                  <div className="space-y-0.5">
                    {service.tags.map((tag, i) => (
                      <p
                        key={i}
                        className="text-[11.5px] sm:text-[12px] text-slate-500 leading-snug font-normal"
                      >
                        {tag}
                      </p>
                    ))}
                  </div>
                </div>

                <span className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#8B35F5]/20 bg-[#F3EEFE] text-[#8B35F5] group-hover:bg-gradient-to-br group-hover:from-[#8B35F5] group-hover:to-[#D72CC3] group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_4px_14px_rgba(139,53,245,0.35)] group-hover:scale-105 flex items-center justify-center transition-all duration-300 shadow-sm">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 stroke-[2.2]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
