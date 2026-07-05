import type { Metadata } from "next";
import { Grand_Hotel, Manrope, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { SITE } from "@/constants/site";
import "@/styles/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const grandHotel = Grand_Hotel({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-grand-hotel",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Café Wink — A story in every bite · Anand Vihar, New Delhi",
    template: "%s · Café Wink",
  },
  description: SITE.description,
  keywords: [
    "Café Wink",
    "cafe in Anand Vihar",
    "coffee shop New Delhi",
    "hand-rolled pasta Delhi",
    "wood-fired pizza Delhi",
    "book a table Anand Vihar",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "Café Wink — A story in every bite",
    description: SITE.description,
    images: [
      {
        url: "/images/storefront-day.jpg",
        width: 1360,
        height: 1020,
        alt: "Café Wink storefront with emerald scalloped awnings and warm string lights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Café Wink — A story in every bite",
    description: SITE.description,
    images: ["/images/storefront-day.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable} ${grandHotel.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-ink antialiased">
        {children}
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        {metaPixelId ? (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
