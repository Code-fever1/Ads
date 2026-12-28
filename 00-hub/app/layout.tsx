import type { Metadata } from "next";
import { Fraunces, Figtree } from "next/font/google";
import Link from "next/link";
import { JsonLd, NetworkBar } from "@/components/chrome";
import { PrivacyChoices } from "@/components/privacy-choices";
import { orgJsonLd, webSiteJsonLd } from "@/lib/jsonld";
import { ADSENSE_CLIENT_ID } from "@/lib/site";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const ui = Figtree({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://toolfolio.page"),
  title: {
    default: "Toolfolio",
    template: "%s · Toolfolio",
  },
  description:
    "Free online calculators and browser tools for pay, tax, loans, currency, developers and files. No sign-up, nothing uploaded.",
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/mark.png", type: "image/png" }],
    apple: "/mark.png",
  },
  other: {
    "google-adsense-account": "ca-pub-5974580626732926",
  },
};

/**
 * Google Consent Mode v2 defaults, set before Tag Manager loads.
 * Visitors in the EEA, UK and Switzerland start with everything denied until
 * they choose in Google's consent message (AdSense → Privacy & messaging),
 * which updates these values. Elsewhere, storage is granted by default.
 */
const consentRegions = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU",
  "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];
const consentDefaults =
  `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(consentRegions)},wait_for_update:500});` +
  `gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});` +
  `gtag('set','ads_data_redaction',true);`;

const footerTools = {
  "mortgage-calculator": "Mortgage calculator",
  "us-paycheck-calculator": "US paycheck calculator",
  "uk-take-home-pay-calculator": "UK take-home pay",
  "currency-converter": "Currency converter",
  "json-formatter": "JSON formatter",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${ui.variable} h-full`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}${consentDefaults}gtag('js',new Date());gtag('set','cookie_domain','toolfolio.page');if(location.pathname.indexOf('/embed/')!==0)(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MHVKR5DM');`,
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
        <NetworkBar current="hub" />
        <header className="site-header">
          <div className="wrap mast">
            <Link className="wordmark" href="/">
              <img src="/mark.png" alt="" width={32} height={32} />
              Toolfolio
            </Link>
            <nav aria-label="Main">
              <Link href="/news">News</Link>
              <a href="/ai">AI tools</a>
              <a href="/jobs">Jobs</a>
              <Link href="/holidays">Holidays</Link>
              <Link href="/tools" className="nav-cta">
                All tools
              </Link>
            </nav>
          </div>
        </header>
        <div className="wrap frame">{children}</div>
        <footer className="foot">
          <div className="wrap foot-inner">
            <div>
              <p className="foot-brand">Toolfolio</p>
              <p>
                Free tools from Toolfolio. Results are estimates for planning, not financial, tax or legal advice.
              </p>
            </div>
            <nav aria-label="Calculators" className="foot-col">
              {Object.entries(footerTools).map(([slug, label]) => (
                <Link key={slug} href={`/tools/${slug}`}>
                  {label}
                </Link>
              ))}
            </nav>
            <nav aria-label="Footer" className="foot-col">
              <Link href="/tools">All tools</Link>
              <Link href="/news">News</Link>
              <Link href="/salary">Salary after tax</Link>
              <Link href="/holidays">Holidays</Link>
              <Link href="/days-until">Countdowns</Link>
              <Link href="/week-number">Week number</Link>
              <Link href="/widgets">Widgets for your site</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/disclosure">Ads</Link>
              <PrivacyChoices />
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
