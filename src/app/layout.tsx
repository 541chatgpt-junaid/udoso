import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IconGradientDefs } from "@/components/Icon";
import { CookieBanner } from "@/components/CookieBanner";
import { ClickTracking } from "@/components/ClickTracking";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { GoogleTagManagerNoScript, GoogleTagManagerScript } from "@/components/GoogleTagManager";
import { siteConfig } from "@/config/site";
import "./globals.css";

// Self-hosted (OFL-1.1) variable fonts, so builds never depend on fetching Google Fonts.
const inter = localFont({
  src: "./fonts/inter-latin-variable.woff2",
  weight: "400 600",
  display: "swap",
  variable: "--font-inter",
});
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-variable.woff2",
  weight: "600 800",
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  formatDetection: { telephone: false, email: false, address: false },
  // Google Search Console ownership verification (HTML tag method).
  // Pinterest domain verification renders as <meta name="p:domain_verify" ...>.
  verification: {
    google: "PlJJbT-vtOl8c7wHGFiffr6_t_7sSwKuBsTTxN2Oe0E",
    other: { "p:domain_verify": "61b268b5f6922e0cf57a14ade175bcaa" },
  },
};

export const viewport: Viewport = {
  themeColor: "#6900AD",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <GoogleTagManagerNoScript />
        <GoogleTagManagerScript />
        <IconGradientDefs />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-brand focus:shadow-soft"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <ClickTracking />
        <CookieBanner />
      </body>
    </html>
  );
}
