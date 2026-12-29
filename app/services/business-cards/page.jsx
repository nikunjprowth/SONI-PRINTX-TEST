import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import BusinessCardsCatalogView from "@/components/business-cards/BusinessCardsCatalogView";

export const metadata = {
  title: "Business Cards | Premium Printing Solutions - Soni PrintX",
  description:
    "First impressions matter. Command attention with ultra-premium business cards from Soni PrintX. Regular, Standard, and Luxury business cards crafted to perfection.",
};

export default function BusinessCardsPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white text-slate-800 selection:bg-[#D72CC3] selection:text-white font-sans">
      <ScrollToTop />
      <Header />
      <main className="flex-grow relative overflow-x-clip bg-white pt-4 sm:pt-6 pb-10 sm:pb-12 lg:pb-14 page-enter-animation">
        <div className="max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <BusinessCardsCatalogView />
        </div>
      </main>
      <Footer />
    </div>
  );
}

