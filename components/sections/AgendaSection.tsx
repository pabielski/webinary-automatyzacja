import { Button } from "@/components/ui/button";
import { WEBINAR } from "@/lib/seo";

const agendaItems = [
  {
    num: "01",
    color: "orange" as const,
    title: "Kioski hotelowe i recepcja samoobsługowa",
    points: [
      "Jak działa samodzielny check-in i check-out bez udziału recepcjonisty",
      "Jak obsługiwać rezerwacje z ulicy (także poza godzinami pracy recepcji)",
      "Jak gość może samodzielnie odebrać lub dokupić kartę do pokoju",
      "Różnice między kioskami wewnętrznymi, zewnętrznymi i gotówkowymi",
      "Jak automatyzacja pomaga przy brakach kadrowych i późnych przyjazdach",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 7h8M8 11h8M8 15h5" />
      </svg>
    ),
  },
  {
    num: "02",
    color: "green" as const,
    title: "Zamki hotelowe i automatyczny dostęp do pokoi",
    points: [
      "Integracje KWHotel z różnymi technologiami zamków hotelowych",
      "Otwieranie pokoi kartą, kodem lub brelokiem",
      "LIVE DEMO: meldunek w kiosku, wydanie karty i wejście do pokoju bez udziału recepcji",
      "Jak wygląda codzienna obsługa zamków z poziomu KWHotel",
      "Jak zachować elastyczność przy rozwoju lub zmianie dostawców automatyki",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <circle cx="12" cy="16" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: "03",
    color: "ink" as const,
    title: "Automatyzacja codziennej pracy hotelu",
    points: [
      "Automatyczne wiadomości e-mail i SMS do gości",
      "Organizacja pracy personelu z aplikacją Hotel CleanApp",
      "Jak ograniczyć liczbę rutynowych telefonów i pytań kierowanych do recepcji",
      "Jak usprawnić komunikację między recepcją a housekeepingiem",
      "Jak usprawnić obsługę gastronomii hotelowej",
      "Automatyzacja procesów przy małym zespole i rosnącej liczbie gości",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06A2 2 0 1 1 4.13 16.92l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.65 8.8a1.7 1.7 0 0 0-.34-1.87l-.06-.06A2 2 0 1 1 7.08 4.04l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9c.21.5.7.85 1.23.87H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1.13z" />
      </svg>
    ),
  },
];

const colorMap = {
  orange: {
    num: "text-brand-orange",
    iconBg: "bg-brand-orange/10 text-brand-orange",
    dot: "bg-brand-orange",
    glow: "bg-brand-orange/10",
  },
  green: {
    num: "text-brand-green",
    iconBg: "bg-brand-green/10 text-brand-green",
    dot: "bg-brand-green",
    glow: "bg-brand-green/10",
  },
  ink: {
    num: "text-ink",
    iconBg: "bg-ink/[.06] text-ink",
    dot: "bg-ink/60",
    glow: "bg-ink/[.05]",
  },
};

export function AgendaSection() {
  return (
    <section
      id="agenda"
      className="py-20 md:py-28"
      aria-labelledby="agenda-heading"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-3xl">
          <p className="eyebrow">Agenda</p>
          <h2
            id="agenda-heading"
            className="mt-3 text-[34px] md:text-[44px] font-extrabold leading-[1.05] text-ink"
          >
            Co pokażemy podczas webinaru?
          </h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-3 gap-6">
          {agendaItems.map((item) => {
            const c = colorMap[item.color];
            return (
              <article
                key={item.num}
                className="bg-white border border-[#ECE8DF] rounded-[20px] p-7 relative overflow-hidden"
              >
                <div
                  className={`absolute -top-12 -right-12 w-44 h-44 rounded-full ${c.glow}`}
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-5">
                    <span
                      className={`font-jakarta font-bold text-[14px] tracking-widest ${c.num}`}
                    >
                      {item.num}
                    </span>
                    <span className="hairline flex-1" aria-hidden="true" />
                  </div>
                  <div
                    className={`w-12 h-12 rounded-xl ${c.iconBg} grid place-items-center mb-5`}
                  >
                    {item.icon}
                  </div>
                  <h3 className="font-jakarta font-bold text-[20px] text-ink leading-snug">
                    {item.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[14.5px] text-ink/75 leading-relaxed">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span
                          className={`mt-2 h-1 w-1 rounded-full ${c.dot} shrink-0`}
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild variant="primary" size="lg">
            <a
              href={WEBINAR.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Zarezerwuj miejsce
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
