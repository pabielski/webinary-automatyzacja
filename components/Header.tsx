import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WEBINAR, WEBINAR_PATH } from "@/lib/seo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-black/5">
      <div className="max-w-[1240px] mx-auto px-6 flex items-center justify-between h-[68px]">
        <Link href={WEBINAR_PATH} className="flex items-center gap-2 shrink-0">
          <Image
            src="/logo-2.webp"
            alt="KWHotel"
            width={150}
            height={40}
            priority
            className="h-12 w-auto"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[14px] text-ink/80">
          <a href="#agenda" className="hover:text-ink transition-colors">
            Agenda
          </a>
          <a href="#dla-kogo" className="hover:text-ink transition-colors">
            Dla kogo
          </a>
          <a href="#sprawdzi-sie" className="hover:text-ink transition-colors">
            Dla obiektu
          </a>
        </nav>

        <Button asChild variant="secondary" size="sm">
          <a
            href={WEBINAR.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Zarezerwuj miejsce
          </a>
        </Button>
      </div>
    </header>
  );
}
