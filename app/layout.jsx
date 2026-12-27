import "./globals.css";
import Script from "next/script";
import { archivo, openSans } from "./fonts";
import SmoothScroll from "@/components/animation/SmoothScroll";
import HashScroll from "@/components/animation/HashScroll";
import ChatWidgetLoader from "@/components/chat/ChatWidgetLoader";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { ToastProvider } from "@/components/ui/Toast";
import { site } from "@/data/site";

const siteUrl = site.url;
const title = "Zenkro | Diseño y desarrollo web a medida";
const description =
  "Estudio de diseño y desarrollo web. Creamos sitios a medida, tiendas online e identidades digitales que convierten visitas en clientes.";
const ogImage = {
  url: "/og.webp",
  width: 1200,
  height: 630,
  type: "image/webp",
  alt: "Zenkro — Diseño y desarrollo web",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "diseño web",
    "desarrollo web",
    "estudio de diseño",
    "comercio electrónico",
    "identidad de marca",
    "SEO",
    "Zenkro",
  ],
  authors: [{ name: "Zenkro" }],
  creator: "Zenkro",
  publisher: "Zenkro",
  openGraph: {
    url: "/",
    title,
    description,
    locale: "es_ES",
    type: "website",
    siteName: "Zenkro",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
  icons: {
    icon: [
      { url: "/ico/logo-ico/icon_16.ico", sizes: "16x16", type: "image/x-icon" },
      { url: "/ico/logo-ico/icon_24.ico", sizes: "24x24", type: "image/x-icon" },
      { url: "/ico/logo-ico/icon_32.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/ico/logo-ico/icon_48.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/ico/logo-ico/icon_64.ico", sizes: "64x64", type: "image/x-icon" },
      { url: "/ico/logo-ico/icon_128.ico", sizes: "128x128", type: "image/x-icon" },
      { url: "/ico/logo-ico/icon_256.ico", sizes: "256x256", type: "image/x-icon" },
    ],
    shortcut: "/ico/logo-ico/icon_32.ico",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101316",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${openSans.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-P5T3QW7W"
          strategy="afterInteractive"
          async
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P5T3QW7W"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <a className="skipLink" href="#contenido">
          Saltar al contenido
        </a>
        <ToastProvider>
          <SmoothScroll />
          <HashScroll />
          {children}
          <ScrollToTop />
          <ChatWidgetLoader />
        </ToastProvider>
      </body>
    </html>
  );
}
