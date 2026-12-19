import "./globals.css";
import { archivo, openSans } from "./fonts";
import SmoothScroll from "@/components/animation/SmoothScroll";
import HashScroll from "@/components/animation/HashScroll";
import ChatWidget from "@/components/chat/ChatWidget";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { ToastProvider } from "@/components/ui/Toast";
import { site } from "@/data/site";

const siteUrl = site.url;
const title = "Zenkro — Diseño y desarrollo web a medida";
const description =
  "Estudio de diseño y desarrollo web. Creamos sitios a medida, tiendas online e identidades digitales que convierten visitas en clientes.";
const ogImage = {
  url: "/bg.webp",
  width: 1672,
  height: 941,
  alt: "Zenkro — Diseño y desarrollo web",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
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
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/icon_16.ico", sizes: "16x16", type: "image/x-icon" },
      { url: "/icon_24.ico", sizes: "24x24", type: "image/x-icon" },
      { url: "/icon_32.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/icon_48.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon_64.ico", sizes: "64x64", type: "image/x-icon" },
      { url: "/icon_128.ico", sizes: "128x128", type: "image/x-icon" },
      { url: "/icon_256.ico", sizes: "256x256", type: "image/x-icon" },
    ],
    shortcut: "/icon_32.ico",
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
          <ChatWidget />
        </ToastProvider>
      </body>
    </html>
  );
}
