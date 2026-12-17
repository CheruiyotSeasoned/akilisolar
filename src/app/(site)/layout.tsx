import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import SurveyDialog from "@/components/SurveyDialog";
import WhatsAppFab from "@/components/WhatsAppFab";
import { company } from "@/lib/content";
import { shareImage, siteUrl } from "@/lib/seo";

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

/** Everything a visitor sees. The admin deliberately sits outside this. */
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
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
    </>
  );
}
