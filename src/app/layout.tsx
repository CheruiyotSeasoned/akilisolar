import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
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

/*
 * The document, and nothing else. Two things live under it: the public site in
 * (site), which carries the header, footer and marketing furniture, and the
 * CMS admin in (admin), which carries none of it. Neither group changes the
 * URL — /contact and /admin are both one segment deep.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
