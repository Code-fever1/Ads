import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Libre_Baskerville } from "next/font/google";
import { JsonLd, NetworkBar, SiteFooter, SiteHeader } from "@/components/chrome";
import { orgJsonLd, webSiteJsonLd } from "@/lib/jsonld";
import { ADSENSE_CLIENT_ID } from "@/lib/site";
import "./globals.css";

const ui = Atkinson_Hyperlegible({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const essay = Libre_Baskerville({
  variable: "--font-essay",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const description =
  "Live software and machine-learning jobs from public APIs. Electrical and embedded titles appear when the feeds list them. Rolepaper is not the employer — apply on the original posting.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rolepaper.toolfolio.page"),
  title: {
    default: "Rolepaper · live software jobs",
    template: "%s · Rolepaper",
  },
  description,
  applicationName: "Rolepaper",
  authors: [{ name: "Rolepaper", url: "https://rolepaper.toolfolio.page" }],
  creator: "Rolepaper",
  publisher: "Toolfolio",
  category: "jobs",
  keywords: [
    "software engineer jobs",
    "remote developer jobs",
    "machine learning jobs",
    "frontend developer jobs",
    "electrical engineer jobs",
  ],
  openGraph: {
    title: "Rolepaper · live software jobs",
    description,
    url: "https://rolepaper.toolfolio.page",
    siteName: "Rolepaper",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rolepaper · live software jobs",
    description,
  },
  alternates: {
    types: { "application/rss+xml": "/feed.xml" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/mark.png", type: "image/png" }],
    apple: "/mark.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${ui.variable} ${essay.variable} h-full`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('set','cookie_domain','toolfolio.page');(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MHVKR5DM');`,
          }}
        />
        {ADSENSE_CLIENT_ID ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body className="min-h-full">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MHVKR5DM"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <JsonLd data={orgJsonLd()} />
        <JsonLd data={webSiteJsonLd()} />
        <div className="wrap">
          <NetworkBar current="rolepaper" />
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
