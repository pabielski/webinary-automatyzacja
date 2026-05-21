import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import "./globals.css";
import { SITE_ORIGIN, eventJsonLd } from "@/lib/seo";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--next-font-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--next-font-poppins",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    template: "%s — KWHotel",
    default: "KWHotel — Webinary",
  },
  authors: [{ name: "KWHotel", url: "https://kwhotel.pl" }],
  creator: "KWHotel",
  publisher: "KWHotel",
  icons: {
    icon: "/kwhotel-logo.svg",
    shortcut: "/kwhotel-logo.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pl"
      className={`${jakartaSans.variable} ${poppins.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
