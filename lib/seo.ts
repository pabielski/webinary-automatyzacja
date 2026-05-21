export const SITE_ORIGIN = "https://webinary.kwhotel.com";

export const WEBINAR_SLUG =
  "jak-zautomatyzowac-rutynowe-prace-w-hotelu-i-odciazyc-recepcje";

/** Ścieżka strony landingowej (ze slashem końcowym — trailingSlash: true). */
export const WEBINAR_PATH = `/pl/${WEBINAR_SLUG}/`;

/** Kanoniczny URL strony webinaru. */
export const SITE_URL = `${SITE_ORIGIN}${WEBINAR_PATH}`;

export const WEBINAR = {
  title: "Jak zautomatyzować rutynowe prace w hotelu i odciążyć recepcję",
  shortTitle: "Automatyzacja pracy hotelu — Webinar KWHotel",
  date: "2 czerwca 2026",
  dateFull: "2 czerwca 2026, poniedziałek",
  time: "11:00",
  duration: "~60 minut",
  host: "Kajetan Woyciechowski",
  registrationUrl:
    "https://webinar.getresponse.com/M36xo/jak-zautomatyzowac-rutynowe-prace-w-hotelu-i-odciazyc-recepcje/",
  contactUrl:
    "https://technologie-hotelarskie.paperform.co/?location=webinar-jak-zautomatyzowac-rutynowe-prace-w-hotelu",
  academyUrl: "https://www.facebook.com/groups/akademiakwhotel",
} as const;

export const webinarMetadata = {
  title: `${WEBINAR.title} — Webinar KWHotel`,
  description:
    "Bezpłatny webinar 2 czerwca. Zobacz, jak automatyzacja recepcji hotelowej, samoobsługowy check-in, kioski hotelowe i zamki hotelowe mogą odciążyć Twój zespół i poprawić obsługę gości.",
  keywords: [
    WEBINAR_SLUG,
    "jak zautomatyzować rutynowe prace w hotelu",
    "odciążyć recepcję hotelu",
    "automatyzacja recepcji hotelowej",
    "samoobsługowy check-in",
    "kioski hotelowe",
    "zamki hotelowe",
    "system hotelowy KWHotel",
    "automatyzacja pracy hotelu",
    "webinar dla hotelarzy",
    "recepcja samoobsługowa",
    "automatyczny check-in hotel",
    "KWHotel webinar",
  ],
  openGraph: {
    title: WEBINAR.title,
    description:
      "Bezpłatny webinar 2 czerwca z Kajetanem Woyciechowskim. Kioski, zamki, samoobsługowy check-in i automatyzacja pracy hotelu w systemie KWHotel.",
    url: SITE_URL,
    siteName: "KWHotel",
    locale: "pl_PL" as const,
    type: "website" as const,
    images: [
      {
        url: `${SITE_ORIGIN}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Webinar KWHotel — Automatyzacja pracy hotelu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Jak zautomatyzować rutynowe prace w hotelu — Webinar KWHotel",
    description:
      "Bezpłatny webinar 2 czerwca. Kioski, zamki, samoobsługowy check-in w systemie KWHotel.",
    images: [`${SITE_ORIGIN}/og-image.jpg`],
    creator: "@KWHotel",
  },
};

export const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: WEBINAR.title,
  startDate: "2026-06-02T11:00:00+02:00",
  endDate: "2026-06-02T12:00:00+02:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  location: {
    "@type": "VirtualLocation",
    url: SITE_URL,
  },
  organizer: {
    "@type": "Organization",
    name: "KWHotel",
    url: "https://kwhotel.pl",
    logo: `${SITE_ORIGIN}/kwhotel-logo.svg`,
  },
  performer: {
    "@type": "Person",
    name: WEBINAR.host,
    jobTitle: "Ekspert ds. automatyzacji hotelowej, KWHotel",
  },
  description:
    "Bezpłatny webinar dla hotelarzy. Automatyzacja recepcji hotelowej, samoobsługowy check-in, kioski hotelowe i zamki hotelowe w systemie KWHotel.",
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "PLN",
    url: WEBINAR.registrationUrl,
    availability: "https://schema.org/InStock",
    validFrom: "2026-01-01",
  },
  image: `${SITE_ORIGIN}/og-image.jpg`,
  url: SITE_URL,
} as const;
