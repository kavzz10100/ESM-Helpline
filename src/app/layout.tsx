import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileStickyCta from "@/components/MobileStickyCta";
import AnalyticsScripts from "@/components/AnalyticsScripts";
import { LanguageProvider } from "@/context/LanguageContext";
import AutoPageTranslator from "@/components/i18n/AutoPageTranslator";
import { DESCRIPTION, SITE_NAME, SITE_URL, site } from "@/lib/site";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} – Ex-Servicemen Pension, ECHS & SPARSH Help`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: "/",
    title: `${SITE_NAME} – Ex-Servicemen Pension, ECHS & SPARSH Help`,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} – Ex-Servicemen Pension, ECHS & SPARSH Help`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} – Ex-Servicemen Pension, ECHS & SPARSH Help`,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: site.googleVerification ? { google: site.googleVerification } : undefined,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#183D2B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(location.pathname.indexOf('/admin')===0)return;var s=localStorage.getItem('esm_preferred_lang');if(!s){var m=document.cookie.match(/(?:^|;\\s*)esm_lang=([^;]+)/);s=m?decodeURIComponent(m[1]):'';}if(s==='ta'||s==='te'||s==='ml'||s==='kn'||s==='hi'){document.documentElement.lang=s;document.documentElement.setAttribute('data-i18n-pending','1');setTimeout(function(){document.documentElement.removeAttribute('data-i18n-pending');},320);}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-paper text-ink" suppressHydrationWarning>
        <LanguageProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-[#183D2B]"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileStickyCta />
          <AutoPageTranslator />
        </LanguageProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}
