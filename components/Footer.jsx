"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import Logo from "./Logo";

function FacebookIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function YoutubeIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Our services", href: "/#services" },
  { label: "About us", href: "/about" },
  { label: "Contact us", href: "/contact" },
];

const madeForYouLinks = [
  { label: "Business Cards", href: "/services/business-cards" },
  { label: "Flyers, Pamphlets & Posters", href: "/services/pamphlet-printing" },
  { label: "Stickers & Labels", href: "/services/sticker-printing" },
  { label: "Catalogue & Brochure", href: "/services/brochure-printing" },
];

const socialLinks = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@soniprintX",
    Icon: YoutubeIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/soniprintx",
    Icon: FacebookIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/soniprintx",
    Icon: InstagramIcon,
  },
];

export default function Footer() {
  return (
    <footer className="relative font-sans bg-[#3B0764] text-[#F3EEFE]/90">
      <div className="relative py-8 sm:py-10 lg:py-10">
        <div className="max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
            <div className="lg:col-span-3 flex flex-col items-start">
              <Logo dark={true} />

              <p className="text-[13px] sm:text-sm text-[#F3EEFE]/85 leading-relaxed mt-4 max-w-[300px]">
                Thoughtful printing. Beautiful packaging.
                <br />
                Impressions that stay with you.
              </p>

              <div className="flex items-center gap-3 mt-4">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-full border border-white/25 hover:border-white bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-all"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <h4 className="text-sm sm:text-[15px] font-bold text-white mb-3 sm:mb-3.5">
                Get in touch
              </h4>
              <ul className="space-y-2.5 text-[13px] sm:text-sm">
                <li className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone className="w-3.5 h-3.5 stroke-[1.9]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#F3EEFE]/65 leading-tight">
                      Give us a ring
                    </p>
                    <a
                      href="tel:+919694859063"
                      className="font-medium text-white hover:text-[#FF4378] transition-colors"
                    >
                      +91 96948 59063
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-3.5 h-3.5 stroke-[1.9]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#F3EEFE]/65 leading-tight">
                      Drop us a line
                    </p>
                    <a
                      href="mailto:support@soniprintx.com"
                      className="font-medium text-white hover:text-[#FF4378] transition-colors break-all"
                    >
                      support@soniprintx.com
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-sm sm:text-[15px] font-bold text-white mb-3 sm:mb-3.5">
                Explore
              </h4>
              <ul className="space-y-2 text-[13px] sm:text-sm text-[#F3EEFE]/80">
                {exploreLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-sm sm:text-[15px] font-bold text-white mb-3 sm:mb-3.5">
                Made for you
              </h4>
              <ul className="space-y-2 text-[13px] sm:text-sm text-[#F3EEFE]/80">
                {madeForYouLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
