import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MotionObserver from "@/components/ui/MotionObserver";
import PopupManager from "@/components/popups/PopupManager";
import { getChrome } from "@/lib/wordpress/home";
import { getPopups } from "@/lib/wordpress/popups";
import { getAnnouncement } from "@/lib/wordpress/announcement";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import { OG_DEFAULT } from "@/lib/seo/defaults";
import { JsonLd, organisationSchema, websiteSchema } from "@/lib/seo/jsonLd";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "BVK Hydrotech";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bvkhydrotech.com";
const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-5ZLR8S6TXN";
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

const description =
  "Precision woven and knitted metal mesh for hydrogen electrolysers, fuel cells and industrial filtration.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Precision Mesh For Electrolysers & Fuel Cells`,
    template: `%s | ${siteName}`,
  },
  description,
  keywords: [
    "electrolyser mesh",
    "knitted mesh electrolyser",
    "gas diffusion layer mesh",
    "fuel cell electrode mesh",
    "green hydrogen mesh manufacturer",
    "nickel knitted mesh",
    "precision woven wire mesh India",
    "alkaline electrolyser GDL",
    "AEM electrolyser components",
    "BVK Hydrotech",
  ],
  authors: [{ name: "BVK Hydrotech India Pvt. Ltd." }],
  creator: "BVK Hydrotech",
  publisher: "BVK Hydrotech India Pvt. Ltd.",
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName,
    title: `${siteName} | Precision Mesh For Electrolysers & Fuel Cells`,
    description,
    images: [OG_DEFAULT],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Precision Mesh For Electrolysers & Fuel Cells`,
    description,
    images: [OG_DEFAULT.url],
  },
  alternates: { canonical: "/" },
  verification: { google: process.env.GOOGLE_SEARCH_CONSOLE_ID || "6ETcZqnd0BSusInB189NYtElNXP_5seVPue-lKUIWic" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Navigation and contact details are authored in WordPress, so the chrome is
  // fetched once here rather than in every route.
  const [{ menus, settings }, popups, announcement] = await Promise.all([
    getChrome(),
    getPopups(),
    getAnnouncement(),
  ]);

  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-ink font-sans antialiased">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        {/* Identity and site graph, declared once for every route. */}
        <JsonLd
          data={[
            organisationSchema({
              email: settings.email,
              phone: settings.phone,
              linkedin: settings.linkedin,
              tagline: settings.tagline,
            }),
            websiteSchema(),
          ]}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-surface focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>

        <div aria-hidden className="scroll-progress" />
        {announcement && <AnnouncementBar data={announcement} />}
        <Header />
        <main id="main-content">{children}</main>
        <Footer menus={menus} settings={settings} />
        <MotionObserver />
        <PopupManager popups={popups} />

        {gtmId && (
          <Script id="gtm-init" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}

        {/* Google Analytics (gtag.js), loaded after the page is interactive. */}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
