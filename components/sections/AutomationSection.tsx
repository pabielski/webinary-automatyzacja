import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WEBINAR } from "@/lib/seo";

const examples = [
  "małych hoteli i pensjonatów",
  "apartamentów i obiektów bezobsługowych",
  "większych obiektów z rozbudowaną recepcją",
  "hoteli z gastronomią i dodatkowymi usługami",
];

const insights = [
  {
    text: "od czego najlepiej zacząć automatyzację",
    color: "bg-brand-green/70",
  },
  {
    text: "które rozwiązania dają największe efekty",
    color: "bg-brand-green/70",
  },
  {
    text: "jak uniknąć niepotrzebnych kosztów i komplikacji",
    color: "bg-brand-green/70",
  },
];

export function AutomationSection() {
  return (
    <section
      id="sprawdzi-sie"
      className="py-20 md:py-28"
      aria-labelledby="automation-heading"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-3xl">
          <p className="eyebrow">Praktyka</p>
          <h2
            id="automation-heading"
            className="mt-3 text-[34px] md:text-[44px] font-extrabold leading-[1.05] text-ink"
          >
            Czy automatyzacja sprawdzi się{" "}
            <span className="text-brand-orange">w Twoim obiekcie?</span>
          </h2>
          <p className="mt-4 text-ink/70 text-[17px] leading-relaxed">
            Podczas webinaru pokażemy przykłady zastosowań zarówno dla:
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-6">
          <Card className="p-7 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-9 h-9 rounded-lg bg-brand-orange/10 text-brand-orange grid place-items-center">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </span>
              <h3 className="font-jakarta font-bold text-[18px] text-ink">
                Pokażemy przykłady dla:
              </h3>
            </div>
            <ul className="space-y-3.5">
              {examples.map((example) => (
                <li key={example} className="flex items-start gap-3">
                  <span
                    className="mt-[7px] w-1.5 h-1.5 rounded-full bg-ink/40 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-[15px] text-ink/85">{example}</p>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-7 md:p-8 bg-gradient-to-br from-paper-warm to-white">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-9 h-9 rounded-lg bg-brand-green/10 text-brand-green grid place-items-center">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <path d="M9 12l2 2 4-4" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
              </span>
              <h3 className="font-jakarta font-bold text-[18px] text-ink">
                Powiemy również:
              </h3>
            </div>
            <ul className="space-y-3.5">
              {insights.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <span
                    className={`mt-[7px] w-1.5 h-1.5 rounded-full ${item.color} shrink-0`}
                    aria-hidden="true"
                  />
                  <p className="text-[15px] text-ink/85">{item.text}</p>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-[#ECE8DF]">
              <Button asChild variant="primary" className="w-full h-11 text-[15px]">
                <a
                  href={WEBINAR.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Zarezerwuj miejsce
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
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
