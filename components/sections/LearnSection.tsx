import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { WEBINAR } from "@/lib/seo";

const learnings = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 7h8M8 11h8M8 15h5" />
      </svg>
    ),
    text: "Jak krok po kroku wdrożyć samoobsługowy check-in w hotelu",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    text: "Jak dobrać kiosk hotelowy do specyfiki i wielkości obiektu",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <circle cx="12" cy="16" r="1.4" fill="currentColor" />
      </svg>
    ),
    text: "Jak zintegrować zamki hotelowe z systemem KWHotel",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
    text: "Jak zautomatyzować komunikację z gośćmi (e-mail, SMS)",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M21 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    text: "Jak zorganizować pracę personelu przez aplikację Hotel CleanApp",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    text: "Od czego zacząć i jak uniknąć kosztownych błędów przy wdrożeniu",
  },
];

const benefits = [
  "Obsługuj nocne przyjazdy bez dodatkowego personelu",
  "Skróć czas meldunku z kilku minut do 30 sekund",
  "Zmniejsz liczbę telefonów do recepcji nawet o 70%",
  "Uwolnij recepcjonistów od powtarzalnych, rutynowych zadań",
  "Zapewnij gościom obsługę 24/7 bez wzrostu kosztów",
  "Usprawnij przepływ informacji z housekeepingiem",
];

export function LearnSection() {
  return (
    <section
      id="naucz-sie"
      className="py-20 md:py-28 bg-paper"
      aria-labelledby="learn-heading"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: learnings */}
          <div className="lg:col-span-7">
            <p className="eyebrow">Konkretna wiedza</p>
            <h2
              id="learn-heading"
              className="mt-3 text-[34px] md:text-[44px] font-extrabold leading-[1.05] text-ink"
            >
              Czego nauczysz się{" "}
              <span className="text-brand-orange">na webinarze?</span>
            </h2>
            <p className="mt-4 text-ink/70 text-[17px] leading-relaxed">
              Wiedzę, którą możesz zastosować już następnego dnia w swoim obiekcie.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 gap-4">
              {learnings.map((item, i) => (
                <li key={i}>
                  <Card className="p-5 flex items-start gap-4 h-full">
                    <span className="w-10 h-10 rounded-xl bg-brand-orange/10 text-brand-orange grid place-items-center shrink-0 mt-0.5">
                      {item.icon}
                    </span>
                    <p className="text-[14.5px] text-ink/85 leading-snug pt-1">
                      {item.text}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: benefits checklist */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-ink to-ink-soft rounded-[20px] p-8 text-white">
              <p className="text-[11px] uppercase tracking-[.18em] font-semibold text-white/50 mb-3">
                Korzyści dla hotelarza
              </p>
              <h3 className="font-jakarta font-bold text-[22px] leading-snug mb-6">
                Po webinarze będziesz wiedzieć,{" "}
                <span className="text-brand-orange">co zmienić</span>
              </h3>
              <ul className="space-y-3.5">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-brand-green/20 text-brand-green grid place-items-center shrink-0">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        aria-hidden="true"
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    <p className="text-[14.5px] text-white/85 leading-snug">
                      {benefit}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-white/10">
                <Button
                  asChild
                  variant="primary"
                  className="w-full h-12 text-[15px]"
                >
                  <a
                    href={WEBINAR.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Zarezerwuj bezpłatne miejsce
                    <svg
                      width="15"
                      height="15"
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
                <p className="mt-2 text-center text-[12px] text-white/40">
                  Bezpłatne · 2 czerwca · 11:00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
