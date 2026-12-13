import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import { SITE_BRAND } from "@/config/site";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Preloader } from "@/components/motion/Preloader";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://orbis-destroyers7.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_BRAND.name} — ${SITE_BRAND.tagline}`,
    template: `%s | ${SITE_BRAND.name}`,
  },
  description:
    "Orbis designs and engineers bespoke business websites, e-commerce platforms, interactive 3D digital worlds, and custom web applications.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: SITE_BRAND.name,
    title: `${SITE_BRAND.name} — ${SITE_BRAND.tagline}`,
    description:
      "We combine design, technology and creativity to build digital experiences that matter.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_BRAND.name} — ${SITE_BRAND.tagline}`,
    description:
      "We combine design, technology and creativity to build digital experiences that matter.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_BRAND.name,
    url: siteUrl,
    email: SITE_BRAND.email,
    description: SITE_BRAND.tagline,
  };

  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#05070a] text-[#e8eef5] antialiased selection:bg-[#38bdf8]/30 selection:text-[#e8eef5]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
