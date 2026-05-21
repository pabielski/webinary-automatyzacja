import Image from "next/image";
import Link from "next/link";
import { WEBINAR } from "@/lib/seo";

export function Footer() {
  return (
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
            <p className="mt-4 text-white/70 text-[14px] leading-relaxed max-w-sm">
              Rozwiązujemy problemy hotelarzy.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[12px] uppercase tracking-[.16em] font-semibold text-white/60 mb-4">
              Linki
            </h4>
            <ul className="space-y-2 text-[14px]">
              <li>
                <a
                  href="#agenda"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Agenda
                </a>
              </li>
              <li>
                <a
                  href="#dla-kogo"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Dla kogo
                </a>
              </li>
              <li>
                <a
                  href="#rejestracja"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Rejestracja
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
          <p>© 2025 KWHotel. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-5">
            <Link
              href="https://kwhotel.pl/polityka-prywatnosci/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Polityka prywatności
            </Link>
            <Link
              href="https://kwhotel.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Pliki cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
