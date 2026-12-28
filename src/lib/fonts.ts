import { Mona_Sans } from "next/font/google";

/** One variable family. The width axis (75 to 125) carries the hero interaction. */
export const mona = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-mona",
});
