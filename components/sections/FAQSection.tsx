import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Czy webinar jest bezpłatny?",
    a: "Tak, udział w webinarze jest w 100% bezpłatny. Wystarczy zarejestrować się przez formularz i otrzymasz link do dołączenia.",
  },
  {
    q: "Jak wziąć udział w webinarze?",
    a: "Po kliknięciu przycisku 'Zarezerwuj miejsce' przejdziesz do formularza rejestracyjnego. Link do webinaru zostanie wysłany na podany adres e-mail przed rozpoczęciem transmisji.",
  },
  {
    q: "Czy muszę być klientem KWHotel, żeby uczestniczyć?",
    a: "Nie. Webinar jest otwarty dla wszystkich hotelarzy i osób zarządzających obiektami noclegowymi, niezależnie od używanego systemu PMS.",
  },
  {
    q: "Czy będę mógł zadawać pytania prowadzącemu?",
    a: "Tak. Webinar odbywa się na żywo i przewidujemy sesję pytań i odpowiedzi. Możesz zadawać pytania na czacie przez cały czas trwania transmisji.",
  },
  {
    q: "Co z nagraniem, jeśli nie będę mógł wziąć udziału na żywo?",
    a: "Zarejestrowani uczestnicy otrzymają dostęp do nagrania po webinarze. Wystarczy zarejestrować się — nawet jeśli nie będziesz dostępny o 11:00.",
  },
  {
    q: "Czy automatyzacja jest rozwiązaniem dla małego hotelu?",
    a: "Tak. Podczas webinaru omówimy konkretne przykłady wdrożeń zarówno dla małych obiektów (10–30 pokoi), jak i dla większych hoteli z rozbudowaną recepcją. Pokażemy, od czego zacząć, żeby nie przepłacić.",
  },
  {
    q: "Czym różni się kiosk wewnętrzny od zewnętrznego?",
    a: "Kiosk wewnętrzny stoi w lobby i pozwala gościom samodzielnie się zameldować bez kolejki do recepcji. Kiosk zewnętrzny umożliwia check-in po godzinach otwarcia recepcji — dosłownie z zewnątrz budynku. Szczegóły omówimy podczas webinaru.",
  },
  {
    q: "Z jakimi zamkami hotelowymi integruje się KWHotel?",
    a: "KWHotel integruje się z wieloma popularnymi systemami zamków hotelowych. Listę partnerów i technologii zaprezentujemy na webinarze wraz z przykładami działania w systemie.",
  },
];

export function FAQSection() {
  return (
    <section
      id="faq"
      className="py-20 md:py-28 bg-paper"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2
              id="faq-heading"
              className="mt-3 text-[34px] md:text-[44px] font-extrabold leading-[1.05] text-ink"
            >
              Najczęstsze pytania
            </h2>
            <p className="mt-4 text-ink/70 text-[17px] leading-relaxed">
              Masz inne pytanie? Napisz do nas na{" "}
              <a
                href="mailto:bok@kwhotel.pl"
                className="text-brand-orange hover:underline font-medium"
              >
                bok@kwhotel.pl
              </a>
            </p>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger>{faq.q}</AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
