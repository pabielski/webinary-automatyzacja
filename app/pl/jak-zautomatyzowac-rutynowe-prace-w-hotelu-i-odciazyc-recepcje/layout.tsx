import type { Metadata } from "next";
import { SITE_URL, webinarMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: webinarMetadata.title,
  description: webinarMetadata.description,
  keywords: [...webinarMetadata.keywords],
  openGraph: webinarMetadata.openGraph,
  twitter: webinarMetadata.twitter,
  alternates: {
    canonical: SITE_URL,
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
};

export default function WebinarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
