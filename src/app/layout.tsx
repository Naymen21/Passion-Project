import type { Metadata, Viewport } from "next";
import { Poppins, Lora, Silkscreen } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

/* Three families, each with one job. The pixel face never carries a
   sentence; the sans never carries a number meant to feel earned. */

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Curiora — learn it, then build it for someone real",
  description:
    "Curiora is a free platform where you place into a skill level, learn at your own pace, and build real projects for your own community.",
  openGraph: {
    title: "Curiora",
    description:
      "Learn it, then build it for someone real. Free, self-paced, and every quest ends with a person who uses what you made.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1420",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${lora.variable} ${silkscreen.variable}`}
      >
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
