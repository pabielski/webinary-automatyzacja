import { Button } from "@/components/ui/button";
import { WEBINAR } from "@/lib/seo";

export function RegisterSection() {
  return (
    <section
      id="rejestracja"
      className="py-20 md:py-28 hero-mesh"
      aria-labelledby="register-heading"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-white border border-[#ECE8DF] rounded-[20px] shadow-card overflow-hidden">
          <div className="grid md:grid-cols-12">
            {/* Left: event summary */}
            <div className="md:col-span-5 p-7 md:p-9 bg-ink text-white">
              <div className="text-[11px] uppercase tracking-widest text-white/50 font-semibold">
                Webinar — Automatyzacja hotelu
              </div>
              <h3 className="mt-3 font-jakarta font-bold text-[22px] leading-snug">
                Jak zautomatyzować rutynowe prace w hotelu i odciążyć
                recepcję
              </h3>

              <ul className="mt-7 space-y-3.5 text-[14px]">
                <li className="flex items-center gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="text-white/50 shrink-0"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  <span className="text-white/85">
                    <strong className="font-semibold text-white tnum">
                      2 czerwca 2026
                    </strong>{" "}
                    · poniedziałek
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="text-white/50 shrink-0"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  <span className="text-white/85">
                    <strong className="font-semibold text-white tnum">11:00</strong>{" "}
                    · około 60 minut
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="text-white/50 shrink-0"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                  <span className="text-white/85">
                    Prowadzi{" "}
                    <strong className="font-semibold text-white">
                      {WEBINAR.host}
                    </strong>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="text-white/50 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span className="text-white/85">
                    Sesja Q&amp;A — możliwość zadawania pytań na żywo
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="text-white/50 shrink-0"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v4l3 3" />
                  </svg>
                  <span className="text-white/85">
                    Nagranie dostępne dla zarejestrowanych uczestników
                  </span>
                </li>
              </ul>
            </div>

            {/* Right: CTA */}
            <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
              <p className="eyebrow">Rejestracja</p>
              <h2
                id="register-heading"
                className="mt-2 text-[34px] md:text-[42px] font-extrabold leading-[1.05] text-ink"
              >
                Zarezerwuj miejsce
              </h2>
              <p className="mt-3 text-ink/70 text-[16px] leading-relaxed">
                Udział w webinarze jest <strong className="font-semibold text-ink">w 100% bezpłatny</strong>.
                Kliknij i zarejestruj się w kilka sekund.
              </p>

              <ul className="mt-5 space-y-2.5 text-[15px] text-ink/75">
                <li className="flex items-center gap-2.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-brand-green shrink-0" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  Bez opłat, bez zobowiązań
                </li>
                <li className="flex items-center gap-2.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-brand-green shrink-0" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  Dostęp do nagrania po webinarze
                </li>
                <li className="flex items-center gap-2.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-brand-green shrink-0" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  Sesja pytań i odpowiedzi na żywo
                </li>
              </ul>

              <Button
                asChild
                variant="primary"
                size="lg"
                className="mt-7 w-full sm:w-auto self-start"
              >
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
              <p className="mt-3 text-[12.5px] text-ink/50">
                Bezpłatne · bez zobowiązań · 100% online
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
