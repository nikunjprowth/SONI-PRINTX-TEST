import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import EnvelopesCatalogView from "@/components/envelopes/EnvelopesCatalogView";

export const metadata = {
  title: "Envelopes Printing | Custom Office & Corporate Envelopes - Soni PrintX",
  description:
    "Custom printed business envelopes in standard and custom sizes. Multiple paper GSM stocks, optional transparent window cutouts, and instant WhatsApp quotes with fast delivery across India.",
};

export default function EnvelopesPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white text-slate-800 selection:bg-[#D72CC3] selection:text-white font-sans">
      <ScrollToTop />
      <Header />
      <main className="flex-grow relative overflow-x-clip bg-white pt-4 sm:pt-6 pb-10 sm:pb-12 lg:pb-14 page-enter-animation">
        <div className="max-w-[1360px] xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <EnvelopesCatalogView />
        </div>
      </main>
      <Footer />
    </div>
  );
}
