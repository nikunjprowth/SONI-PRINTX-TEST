import Header from "@/components/Header";
import BannerCarousel from "@/components/BannerCarousel";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white text-slate-800 selection:bg-[#D72CC3] selection:text-white font-sans">
      {/* Structured SEO Schema Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Soni PrintX",
            description:
              "Complete Printing, Packaging & Branding Solution in Udaipur, Rajasthan. High-quality visiting cards, sticker printing, packaging design, flex banners, and LED sign boards.",
            address: {
              "@type": "PostalAddress",
              streetAddress: "635, Tekri Madri Link Rd, Swami Nagar, Central Area",
              addressLocality: "Udaipur",
              addressRegion: "Rajasthan",
              postalCode: "313002",
              addressCountry: "IN",
            },
            telephone: "+91-9694859063",
            email: "support@soniprintx.com",
            openingHours: "Mo-Sa 10:00-20:00",
            priceRange: "$$",
          }),
        }}
      />

      <Header />

      <main className="flex-grow overflow-x-clip">
        <BannerCarousel />
        <ServicesSection />
        <AboutSection />
        <CTASection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
