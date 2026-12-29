import { Poppins, Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial-serif",
  display: "swap",
});

export const metadata = {
  title: "Soni PrintX | Complete Printing, Packaging & Branding Solution",
  description:
    "Premium quality printing services for businesses, shops & brands across India. Custom visiting cards, stickers, packaging, banners, LED signage, and more in Udaipur, Rajasthan.",
  keywords: [
    "Soni PrintX",
    "Printing Udaipur",
    "Visiting Cards",
    "Sticker Printing",
    "Packaging Design",
    "Flex & Banner",
    "LED Sign Boards",
    "Branding Solutions Udaipur",
  ],
  authors: [{ name: "Soni PrintX" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${jakarta.variable} ${instrumentSerif.variable} font-sans scroll-smooth`}
    >
      <body className="bg-white text-slate-800 antialiased min-h-screen flex flex-col font-sans selection:bg-[#D72CC3] selection:text-white">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
