import type { Metadata } from "next";
import { Archivo, Fraunces } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
// Saved output of the Tweaks design panel. Imported after globals.css so it wins.
import "./tweaks.css";
import MotionRoot from "@/components/MotionRoot";
import ChapterInk from "@/components/ChapterInk";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

// Display: Fraunces. Headlines only, one weight, no italic.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

// Text: Archivo, the house body face. One variable file covers 400 to 600.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});


export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  // Meta Business verification — proves Umami Technologies Inc. owns umami.com.ph.
  // Keep it: Meta can re-check the domain, and removing this can un-verify it.
  other: {
    "facebook-domain-verification": "5ai92fwc5pdtoy6zwvhlx4a7a03pwe",
    // Google AdSense site verification (publisher pub-9511917277405501). /privacy
    // carries the ad-cookie disclosure AdSense requires; keep the two together.
    "google-adsense-account": "ca-pub-9511917277405501",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Umami",
    type: "website",
    locale: "en_PH",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${archivo.variable} h-full antialiased`}
    >
      <head>
        {/* Google AdSense. async: never blocks first paint. Which pages actually show
            ads is set in AdSense (Auto ads), not here. */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9511917277405501"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full bg-background text-foreground">
        {/* Without script, entrance animations would leave content at their start
            state; show everything in place instead. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <ChapterInk />
        <MotionRoot>{children}</MotionRoot>
        {/* Page views, sources and countries, cookieless. Switched on in the Vercel
            dashboard (Project > Analytics); until then it sends nothing. */}
        <Analytics />
        {/*
          Support chat bubble. Deliberately a one-line include of a script SERVED BY
          THE APP rather than a component in this repo: the widget and the endpoints
          it talks to live together in UmamiTech/Umami, so they can never drift out
          of step, and improving it never needs a redeploy here.

          It self-mounts in an isolated DOM tree, so it cannot inherit or leak any of this
          site's styling. If the app has no Telegram bridge configured, the script is
          served as a harmless no-op instead of 404ing.

          Plain <script> rather than next/script on purpose — no framework API, so
          nothing here to break on a Next upgrade.
        */}
        {/* The hero's live kitchen screen, the trial form and the chat bubble all talk to the app. */}
        <link rel="preconnect" href="https://app.umami.com.ph" />
        {/* Loaded once the page has finished loading and the browser is idle: the
            bubble is never needed for first paint, and as a plain async script it
            competed with the hero for the network and the main thread. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document,w=window;function go(){var s=d.createElement('script');s.async=true;s.src='https://app.umami.com.ph/api/support/public/widget.js';d.body.appendChild(s)}function idle(){if(w.requestIdleCallback)w.requestIdleCallback(go,{timeout:4000});else setTimeout(go,1500)}if(d.readyState==='complete')idle();else w.addEventListener('load',idle,{once:true})})()",
          }}
        />
        {/*
          Tweaks: live design panel, dev only (`next build` drops this branch).
          dev.bat starts its server, or `npm run tweaks` beside `npm run dev`.
          Knobs live in tweaks.config.json; saves land in src/app/tweaks.css.
          If the server isn't running the script 404s and nothing happens.
        */}
        {process.env.NODE_ENV === "development" && (
          <script defer src="http://127.0.0.1:4791/tweaks.js" />
        )}
      </body>
    </html>
  );
}
