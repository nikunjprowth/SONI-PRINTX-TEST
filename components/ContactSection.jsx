"use client";

import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

const contactItems = [
  {
    id: "phone",
    icon: Phone,
    label: "A quick conversation",
    value: "+91 96948 59063",
    href: "tel:+919694859063",
  },
  {
    id: "email",
    icon: Mail,
    label: "A little hello",
    value: "support@soniprintx.com",
    href: "mailto:support@soniprintx.com",
  },
  {
    id: "location",
    icon: MapPin,
    label: "Find us in Udaipur",
    value: "635, Tekri Madri Link Rd, Swami Nagar,\nUdaipur, Rajasthan 313002",
  },
  {
    id: "hours",
    icon: Clock,
    label: "Here when you need us",
    value: "Monday – Saturday, 10 AM – 8 PM.\nSundays, we recharge.",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-10 sm:py-12 lg:py-14 bg-white font-sans border-t border-slate-100"
    >
      <div className="max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Editorial Intro & Get in touch CTA */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 mb-3 sm:mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B35F5]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#8B35F5]">
                REAL PEOPLE. JUST A CALL AWAY.
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight leading-[1.14] mb-5 sm:mb-6">
              Let&apos;s put your
              <br />
              ideas{" "}
              <span
                className="italic font-normal text-[#8B35F5] text-[36px] sm:text-[44px] lg:text-[48px] tracking-normal"
                style={{
                  fontFamily: "var(--font-editorial-serif), Georgia, serif",
                }}
              >
                on paper.
              </span>
            </h2>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 pb-2 border-b border-[#8B35F5] text-xs sm:text-[13px] font-semibold text-[#8B35F5] hover:text-[#D72CC3] hover:border-[#D72CC3] transition-colors group"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Right Column: Clean 2x2 Contact Details Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-6 sm:gap-y-8 pt-1">
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-full bg-[#F3EEFE] border border-[#8B35F5]/20 text-[#8B35F5] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-[18px] h-[18px] stroke-[1.75]" />
                  </span>

                  <div className="min-w-0 pt-0.5">
                    <p className="text-xs text-slate-500 font-normal mb-1">
                      {item.label}
                    </p>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-[13.5px] sm:text-sm font-medium text-slate-900 hover:text-[#8B35F5] transition-colors break-words"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[13.5px] sm:text-sm font-normal text-slate-800 leading-relaxed whitespace-pre-line">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
