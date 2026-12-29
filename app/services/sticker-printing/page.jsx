import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import StickersCatalogView from "@/components/stickers/StickersCatalogView";

export const metadata = {
  title: "Stickers & Labels Printing | Custom Vinyl, PVC, Paper & Metallic - Soni PrintX",
  description:
    "Custom printed stickers & labels for packaging, products, branding and promotions. Non-laminated, laminated, PVC waterproof, and metallic stickers with custom die-cut shapes and fast dispatch across India.",
};

export default function StickerPrintingPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white text-slate-800 selection:bg-[#D72CC3] selection:text-white font-sans">
      <ScrollToTop />
      <Header />
      <main className="flex-grow relative overflow-x-clip bg-white pt-4 sm:pt-6 pb-10 sm:pb-12 lg:pb-14 page-enter-animation">
        <div className="max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <StickersCatalogView />
        </div>
      </main>
      <Footer />
    </div>
  );
}
