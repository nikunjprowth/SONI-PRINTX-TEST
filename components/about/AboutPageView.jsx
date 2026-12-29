"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Logo from "@/components/Logo";

const WHY_CHOOSE_ITEMS = [
  "Premium Print Quality",
  "Modern Printing Solutions",
  "Creative Branding Support",
  "Fast Delivery",
  "Customer-Focused Service",
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Tell us your idea",
    description:
      "Share your brief, a rough sketch, or just a spark of inspiration. We'll help you find the right direction.",
  },
  {
    number: "02",
    title: "Make it just right",
    description:
      "We guide you through materials, colours and finishes, and confirm the proof before printing.",
  },
  {
    number: "03",
    title: "Bring it to life",
    description:
      "We print, finish and carefully pack your project, ready to make its way into the world.",
  },
];

export default function AboutPageView() {
  return (
    <div className="w-full bg-white font-sans">
      {/* 1. Creative Design & Why Choose Us */}
      <section className="pt-2 sm:pt-4 pb-10 sm:pb-12 lg:pb-14 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Creative Design Studio Visual */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-[0_14px_40px_rgba(15,23,42,0.07)]">
              <Image
                src="/images/about/creative-design-studio.jpg"
                alt="Creative graphic design and Pantone color proofing studio at Soni PrintX"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Complete Printing Solution & Why Choose Us */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B35F5]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#8B35F5]">
                COMPLETE PRINTING &amp; BRANDING SOLUTION
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight leading-[1.15] mb-4">
              Crafted to help your{" "}
              <span
                className="italic font-normal text-[#8B35F5]"
                style={{
                  fontFamily: "var(--font-editorial-serif), Georgia, serif",
                }}
              >
                brand grow.
              </span>
            </h1>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-6 font-normal">
              We specialize in premium Printing, Packaging, Labeling &amp;
              Branding solutions — combining modern printing technology with
              creative design so every business card, box, label, and campaign
              stands out.
            </p>

            <h2 className="text-sm sm:text-[15px] font-bold text-slate-900 mb-3">
              Why Choose Soni PrintX?
            </h2>

            {/* 5 Key Reasons Checklist */}
            <ul className="space-y-3">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#F3EEFE] border border-[#8B35F5]/20 text-[#8B35F5] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.4]" />
                  </span>
                  <span className="text-sm font-semibold text-slate-800">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. How We Work — 01 / 02 / 03 Simple Process */}
      <section className="py-10 sm:py-12 lg:py-14 bg-white border-t border-slate-100">
        <div className="mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B35F5]" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#8B35F5]">
              FROM IDEA TO IN YOUR HANDS
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-slate-900 tracking-tight leading-[1.16]">
            Great print. A{" "}
            <span
              className="italic font-normal text-[#8B35F5]"
              style={{
                fontFamily: "var(--font-editorial-serif), Georgia, serif",
              }}
            >
              simple process.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl bg-[#F3EEFE]/70 border border-[#8B35F5]/20 p-6 sm:p-7"
            >
              <span
                className="block italic font-normal text-4xl text-[#8B35F5] leading-none mb-4"
                style={{
                  fontFamily: "var(--font-editorial-serif), Georgia, serif",
                }}
              >
                {step.number}
              </span>
              <h3 className="text-base sm:text-[17px] font-bold text-slate-900 mb-2 leading-snug">
                {step.title}
              </h3>
              <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed font-normal">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-10 sm:pt-12 lg:pt-14 pb-0 bg-white border-t border-slate-100">
        <div className="rounded-2xl sm:rounded-3xl bg-[#F3EEFE] border border-[#8B35F5]/20 px-5 py-8 sm:px-10 sm:py-12 lg:py-12 text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B35F5]" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#8B35F5]">
              TRUSTED PRINT PARTNERS
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-slate-900 tracking-tight leading-[1.18] max-w-2xl mx-auto mb-4">
            Why businesses trust{" "}
            <span
              className="italic font-normal text-[#8B35F5]"
              style={{
                fontFamily: "var(--font-editorial-serif), Georgia, serif",
              }}
            >
              Soni PrintX.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
            &ldquo;From creative branding to premium quality printing, Soni
            PrintX helps businesses create a powerful first impression with
            reliable service and modern printing solutions.&rdquo;
          </p>

          <div className="my-7 sm:my-8 flex justify-center">
            <div className="inline-flex bg-white px-5 py-3 rounded-2xl border border-slate-200/80 shadow-sm">
              <Logo dark={false} centered={true} />
            </div>
          </div>

          <p className="text-xs sm:text-sm font-bold text-slate-900 mb-1.5">
            Trusted by Businesses for Quality Printing &amp; Creative Branding
          </p>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed mb-8">
            We don&apos;t just print products — we build brand identity through
            creative design, premium materials and professional finishing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#8B35F5] hover:bg-[#D72CC3] text-white text-xs sm:text-[13px] font-semibold shadow-md shadow-[#8B35F5]/20 hover:shadow-lg hover:-translate-y-0.5 transition-all group"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/#services"
              className="inline-flex items-center gap-3 pb-2 border-b border-[#8B35F5] text-xs sm:text-[13px] font-semibold text-[#8B35F5] hover:text-[#D72CC3] hover:border-[#D72CC3] transition-colors group"
            >
              <span>Explore our services</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
