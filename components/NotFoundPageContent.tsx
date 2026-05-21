import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { NotFoundIllustration } from "@/components/NotFoundIllustration";
import { WEBINAR, WEBINAR_PATH } from "@/lib/seo";

export function NotFoundPageContent() {
  return (
    <div className="min-h-screen flex flex-col">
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

      <main className="flex-1 hero-mesh grid place-items-center">
        <div className="max-w-[1240px] mx-auto px-6 py-20 md:py-28 text-center w-full">
          <div className="relative inline-flex items-end gap-2 md:gap-4">
            <span className="err-num">4</span>
            <NotFoundIllustration />
            <span className="err-num">4</span>
          </div>

          <p className="eyebrow mt-6">Błąd 404</p>
          <h1 className="mt-3 text-[28px] md:text-[40px] lg:text-[44px] font-extrabold leading-[1.08] tracking-tight text-ink max-w-3xl mx-auto">
            Ta strona zgubiła się gdzieś między rezerwacjami.
          </h1>
          <p className="mt-4 text-[16px] md:text-[17px] text-ink/70 max-w-xl mx-auto leading-relaxed">
            Strona, której szukasz, nie istnieje lub została przeniesiona.
            Wróć na stronę webinaru albo napisz do nas — pomożemy.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button asChild variant="primary" size="lg">
              <Link href={WEBINAR_PATH}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="M19 12H5M11 18l-6-6 6-6" />
                </svg>
                Wróć na stronę webinaru
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <a
                href={WEBINAR.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Skontaktuj się z nami
              </a>
            </Button>
          </div>

          <p className="mt-10 text-[13px] text-ink/50">
            Wpisałeś dokładnie ten adres, a strona nadal nie działa?{" "}
            <a
              href="mailto:bok@kwhotel.pl"
              className="text-ink underline underline-offset-2 hover:text-brand-green"
            >
              Daj nam znać
            </a>
            .
          </p>
        </div>
      </main>

      <footer className="bg-gradient-to-br from-[#082238] to-[#0d4560] text-white">
        <div className="max-w-[1240px] mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/kwhotel-logo-white.svg"
              alt="KWHotel"
              width={120}
              height={34}
              className="h-8 w-auto"
            />
            <span className="text-white/50 text-[12.5px]">
              © 2026 · Wszelkie prawa zastrzeżone
            </span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/70">
            <Link href={WEBINAR_PATH} className="hover:text-white transition-colors">
              Strona webinaru
            </Link>
            <a
              href="mailto:bok@kwhotel.pl"
              className="hover:text-white transition-colors"
            >
              bok@kwhotel.pl
            </a>
            <a
              href="https://kwhotel.pl/polityka-prywatnosci/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Polityka prywatności
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
