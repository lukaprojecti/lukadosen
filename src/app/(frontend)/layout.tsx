import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import "@/styles/cd-2027/projecti-tokens.css";
import "@/styles/cd-2027/lukadosen-theme-dunkel.css";
import "./landing-tokens.css";
import Sidebar from "@/components/Sidebar";
import SmoothScroll from "@/components/SmoothScroll";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import { SITE_MODE, isLanding } from "@/lib/siteMode";
import { SITE_NAME, SITE_URL, OG_IMAGES, OG_LOCALE, HOME_TITLE, HOME_DESCRIPTION } from "@/lib/seo";

// Nohemi only serves the dormant full mode. Not preloaded, so landing mode
// never downloads it (the browser fetches a font file only when it is used).
const nohemi = localFont({
  src: [
    { path: "../../fonts/Nohemi-Light.woff", weight: "300", style: "normal" },
    { path: "../../fonts/Nohemi-SemiBold.woff", weight: "600", style: "normal" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-nohemi",
});

// CD 2027 (landing mode). Host Grotesk carries the title in the first screen
// and is preloaded. Inter is subset to Latin, keeping opsz, calt, cv05, tnum.
const hostGrotesk = localFont({
  src: "../../fonts/cd-2027/HostGrotesk-Variable.woff2",
  weight: "300 800",
  display: "swap",
  variable: "--font-host-grotesk",
});

const inter = localFont({
  src: "../../fonts/cd-2027/InterVariable-latin.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | LUKA",
  },
  description: HOME_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: OG_LOCALE,
    siteName: SITE_NAME,
    url: SITE_URL,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: OG_IMAGES,
  },
};

// Dark browser chrome (mobile address bar) on the landing page: --neutral-900.
export const viewport: Viewport = isLanding ? { themeColor: "#101713" } : {};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const GA_ID = "G-E1M4KN3KLQ";

  // Google Analytics 4 (gtag.js), Vercel production only. NODE_ENV is also
  // "production" on preview builds, so it can't tell them apart.
  // Active in both site modes. The small inline stub defines gtag() and
  // queues events in dataLayer at once (button clicks, see TrackedLink); the
  // library itself loads when the page is idle (lazyOnload), so it is neither
  // preloaded in <head> nor competing with the first screen.
  const analytics =
    process.env.VERCEL_ENV === "production" ? (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="lazyOnload"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');`}
        </Script>
      </>
    ) : null;

  // Landing mode: no sidebar, no smooth scroll, no Payload query.
  if (isLanding) {
    return (
      <html
        lang="de-CH"
        data-site-mode={SITE_MODE}
        className={`${hostGrotesk.variable} ${inter.variable}`}
      >
        <body className="antialiased">
          {analytics}
          {children}
        </body>
      </html>
    );
  }

  // Fetch published letters count for the sidebar badge
  let lettersCount = 0;
  try {
    const payload = await getPayload({ config: configPromise });
    const { totalDocs } = await payload.find({
      collection: "letters",
      where: { _status: { equals: "published" } },
      limit: 0,
    });
    lettersCount = totalDocs;
  } catch {
    // Payload not yet ready (e.g. first boot / build time) — show no count
  }

  return (
    <html lang="en" data-site-mode={SITE_MODE}>
      <body className={`${nohemi.variable} antialiased`}>
        {analytics}

        <SmoothScroll />
        <Sidebar lettersCount={lettersCount} />
        <div className="content-panel">
          <div className="content-panel-spacer" />
          <div className="content-inner">{children}</div>
        </div>
      </body>
    </html>
  );
}
