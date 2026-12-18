import localFont from "next/font/local";

export const archivo = localFont({
  src: "./fonts/archivo-variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  adjustFontFallback: false,
});

export const openSans = localFont({
  src: "./fonts/open-sans-variable.woff2",
  weight: "300 800",
  style: "normal",
  display: "swap",
  variable: "--font-open-sans",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});
