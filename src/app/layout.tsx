import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://techgajana.org";

export const viewport: Viewport = {
  themeColor: "#c8a15b",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Techgajana IT Support | Business IT, Software, Servers & CCTV",
    template: "%s | Techgajana IT Support",
  },
  description:
    "Want reliable IT support for your business? Techgajana IT Support delivers Custom Software Development, Management Suites, KOT Systems, Office IT Setup, NAS Local Storage Servers, and CCTV Installation & Maintenance.",
  keywords: [
    "Techgajana IT Support",
    "TechGajana",
    "Business IT Support",
    "Custom Software Development",
    "Management Suite",
    "KOT System",
    "Restaurant KOT POS",
    "Office IT Setup",
    "NAS Local Storage Server",
    "CCTV Installation and Maintenance",
    "IT AMC Support",
  ],
  authors: [{ name: "TechGajana", url: SITE_URL }],
  creator: "TechGajana",
  publisher: "TechGajana",
  category: "technology",
  alternates: {
    canonical: "/ITSupport",
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/tg logo.jpeg", type: "image/jpeg" },
    ],
    shortcut: "/tg logo.jpeg",
    apple: "/tg logo.jpeg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Techgajana IT Support",
    title: "Techgajana IT Support | Business IT, Software, Servers & CCTV",
    description:
      "End-to-end IT support for your business: Custom Software Development, Management Suite, KOT System, Office IT Setup, NAS Storage Servers & 24/7 CCTV.",
    images: [
      {
        url: "/tg logo.jpeg",
        width: 1200,
        height: 1200,
        alt: "Techgajana IT Support Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Techgajana IT Support | Business IT, Software, Servers & CCTV",
    description:
      "Custom Software Development, Management Suite, KOT System, Office IT Setup, NAS Local Storage Server & CCTV Installation.",
    images: ["/tg logo.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#f9fafb] text-[#111827]">
        {children}
      </body>
    </html>
  );
}
