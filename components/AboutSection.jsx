"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Heart, Sparkles } from "lucide-react";

function StarburstIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="5.64" y1="5.64" x2="18.36" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="5.64" y2="18.36" />
    </svg>
  );
}

const pillars = [
  {
    number: "/ 01",
    title: "Quality you can feel.",
    description:
      "Thoughtfully chosen materials. Rich, true-to-life colours. A finish that speaks for itself.",
    icon: Sparkles,
  },
  {
    number: "/ 02",
    title: "On time. Every time.",
    description:
      "From the first proof to the final delivery, we keep your project moving and you in the loop.",
    icon: Clock,
  },
  {
    number: "/ 03",
    title: "Your vision, our craft.",
    description:
      "A real team who listens, shares ideas, and cares about your brand as much as you do.",
    icon: Heart,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-10 sm:py-12 lg:py-14 bg-white overflow-hidden font-sans border-t border-slate-100"
    >
      <div className="relative max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Top Eyebrow & Main Editorial Heading */}
        <div className="mb-6 sm:mb-9">
          <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B35F5]" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#8B35F5]">
              NOT JUST PRINTERS. YOUR PRINT PARTNERS.
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-slate-900 tracking-tight leading-[1.12]">
            Good people.
            <br />
            Great print.{" "}
            <span
              className="italic font-normal text-[#8B35F5]"
              style={{
                fontFamily: "var(--font-editorial-serif), Georgia, serif",
              }}
            >
              Real impact.
            </span>
          </h2>
        </div>

        {/* Main 2-Column Content Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Studio Workbench Photo + Crafted in Udaipur Badge */}
          <div className="lg:col-span-6 relative pb-6 sm:pb-7 pr-0 sm:pr-6">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-[0_14px_40px_rgba(15,23,42,0.08)] border border-slate-200/70">
              <Image
                src="/images/about-studio.jpg"
                alt="Soni PrintX Printing, Packaging and Branding Studio in Udaipur"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Bottom-Right Floating Lavender Badge */}
            <div className="absolute bottom-0 right-2 sm:right-0 bg-[#F3EEFE] border border-[#8B35F5]/20 rounded-2xl px-4 sm:px-5 py-3 sm:py-4 shadow-[0_10px_30px_rgba(139,53,245,0.14)] flex items-center gap-3 max-w-[240px] sm:max-w-[270px] z-10">
              <span className="text-[#8B35F5] flex-shrink-0">
                <StarburstIcon className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[13px] sm:text-sm font-bold text-slate-900 leading-snug">
                  Crafted in Udaipur.
                </p>
                <p className="text-[11.5px] sm:text-xs text-slate-600 leading-snug mt-0.5">
                  Made for brands everywhere.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy, Care Highlight & Get to know us Link */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-slate-900 tracking-tight leading-[1.3] mb-4 sm:mb-5">
              Behind every great brand,
              <br className="hidden sm:inline" /> there&apos;s a great first
              impression.
            </h3>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-4 font-normal">
              We&apos;re Soni PrintX &mdash; a printing, packaging and branding
              studio based in the heart of Udaipur. We turn your ideas into
              things people can see, touch, and remember.
            </p>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-6 sm:mb-7 font-normal">
              From your very first business card to your next big launch, we
              bring thoughtful craftsmanship and uncompromising quality to every
              detail. Because your brand deserves more than ordinary.
            </p>

            {/* Hairline Divider + Care Value Badge */}
            <div className="border-t border-slate-200 pt-5 sm:pt-6 mb-5 sm:mb-6">
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-full bg-[#F3EEFE] border border-[#8B35F5]/20 text-[#8B35F5] flex items-center justify-center flex-shrink-0">
                  <Heart className="w-4 h-4 stroke-[1.9]" />
                </span>
                <div>
                  <p className="text-[13.5px] sm:text-sm font-bold text-slate-900 leading-snug">
                    Small enough to care.
                  </p>
                  <p className="text-[12.5px] sm:text-[13px] text-slate-500 leading-snug mt-0.5">
                    Experienced enough to deliver.
                  </p>
                </div>
              </div>
            </div>

            {/* Underlined Link CTA */}
            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 pb-2 border-b border-[#8B35F5] text-xs sm:text-[13px] font-semibold text-[#8B35F5] hover:text-[#D72CC3] hover:border-[#D72CC3] transition-colors group"
              >
                <span>Get to know us</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom 3 Numbered Value Pillars Strip */}
        <div className="mt-9 sm:mt-11 lg:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="border-t border-slate-200 pt-5 sm:pt-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium tracking-wider text-slate-400">
                    {pillar.number}
                  </span>
                  <Icon className="w-4 h-4 text-[#8B35F5] stroke-[1.75]" />
                </div>

                <h4 className="text-base sm:text-[17px] font-bold text-slate-900 mb-2 leading-snug">
                  {pillar.title}
                </h4>

                <p className="text-xs sm:text-[13.5px] text-slate-500 leading-relaxed font-normal">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
