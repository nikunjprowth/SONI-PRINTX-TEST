"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

function QualityBadgeIcon({ className = "w-[28px] h-[30px]" }) {
  return (
    <svg className={`${className} flex-shrink-0 text-[#FF3F26]`} fill="currentColor" viewBox="0 0 512 512">
      <path d="M256-.0078C260.7-.0081 265.2 1.008 269.4 2.913L457.7 82.79C479.7 92.12 496.2 113.8 496 139.1C495.5 239.2 454.7 420.7 282.4 503.2C265.7 511.1 246.3 511.1 229.6 503.2C57.25 420.7 16.49 239.2 15.1 139.1C15.87 113.8 32.32 92.12 54.3 82.79L242.7 2.913C246.8 1.008 251.4-.0081 256-.0078V-.0078z" />
    </svg>
  );
}

function DeliveryBadgeIcon({ className = "w-[32px] h-[26px]" }) {
  return (
    <svg className={`${className} flex-shrink-0 text-[#FF3F26]`} fill="currentColor" viewBox="0 0 640 512">
      <path d="M368 0C394.5 0 416 21.49 416 48V96H466.7C483.7 96 499.1 102.7 512 114.7L589.3 192C601.3 204 608 220.3 608 237.3V352C625.7 352 640 366.3 640 384C640 401.7 625.7 416 608 416H576C576 469 533 512 480 512C426.1 512 384 469 384 416H256C256 469 213 512 160 512C106.1 512 64 469 64 416H48C21.49 416 0 394.5 0 368V48C0 21.49 21.49 0 48 0H368zM416 160V256H544V237.3L466.7 160H416zM160 368C133.5 368 112 389.5 112 416C112 442.5 133.5 464 160 464C186.5 464 208 442.5 208 416C208 389.5 186.5 368 160 368zM480 464C506.5 464 528 442.5 528 416C528 389.5 506.5 368 480 368C453.5 368 432 389.5 432 416C432 442.5 453.5 464 480 464z" />
    </svg>
  );
}

function PriceBadgeIcon({ className = "w-[28px] h-[28px]" }) {
  return (
    <svg className={`${className} flex-shrink-0 text-[#FF3F26]`} fill="currentColor" viewBox="0 0 512 512">
      <path d="M448 32C465.7 32 480 46.33 480 64C480 81.67 465.7 96 448 96H80C71.16 96 64 103.2 64 112C64 120.8 71.16 128 80 128H448C483.3 128 512 156.7 512 192V416C512 451.3 483.3 480 448 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H448zM416 336C433.7 336 448 321.7 448 304C448 286.3 433.7 272 416 272C398.3 272 384 286.3 384 304C384 321.7 398.3 336 416 336z" />
    </svg>
  );
}

function PanIndiaBadgeIcon({ className = "w-[28px] h-[28px]" }) {
  return (
    <svg className={`${className} flex-shrink-0 text-[#FF3F26]`} fill="currentColor" viewBox="0 0 448 512">
      <path d="M50.73 58.53C58.86 42.27 75.48 32 93.67 32H208V160H0L50.73 58.53zM240 160V32H354.3C372.5 32 389.1 42.27 397.3 58.53L448 160H240zM448 416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V192H448V416z" />
    </svg>
  );
}

const WHATSAPP_QUOTE_URL =
  "https://api.whatsapp.com/send/?phone=919694859063&text=Hi+Soni+PrintX%2C+I+want+printing+services.&type=phone_number&app_absent=0";

const WHATSAPP_DIRECT_URL =
  "https://api.whatsapp.com/send/?phone=919694859063";

const slides = [
  {
    id: 1,
    theme: "light",
    titleLine1: "Complete Printing",
    titleLine2: "Packaging &",
    titleLine3: "Branding Solution.",
    description: "Premium Quality Printing Services for\nBusinesses,\nShops & Brands Across India.",
    desktopImage: "/Dekstop-banner.png",
    mobileImage: "/mobile-banner.png",
    image: "/Dekstop-banner.png",
    primaryBtn: { text: "GET QUOTE", href: WHATSAPP_QUOTE_URL },
    secondaryBtn: { text: "CONTACT", href: WHATSAPP_DIRECT_URL },
  },
  {
    id: 2,
    theme: "dark",
    titleLine1: "High-End",
    titleLine2: "Personalized",
    titleLine3: "Printing Service.",
    description: "Gold Foil Stamping, Velvet Matte & Textured Visiting Cards Crafted to Perfection.",
    image: "/images/banner-2.jpg",
    primaryBtn: { text: "GET QUOTE", href: WHATSAPP_QUOTE_URL },
    secondaryBtn: { text: "CONTACT", href: WHATSAPP_DIRECT_URL },
  },
];

export default function BannerCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Autoplay every 4.5 seconds; pauses when hovered
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section
      className={`group relative w-full max-w-[2172px] mx-auto overflow-hidden aspect-[1234/1275] sm:aspect-[2172/724] sm:min-h-[290px] md:min-h-[320px] lg:min-h-0 flex items-center select-none font-sans transition-colors duration-500 ${
        slides[currentSlide].theme === "light" ? "bg-white" : "bg-[#170023]"
      }`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Soni PrintX Hero Banner"
    >
      {/* Slides Container */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          const isLight = slide.theme === "light";
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <div className="absolute inset-0 w-full h-full">
                {slide.mobileImage ? (
                  <>
                    <Image
                      src={slide.desktopImage || slide.image}
                      alt={`${slide.titleLine1} ${slide.titleLine2} ${slide.titleLine3}`}
                      fill
                      fetchPriority={index === 0 ? "high" : undefined}
                      loading={index === 0 ? "eager" : undefined}
                      className="hidden sm:block object-cover object-center"
                      sizes="(min-width: 640px) 100vw, 1px"
                    />
                    <Image
                      src={slide.mobileImage}
                      alt={`${slide.titleLine1} ${slide.titleLine2} ${slide.titleLine3}`}
                      fill
                      fetchPriority={index === 0 ? "high" : undefined}
                      loading={index === 0 ? "eager" : undefined}
                      className="block sm:hidden object-cover object-bottom"
                      sizes="(max-width: 639px) 100vw, 1px"
                    />
                  </>
                ) : (
                  <Image
                    src={slide.image}
                    alt={`${slide.titleLine1} ${slide.titleLine2} ${slide.titleLine3}`}
                    fill
                    loading="eager"
                    className="object-cover object-center"
                    sizes="(max-width: 2172px) 100vw, 2172px"
                  />
                )}

                {isLight ? (
                  <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-transparent sm:hidden pointer-events-none" />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#170023] via-[#170023]/85 to-transparent sm:via-[#170023]/65 lg:via-[#170023]/40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#170023] via-transparent to-transparent opacity-80" />
                  </>
                )}
              </div>

              <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center py-4 sm:py-5 md:py-6 lg:py-8">
                <div className="max-w-4xl text-left">
                  <div className="max-w-xl">
                    <h1 className="text-[19px] min-[360px]:text-[21px] min-[390px]:text-[23px] sm:text-2xl md:text-3xl lg:text-[36px] xl:text-[42px] font-bold tracking-tight leading-[1.12] mb-1.5 sm:mb-2.5 lg:mb-3">
                      <span className="bg-gradient-to-r from-[#8B35F5] to-[#D72CC3] bg-clip-text text-transparent block pb-0.5">
                        {slide.titleLine1}
                      </span>
                      <span className="bg-gradient-to-r from-[#D72CC3] to-[#FF4378] bg-clip-text text-transparent block pb-0.5">
                        {slide.titleLine2}
                      </span>
                      <span className={`block ${isLight ? "text-slate-900" : "text-white"}`}>
                        {slide.titleLine3}
                      </span>
                    </h1>

                    <p
                      className={`text-[11px] min-[360px]:text-[12px] sm:text-[13px] md:text-sm lg:text-base leading-relaxed max-w-lg whitespace-pre-line ${
                        isLight ? "text-slate-600 font-medium" : "text-white/90 font-normal"
                      }`}
                    >
                      {slide.description}
                    </p>

                    <div className="flex items-center gap-2.5 sm:gap-4 my-2.5 sm:my-3.5 lg:my-5">
                      <a
                        href={slide.primaryBtn.href || WHATSAPP_QUOTE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-[110px] sm:w-[130px] lg:w-[145px] h-[32px] sm:h-[36px] lg:h-[38px] rounded-full text-[11px] sm:text-xs lg:text-[13px] font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#8B35F5] via-[#D72CC3] to-[#FF4378] hover:opacity-95 shadow-[0_4px_18px_rgba(215,44,195,0.45)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center flex-shrink-0 select-none"
                      >
                        {slide.primaryBtn.text}
                      </a>

                      <a
                        href={slide.secondaryBtn.href || WHATSAPP_DIRECT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-[110px] sm:w-[130px] lg:w-[145px] h-[32px] sm:h-[36px] lg:h-[38px] rounded-full text-[11px] sm:text-xs lg:text-[13px] font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#8B35F5] via-[#D72CC3] to-[#FF4378] hover:opacity-95 shadow-[0_4px_18px_rgba(215,44,195,0.45)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center flex-shrink-0 select-none"
                      >
                        {slide.secondaryBtn.text}
                      </a>
                    </div>
                  </div>

                  {/* 4 Benefit Indicators: strictly one line on all screens */}
                  <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-x-1 min-[360px]:gap-x-1.5 sm:gap-x-5 lg:gap-x-7 w-full max-w-full pt-0.5 sm:pt-1">
                    <div className="flex items-center gap-0.5 min-[360px]:gap-1 sm:gap-2 py-0.5 flex-shrink-0">
                      <QualityBadgeIcon className="w-2.5 h-2.5 min-[360px]:w-3 min-[360px]:h-3 sm:w-[22px] sm:h-[24px] lg:w-[26px] lg:h-[28px]" />
                      <span
                        className={`text-[7.5px] min-[360px]:text-[8.5px] min-[400px]:text-[10px] sm:text-[12px] lg:text-[14px] font-semibold tracking-tight sm:tracking-normal whitespace-nowrap ${
                          isLight ? "text-slate-800" : "text-white"
                        }`}
                      >
                        Premium Quality
                      </span>
                    </div>

                    <div className="flex items-center gap-0.5 min-[360px]:gap-1 sm:gap-2 py-0.5 flex-shrink-0">
                      <DeliveryBadgeIcon className="w-3 h-2.5 min-[360px]:w-3.5 min-[360px]:h-3 sm:w-[24px] sm:h-[20px] lg:w-[30px] lg:h-[24px]" />
                      <span
                        className={`text-[7.5px] min-[360px]:text-[8.5px] min-[400px]:text-[10px] sm:text-[12px] lg:text-[14px] font-semibold tracking-tight sm:tracking-normal whitespace-nowrap ${
                          isLight ? "text-slate-800" : "text-white"
                        }`}
                      >
                        Fast Delivery
                      </span>
                    </div>

                    <div className="flex items-center gap-0.5 min-[360px]:gap-1 sm:gap-2 py-0.5 flex-shrink-0">
                      <PriceBadgeIcon className="w-2.5 h-2.5 min-[360px]:w-3 min-[360px]:h-3 sm:w-[22px] sm:h-[22px] lg:w-[26px] lg:h-[26px]" />
                      <span
                        className={`text-[7.5px] min-[360px]:text-[8.5px] min-[400px]:text-[10px] sm:text-[12px] lg:text-[14px] font-semibold tracking-tight sm:tracking-normal whitespace-nowrap ${
                          isLight ? "text-slate-800" : "text-white"
                        }`}
                      >
                        Affordable Price
                      </span>
                    </div>

                    <div className="flex items-center gap-0.5 min-[360px]:gap-1 sm:gap-2 py-0.5 flex-shrink-0">
                      <PanIndiaBadgeIcon className="w-2.5 h-2.5 min-[360px]:w-3 min-[360px]:h-3 sm:w-[22px] sm:h-[22px] lg:w-[26px] lg:h-[26px]" />
                      <span
                        className={`text-[7.5px] min-[360px]:text-[8.5px] min-[400px]:text-[10px] sm:text-[12px] lg:text-[14px] font-semibold tracking-tight sm:tracking-normal whitespace-nowrap ${
                          isLight ? "text-slate-800" : "text-white"
                        }`}
                      >
                        Pan India Delivery
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Arrows - Hidden on mobile view, visible on desktop hover only */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous Slide"
        className={`hidden md:flex absolute left-3 lg:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 lg:w-10 lg:h-10 rounded-full backdrop-blur-md items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 cursor-pointer pointer-events-none group-hover:pointer-events-auto ${
          slides[currentSlide].theme === "light"
            ? "bg-white/80 hover:bg-white text-slate-800 border border-slate-200 shadow-md"
            : "bg-black/40 hover:bg-black/70 text-white border border-white/20"
        }`}
      >
        <ChevronLeft className="w-4 h-4 lg:w-5 lg:h-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next Slide"
        className={`hidden md:flex absolute right-3 lg:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 lg:w-10 lg:h-10 rounded-full backdrop-blur-md items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 cursor-pointer pointer-events-none group-hover:pointer-events-auto ${
          slides[currentSlide].theme === "light"
            ? "bg-white/80 hover:bg-white text-slate-800 border border-slate-200 shadow-md"
            : "bg-black/40 hover:bg-black/70 text-white border border-white/20"
        }`}
      >
        <ChevronRight className="w-4 h-4 lg:w-5 lg:h-5" />
      </button>

      {/* Exactly TWO Indicator Dots */}
      <div
        className={`absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 backdrop-blur-md px-2.5 py-1 rounded-full border transition-colors ${
          slides[currentSlide].theme === "light"
            ? "bg-white/80 border-slate-200 shadow-sm"
            : "bg-black/40 border-white/10"
        }`}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "w-5 sm:w-6 h-1.5 sm:h-2 bg-gradient-to-r from-[#D72CC3] to-[#FF4378]"
                : slides[currentSlide].theme === "light"
                ? "w-1.5 sm:w-2 h-1.5 sm:h-2 bg-slate-300 hover:bg-slate-400"
                : "w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
