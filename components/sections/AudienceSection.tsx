import { Button } from "@/components/ui/button";
import { WEBINAR } from "@/lib/seo";

const audienceItems = [
  {
    color: "orange",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 21V8l9-5 9 5v13" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
    text: "właścicieli hoteli i apartamentów",
  },
  {
    color: "green",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M17 11a2.5 2.5 0 1 0 0-5" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M16 20c0-2.5 1.5-4.5 4-5" />
      </svg>
    ),
    text: "managerów obiektów noclegowych",
  },
  {
    color: "orange",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M21 21v-2a4 4 0 0 0-3-3.87" />
      </svg>
    ),
    text: "obiektów z ograniczoną liczbą recepcjonistów",
  },
  {
    color: "ink",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    text: "hoteli obsługujących późne check-iny",
  },
  {
    color: "green",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="M7 14l3-3 3 3 5-5" />
      </svg>
    ),
    text: "osób planujących automatyzację recepcji",
  },
  {
    color: "ink",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 7h16M4 12h10M4 17h16" />
      </svg>
    ),
    text: "obiektów szukających sposobów na usprawnienie codziennej pracy",
  },
];

const colorMap = {
  orange: "bg-brand-orange/10 text-brand-orange",
  green: "bg-brand-green/10 text-brand-green",
  ink: "bg-ink/[.06] text-ink",
};

export function AudienceSection() {
  return (
    <section
      id="dla-kogo"
      className="py-20 md:py-28 bg-paper"
      aria-labelledby="audience-heading"
    >
      <div className="max-w-[1240px] mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="eyebrow">Dla kogo</p>
          <h2
            id="audience-heading"
            className="mt-3 text-[34px] md:text-[44px] font-extrabold leading-[1.05] text-ink"
          >
            Dla kogo jest nasz webinar?
          </h2>
          <p className="mt-4 text-ink/70 text-[17px] leading-relaxed">
            Wydarzenie będzie szczególnie przydatne dla:
          </p>
          <Button asChild variant="primary" className="mt-7">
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

        <div className="lg:col-span-7">
          <ul className="grid sm:grid-cols-2 gap-3.5">
            {audienceItems.map((item) => (
              <li
                key={item.text}
                className="bg-white border border-[#ECE8DF] rounded-[16px] p-5 flex items-start gap-4"
              >
                <span
                  className={`w-10 h-10 rounded-lg ${colorMap[item.color as keyof typeof colorMap]} grid place-items-center shrink-0`}
                >
                  {item.icon}
                </span>
                <p className="text-[15px] text-ink/90 leading-snug pt-1.5">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
