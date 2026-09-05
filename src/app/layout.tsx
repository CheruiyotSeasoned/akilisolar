import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import SurveyDialog from "@/components/SurveyDialog";
import WhatsAppFab from "@/components/WhatsAppFab";
import { company } from "@/lib/content";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://akilinova.co.ke"),
  title: {
    default: `${company.name} — Solar & Clean Energy Engineering in Kenya`,
    template: `%s | ${company.name}`,
  },
  description: company.tagline,
  openGraph: {
    title: `${company.name} — Solar & Clean Energy Engineering`,
    description: company.description,
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
        <SurveyDialog />
        <Reveal />
      </body>
    </html>
  );
}
