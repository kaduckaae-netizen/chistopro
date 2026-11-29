import type { Metadata } from "next";
import { business, content } from "@/lib/content";
import "./globals.css";
import "./motion.css";
import { siteUrl } from "@/lib/site";


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: content.seo.title,
  description: content.seo.description,
  alternates: { canonical: "/" },
  robots: business.demo ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    type: "website", locale: "ru_RU", siteName: business.name, title: content.seo.title, description: content.seo.description,
    url: "/", images: [{ url: "/cleaner-1200.webp", width: 1200, height: 996, alt: content.seo.imageAlt }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
