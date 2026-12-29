"use client";

import { ArrowUpRight } from "lucide-react";

export default function CTASection() {
  return (
    <section
      id="quote"
      className="py-8 sm:py-10 lg:py-12 bg-white"
      style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
    >
      <div className="max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="relative min-h-[250px] sm:min-h-[280px] lg:min-h-[310px] flex items-center rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-r from-[#8B35F5] via-[#D72CC3] to-[#FF4378] shadow-[0_18px_50px_rgba(139,53,245,0.22)]">
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center px-6 py-9 sm:px-12 sm:py-12 lg:px-16 lg:py-14">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 mb-3.5 sm:mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F3EEFE]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F3EEFE]/90">
                  BIG DREAMS LOOK BETTER IN PRINT
                </span>
              </div>

              <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-medium text-white tracking-[-0.02em] leading-[1.16]">
                <span className="block">Ready to grow</span>
                <span
                  className="block italic font-normal text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.08] tracking-normal mt-1 text-[#F3EEFE]"
                  style={{
                    fontFamily: "var(--font-editorial-serif), Georgia, serif",
                  }}
                >
                  your brand?
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pl-8 xl:pl-14 flex flex-col items-start">
              <p className="text-sm sm:text-[15px] text-[#F3EEFE]/95 leading-relaxed max-w-md mb-6 sm:mb-7 font-normal">
                A new brand? A fresh idea? Or something wonderfully different?
                Let&apos;s bring it to life, together.
              </p>

              <a
                href="https://api.whatsapp.com/send/?phone=919694859063&text=Hi+Soni+PrintX%2C+I+want+printing+services.&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="mb-4 sm:mb-5 inline-flex items-center gap-4 px-7 py-3.5 rounded-full bg-white hover:bg-[#F3EEFE] text-[#8B35F5] hover:text-[#D72CC3] text-xs sm:text-[13px] font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 group"
              >
                <span>Let&apos;s create something</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="https://api.whatsapp.com/send/?phone=919694859063"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-white/90 hover:text-white border-b border-white/60 hover:border-white pb-0.5 transition-colors group"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
