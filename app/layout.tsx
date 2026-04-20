import type { Metadata } from "next";
import { Bebas_Neue, Geist, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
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
      className={`${geistSans.variable} ${ibmPlexMono.variable} ${bebasNeue.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-page text-white font-sans">
        <div className="grain-overlay" aria-hidden />
        <div className="relative z-[1] min-h-full">{children}</div>
      </body>
    </html>
  );
}
