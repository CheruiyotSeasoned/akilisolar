import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import SurveyDialog from "@/components/SurveyDialog";
import WhatsAppFab from "@/components/WhatsAppFab";
import { company } from "@/lib/content";
import { keywords, shareImage, siteUrl } from "@/lib/seo";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

// Kept under ~580px so search results show it without truncation.
const defaultTitle = `${company.name} — Solar Installation & Clean Energy in Kenya`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  applicationName: company.name,
  keywords,
  authors: [{ name: company.name, url: siteUrl }],
  creator: company.name,
  publisher: company.name,
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title: defaultTitle,
    description: company.description,
    siteName: company.name,
    url: "/",
    type: "website",
    locale: "en_KE",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: company.description,
    images: [shareImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a2015",
};

// LocalBusiness structured data, so search engines can show the business
// name, logo, phone and address in results and on Maps.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#organization`,
  name: company.name,
  description: company.description,
  slogan: "Powering Kenya's Digital Agenda",
  url: siteUrl,
  logo: `${siteUrl}/images/chagika-logo.jpg`,
  image: `${siteUrl}${shareImage.url}`,
  telephone: company.phoneHref,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Luther Plaza, Nyerere Rd",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: { "@type": "Country", name: "Kenya" },
  knowsAbout: [
    "Solar panel installation",
    "Solar inverters",
    "Lithium battery storage",
    "Solar water pumping",
    "Commercial and industrial solar",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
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
