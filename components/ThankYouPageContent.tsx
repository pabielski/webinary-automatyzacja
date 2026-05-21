import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WEBINAR, WEBINAR_PATH } from "@/lib/seo";

function ArrowIcon() {
  return (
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
  );
}

export function ThankYouPageContent() {
  return (
    <div className="flex flex-col">
      <header className="bg-white border-b border-black/5">
        <div className="max-w-[1240px] mx-auto px-6 flex items-center justify-between h-[68px]">
          <Link href={WEBINAR_PATH} className="flex items-center gap-2 shrink-0">
            <Image
              src="/logo-2.webp"
              alt="KWHotel"
              width={120}
              height={40}
              priority
              className="h-9 w-auto"
            />
          </Link>
          <Button asChild variant="secondary" size="sm">
            <a
              href={WEBINAR.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Skontaktuj się
            </a>
          </Button>
        </div>
      </header>

      <main className="hero-mesh">
        <section className="max-w-[1240px] mx-auto px-6 py-20 md:py-28 lg:py-32 text-center">
          <div className="inline-grid place-items-center w-20 h-20 rounded-full bg-brand-green/15 mb-7">
            <div className="w-14 h-14 rounded-full bg-brand-green grid place-items-center [box-shadow:0_10px_30px_-10px_rgba(21,168,98,0.6)]">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5L20 7" />
              </svg>
            </div>
          </div>

          <h1 className="font-jakarta font-extrabold text-[36px] md:text-[56px] lg:text-[64px] leading-[1.05] tracking-tight text-ink max-w-4xl mx-auto">
            Dziękujemy <span className="block">za zapis na webinar!</span>
          </h1>
          <p className="mt-5 text-[16px] md:text-[18px] text-ink/70 max-w-xl mx-auto leading-relaxed">
            Szczegóły otrzymasz na e-mail. Do zobaczenia{" "}
            <strong className="font-semibold text-ink">
              2 czerwca o {WEBINAR.time}
            </strong>
            .
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button asChild variant="primary" size="lg">
              <a
                href={WEBINAR.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Skontaktuj się z nami
                <ArrowIcon />
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href={WEBINAR_PATH}>Wróć na stronę webinaru</Link>
            </Button>
          </div>
          <p className="mt-4 text-[13px] text-ink/55">
            Masz pytania o automatyzację? Napisz do nas — odpowiemy w 1 dzień
            roboczy.
          </p>
        </section>

        <section className="max-w-[1240px] mx-auto px-6 pb-12 md:pb-14">
          <div className="bg-white border border-[#ECE8DF] rounded-[20px] p-7 md:p-10 max-w-5xl mx-auto bg-gradient-to-br from-[#EEF4FB] to-[#E5EEF8] relative overflow-hidden">
            <div
              className="absolute -top-12 -right-10 w-56 h-56 rounded-full bg-[#1877F2]/8 hidden md:block"
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:gap-8 lg:gap-10">
              <div className="w-16 h-16 rounded-2xl bg-[#1877F2] grid place-items-center shadow-lg shrink-0">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="white"
                  aria-hidden="true"
                >
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0 0 22 12z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="eyebrow">Społeczność</p>
                <h2 className="mt-2 font-jakarta font-bold text-[22px] md:text-[26px] text-ink leading-tight max-w-xl">
                  Dołącz do Akademii KWHotel na Facebooku
                </h2>
                <p className="mt-2 text-[14.5px] md:text-[15px] text-ink/70 max-w-2xl leading-relaxed">
                  Wymieniaj się wiedzą z innymi KWHotelarzami i bądź na bieżąco
                  z aktualizacjami.
                </p>
              </div>
              <Button
                asChild
                variant="ghost"
                className="w-full md:w-auto shrink-0 whitespace-nowrap px-6 md:px-7 border-ink/15 hover:bg-ink hover:text-white hover:border-ink"
              >
                <a
                  href={WEBINAR.academyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dołącz do grupy
                  <ArrowIcon />
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gradient-to-br from-[#082238] to-[#0d4560] text-white">
        <div className="max-w-[1240px] mx-auto px-6 py-14">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <Image
                src="/logo.webp"
                alt="KWHotel"
                width={120}
                height={34}
                className="h-9 w-auto"
              />
              <p className="mt-4 text-white/70 text-[14px] leading-relaxed max-w-md">
                Rozwiązujemy problemy hotelarzy.
              </p>
            </div>
            <div className="md:col-span-3">
              <h4 className="text-[12px] uppercase tracking-[.16em] font-semibold text-white/60 mb-4">
                Linki
              </h4>
              <ul className="space-y-2 text-[14px]">
                <li>
                  <Link
                    href={WEBINAR_PATH}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Strona webinaru
                  </Link>
                </li>
                <li>
                  <a
                    href={WEBINAR.academyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Akademia KWHotel
                  </a>
                </li>
                <li>
                  <a
                    href={WEBINAR.contactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Skontaktuj się
                  </a>
                </li>
              </ul>
            </div>
            <div className="md:col-span-4">
              <h4 className="text-[12px] uppercase tracking-[.16em] font-semibold text-white/60 mb-4">
                Kontakt
              </h4>
              <ul className="space-y-2 text-[14px] text-white/80">
                <li>ul. Zbożowa 3, 30-002 Kraków</li>
                <li>
                  <a
                    href="tel:+48123337878"
                    className="hover:text-white transition-colors"
                  >
                    +48 12 333 78 78
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:bok@kwhotel.pl"
                    className="hover:text-white transition-colors"
                  >
                    bok@kwhotel.pl
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-white/60">
            <p>© 2026 KWHotel. Wszelkie prawa zastrzeżone.</p>
            <div className="flex gap-5">
              <a
                href="https://kwhotel.pl/polityka-prywatnosci/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Polityka prywatności
              </a>
              <a
                href="https://kwhotel.pl"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Pliki cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
