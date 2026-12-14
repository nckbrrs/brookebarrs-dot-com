import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RevealOnScroll } from "@/components/reveal-on-scroll";

// Montserrat (OFL, see fonts/montserrat-OFL.txt): the same variable-weight latin files, upright and
// italic, the old site served, so text sits exactly as it did. They have no "→"; like the old site,
// the browser picks a system font for that, so there's deliberately no fallback here.
const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/montserrat-latin-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-montserrat",
  adjustFontFallback: false,
  fallback: [],
});

// IvyMode, the heading face, is licensed through Adobe Fonts: this is the ID of a web project
// (fonts.adobe.com → Web Projects) that serves it to this site's domains.
const adobeFontsKit = process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT;

const title = "Brooke Barrs | NYC Designer, Photographer, & Home Chef";
const description = "Brooke Barrs is a graphic designer, photographer, and home chef living in Brooklyn, NY.";

export const metadata: Metadata = {
  metadataBase: new URL("https://brookebarrs.com"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website" },
  twitter: { card: "summary", title, description },
  icons: [
    { rel: "icon", url: "/favicon-light.png", media: "(prefers-color-scheme: light)" },
    { rel: "icon", url: "/favicon-dark.png", media: "(prefers-color-scheme: dark)" },
  ],
};

export const viewport: Viewport = {
  themeColor: "#f7f9f9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={montserrat.variable}>
      <head>
        {adobeFontsKit && <link rel="stylesheet" href={`https://use.typekit.net/${adobeFontsKit}.css`} />}
        <noscript>
          <style>{".reveal { opacity: 1; transform: none; }"}</style>
        </noscript>
      </head>
      <body>
        <Header />
        <main id="page">{children}</main>
        <Footer />
        <RevealOnScroll />
      </body>
    </html>
  );
}
