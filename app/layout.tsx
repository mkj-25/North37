import type { Metadata, Viewport } from "next";
import { Teko, Baloo_2, Hind, Modak, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const teko = Teko({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-teko",
  display: "swap",
});

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

const hind = Hind({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const modak = Modak({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-modak",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#E8B923",
};

export const metadata: Metadata = {
  title: "North 37 Dhaba | Dil Se Desi Dhaba — Mukund Nagar, Pune",
  description:
    "Authentic North Indian dhaba experience in Mukund Nagar, Pune. Kulcha, Paratha, Thali, Pavbhaji — cooked in Desi Ghee with zero food colour. Pure Veg.",
  keywords: [
    "North Indian restaurant Pune",
    "dhaba Mukund Nagar",
    "kulcha paratha pune",
    "pure veg dhaba pune",
    "North 37 Dhaba",
    "desi ghee restaurant pune",
  ],
  openGraph: {
    title: "North 37 Dhaba — Dil Se Desi Dhaba",
    description:
      "Authentic Punjabi highway dhaba experience in Pune. No food colour. Desi Ghee. Real food.",
    locale: "en_IN",
    type: "website",
    siteName: "North 37 Dhaba",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${teko.variable} ${baloo.variable} ${hind.variable} ${modak.variable} ${devanagari.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
