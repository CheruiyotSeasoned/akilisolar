import type { Metadata } from "next";
import { company } from "./content";

// Override with NEXT_PUBLIC_SITE_URL for previews or a domain change.
export const siteUrl = (
  // www is the primary host: Vercel redirects the bare domain to it, so
  // canonicals must use www or they point at a redirect.
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.chagika.co.ke"
).replace(/\/$/, "");

export const keywords = [
  "solar installation Kenya",
  "solar company Nairobi",
  "solar panels Kenya",
  "solar inverters",
  "lithium solar batteries",
  "solar water pumping",
  "commercial solar Kenya",
  "residential solar Kenya",
  "solar financing Kenya",
  "solar cold room Kenya",
  "cold storage for markets Kenya",
  "power backup Kenya",
  "Itel Power Go",
  "Itel Power Tanks",
  "solar fridge Kenya",
  "solar freezer Kenya",
  "Chagika",
];

// Kept in /public and listed explicitly: a page that sets its own openGraph
// object does not inherit a file-based opengraph-image from the root.
export const shareImage = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  alt: `${company.name} — Solar Installation & Clean Energy Engineering in Kenya`,
};

/**
 * Per-page metadata with a canonical URL and matching Open Graph / Twitter
 * tags. Pages must set these themselves: a canonical inherited from the root
 * layout would point every page at the homepage.
 */
export function pageMeta({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url: path,
      siteName: company.name,
      type: "website",
      locale: "en_KE",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${company.name}`,
      description,
      images: [shareImage.url],
    },
  };
}
