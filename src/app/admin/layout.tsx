import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s · Chagika CMS",
  },
  // The CMS is not content; it should never appear in a search result.
  robots: { index: false, follow: false, nocache: true },
};

/*
 * The admin sits outside (site), so it inherits the document and the brand
 * tokens but none of the marketing header, footer or dialogs.
 */
export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
