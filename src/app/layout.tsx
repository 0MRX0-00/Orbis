import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://orbis.studio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ORBiS — Web Design & Business Automation Studio",
    template: "%s — ORBiS",
  },
  description:
    "Beautiful websites. Smarter business operations. ORBiS designs custom web experiences and builds connected business automation workflows.",
  openGraph: {
    type: "website",
    siteName: "ORBiS",
    title: "ORBiS — Web Design & Business Automation Studio",
    description:
      "Beautiful websites. Smarter business operations. Custom web design and connected business automation systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ORBiS — Web Design & Business Automation Studio",
    description:
      "Beautiful websites. Smarter business operations. Custom web design and connected business automation systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-grain flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)] antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
