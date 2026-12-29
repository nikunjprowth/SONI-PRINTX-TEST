import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import StandeesCatalogView from "@/components/standees/StandeesCatalogView";

export const metadata = {
  title: "Standees & Display Printing | Roll-up, Hizal Stand & Iron Standee - Soni PrintX",
  description:
    "Custom printed roll-up standees, wooden hizal display stands with 3mm/5mm sunboard, and heavy-duty outdoor iron standee flex boards across India.",
};

export default function StandeesDisplayPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white text-slate-800 selection:bg-[#D72CC3] selection:text-white font-sans">
      <ScrollToTop />
      <Header />
      <main className="flex-grow relative overflow-x-clip bg-white pt-4 sm:pt-6 pb-10 sm:pb-12 lg:pb-14 page-enter-animation">
        <div className="max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <StandeesCatalogView />
        </div>
      </main>
      <Footer />
    </div>
  );
}
