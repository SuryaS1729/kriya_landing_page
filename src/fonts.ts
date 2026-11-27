import localFont from "next/font/local";
import { Alegreya, Kalam, Source_Serif_4 } from "next/font/google";

export const recoleta = localFont({
  src: "./assets/fonts/Recoleta.woff2",
  variable: "--font-recoleta-family",
  display: "swap",
});

// The app's own reading faces, used by the in-page app replica and feature
// sections. All three sit below the fold, so they are not preloaded.
export const alegreya = Alegreya({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-alegreya-family",
  preload: false,
});

export const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-source-serif-family",
  preload: false,
});

export const kalam = Kalam({
  subsets: ["devanagari", "latin"],
  weight: ["300", "400"],
  variable: "--font-kalam-family",
  preload: false,
});
