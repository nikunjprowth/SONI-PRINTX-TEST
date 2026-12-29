import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import LedSignBoardsCatalogView from "@/components/led-sign-boards/LedSignBoardsCatalogView";

export const metadata = {
  title: "LED Sign Boards Printing & Fabrication | Acrylic & Lollipop Boards - Soni PrintX",
  description:
    "Custom 3D Acrylic LED Letter Boards, Round Lollipop LED Sign Boards, and Square Lollipop LED Display Boards with weatherproof illumination.",
};

export default function LedSignBoardsPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white text-slate-800 selection:bg-[#D72CC3] selection:text-white font-sans">
      <ScrollToTop />
      <Header />
      <main className="flex-grow relative overflow-x-clip bg-white pt-4 sm:pt-6 pb-10 sm:pb-12 lg:pb-14 page-enter-animation">
        <div className="max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <LedSignBoardsCatalogView />
        </div>
      </main>
      <Footer />
    </div>
  );
}
