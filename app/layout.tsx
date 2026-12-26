import type { Metadata, Viewport } from "next";
import { EB_Garamond, IM_Fell_English, IM_Fell_English_SC, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Colophon } from "@/components/Colophon";
import { Masthead } from "@/components/Masthead";
import { SupportBanner } from "@/components/SupportBanner";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const fell = IM_Fell_English({
  variable: "--font-fell",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const fellSC = IM_Fell_English_SC({
  variable: "--font-fell-sc",
  weight: "400",
  subsets: ["latin"],
});

const garamond = EB_Garamond({
  variable: "--font-garamond",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

/**
 * The Greek letters, arrows, mathematical symbols and box-drawing characters of JetBrains Mono, which
 * the files from Google Fonts leave out. Without them, a browser takes these from a font of another
 * width, and diagrams and file trees fall out of line. Cut from release 2.304 (licence: fonts/OFL.txt).
 */
const jetbrainsSymbols = localFont({
  variable: "--font-jetbrains-symbols",
  src: "./fonts/jetbrains-mono-symbols.woff2",
  weight: "100 800",
  adjustFontFallback: false,
  preload: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+374-375, U+37E, U+384-38A, U+38C, U+38E-3A1, U+3A3-3CF, U+3D5-3D7, U+2070, U+2074-207A, U+207C, U+2080-2089, U+2102, U+210D, U+2113, U+2115-2116, U+2119-211A, U+211D, U+2122, U+2124, U+212E, U+2140, U+2190-2199, U+219D-219E, U+21A0, U+21A2-21A3, U+21A5-21A7, U+21A9-21AA, U+21AD, U+21BE, U+21C9, U+21D0-21D4, U+21DB, U+21DE-21DF, U+21E5, U+21E7-21E8, U+21EA, U+2200-220C, U+220E-2213, U+2215, U+2218-221A, U+221E, U+2223-2225, U+2227-222B, U+2234-2239, U+223C, U+223E, U+2243, U+2245, U+2247-2249, U+224B, U+224D, U+2254, U+2257, U+225F-2265, U+226A-2273, U+227A-227C, U+2282-2289, U+228E-2299, U+229B-22A5, U+22B4, U+22B8, U+22BB-22BD, U+22C2-22C4, U+22C6, U+22C8-22CA, U+22CE, U+22D0, U+22E2, U+22EE-22F1, U+2500-25A1, U+25AA-25AB, U+25B2-25CC, U+25CE-25CF, U+25D4-25D5, U+25E6-25EB, U+25EF, U+25F6, U+27E8-27EB, U+27F5-27F7",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s · RatSOL",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "RatSOL",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#f3eada",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fell.variable} ${fellSC.variable} ${garamond.variable} ${jetbrains.variable} ${jetbrainsSymbols.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SupportBanner />
        <Masthead />
        {children}
        <Colophon />
      </body>
    </html>
  );
}
