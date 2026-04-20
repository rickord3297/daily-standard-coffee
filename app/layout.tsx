import type { Metadata } from "next";
import { Suspense } from "react";
import { Archivo_Black, Geist, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import { ScrollToTop } from "@/components/ScrollToTop";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Daily Standard Coffee",
  description: "Coffee beans, cold brew, and merch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${ibmPlexMono.variable} ${archivoBlack.variable} ${instrumentSerif.variable} h-full`}
    >
      <body className="relative min-h-full bg-page font-sans text-bone antialiased [text-rendering:optimizeLegibility]">
        <div className="relative z-[1] min-h-full">
          <Suspense fallback={null}>
            <ScrollToTop />
          </Suspense>
          {children}
        </div>
      </body>
    </html>
  );
}
