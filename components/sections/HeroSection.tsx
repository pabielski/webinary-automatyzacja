"use client";

import { useState } from "react";
import Image from "next/image";
import { WEBINAR } from "@/lib/seo";

type HeroVariant = "a" | "b" | "c";

const VARIANTS: { id: HeroVariant; label: string; hint: string }[] = [
  { id: "a", label: "A", hint: "centrum" },
  { id: "b", label: "B", hint: "obraz + ticket" },
  { id: "c", label: "C", hint: "obraz + CTA" },
];

//   = non-breaking space — zapobiega wiszącej literze "i" na końcu linii
const points = [
  "jak obsługiwać nocne przyjazdy bez obecności recepcjonisty",
  "jak ograniczyć liczbę telefonów i powtarzalnych pytań od gości",
  "jak umożliwić gościom samodzielny check-in i check-out",
  "jak połączyć kioski, zamki i automatyzację z systemem KWHotel",
  "jak usprawnić komunikację z personelem i housekeepingiem",
  "jak ograniczyć chaos operacyjny w codziennej pracy hotelu",
];

const pointsShort = [
  "nocne przyjazdy bez recepcjonisty",
  "mniej telefonów do recepcji",
  "samodzielny check-in i check-out",
  "kioski i zamki w KWHotel",
  "komunikacja z housekeepingiem",
  "mniej chaosu operacyjnego",
];

/* ─── Shared sub-components ─────────────────────────────────────── */

function LiveBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur ring-1 ring-black/5 px-3 py-1.5 text-[12px] font-medium text-ink/80">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
      Webinar · poniedziałek, 2 czerwca · 11:00
    </div>
  );
}

function CtaButton({ className }: { className?: string }) {
  return (
    <a
      href={WEBINAR.registrationUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 bg-brand-orange text-white font-medium rounded-xl px-6 py-3.5 text-[15px] [box-shadow:0_10px_24px_-10px_rgba(242,97,33,0.6)] hover:bg-brand-orange-dark hover:-translate-y-px transition-all ${className ?? ""}`}
    >
      Zarezerwuj miejsce
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}

function TicketCard() {
  return (
    <div className="bg-white border border-[#ECE8DF] rounded-[20px] overflow-hidden [box-shadow:0_1px_3px_rgba(11,40,69,.05),0_20px_40px_-20px_rgba(11,40,69,.18)]">
      <div className="grid grid-cols-3 divide-x divide-black/5 text-center">
        {[
          { label: "Data", val: "02.06", sub: "poniedziałek" },
          { label: "Godzina", val: "11:00", sub: "czas polski" },
          { label: "Czas", val: "~60 min", sub: "online" },
        ].map(({ label, val, sub }) => (
          <div key={label} className="py-5">
            <div className="text-[11px] uppercase tracking-wider text-ink/50">{label}</div>
            <div className="mt-1 font-jakarta font-bold text-ink tnum">{val}</div>
            <div className="text-[11px] text-ink/50 mt-0.5">{sub}</div>
          </div>
        ))}
      </div>
      <div className="px-6 py-5 bg-[#FFF7F0] border-t border-black/5">
        <CtaButton className="w-full justify-center" />
        <p className="mt-2.5 text-center text-[12px] text-ink/55">
          Bezpłatne · bez zobowiązań · 100% online
        </p>
      </div>
    </div>
  );
}

/* ─── Variant A: full-width centered ─────────────────────────────── */

function VariantA() {
  return (
    <div className="py-16 md:py-24 lg:py-28 text-center">
      <div className="max-w-[1240px] mx-auto px-6">
        <LiveBadge />

        <h1
          id="hero-heading"
          className="mt-6 font-jakarta font-extrabold leading-[1.04] text-[44px] md:text-[64px] lg:text-[80px] tracking-tight text-ink max-w-[1000px] mx-auto"
        >
          Jak zautomatyzować rutynowe prace w{" "}hotelu
          <span className="text-brand-orange"> i{" "}odciążyć recepcję</span>
        </h1>

        <p className="mt-7 text-[17px] md:text-[19px] leading-relaxed text-ink/75 max-w-[760px] mx-auto">
          Zobacz na żywo, jak nowoczesne hotele automatyzują check-in, obsługę
          gości, wydawanie kart i{" "}codzienną pracę recepcji, nawet przy
          małym zespole i{" "}rosnących oczekiwaniach gości.
        </p>

        <p className="mt-8 text-[15px] text-ink/65 max-w-[760px] mx-auto">
          Już <strong className="font-semibold text-ink">2 czerwca</strong>{" "}
          {WEBINAR.host} pokaże krok po kroku:
        </p>

        <ul className="mt-5 max-w-[920px] mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 text-[14.5px] text-ink/85 text-left">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
              {p}
            </li>
          ))}
        </ul>

        <p className="mt-10 eyebrow text-[11px] tracking-[.16em]">
          Webinar na żywo • Możliwość zadawania pytań prowadzącemu
        </p>
        <div className="mt-4 flex justify-center">
          <CtaButton />
        </div>
        <div className="mt-3 text-[12px] text-ink/55">
          Bezpłatne · 100% online · ok. 60 minut
        </div>
      </div>
    </div>
  );
}

/* ─── Variant B: text-left + image + ticket ──────────────────────── */

function VariantB() {
  return (
    <div className="py-14 md:py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-6 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6">
          <LiveBadge />

          <h1
            id="hero-heading"
            className="mt-6 font-jakarta font-extrabold leading-[1.04] text-[40px] md:text-[52px] lg:text-[60px] tracking-tight text-ink"
          >
            Jak zautomatyzować
            <span className="block">rutynowe prace w{" "}hotelu</span>
            <span className="text-brand-orange">i{" "}odciążyć recepcję</span>
          </h1>

          <p className="mt-6 text-[17px] md:text-[18px] leading-relaxed text-ink/75 max-w-[600px]">
            Zobacz na żywo, jak nowoczesne hotele automatyzują check-in, obsługę
            gości, wydawanie kart i{" "}codzienną pracę recepcji, nawet
            przy małym zespole i{" "}rosnących oczekiwaniach gości.
          </p>

          <p className="mt-5 text-[15px] text-ink/70">
            Już <strong className="font-semibold text-ink">2 czerwca</strong>{" "}
            {WEBINAR.host} pokaże krok po kroku:
          </p>

          <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-ink/85">
            {pointsShort.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-8 eyebrow text-[11px] tracking-[.16em]">
            Webinar na żywo • Możliwość zadawania pytań prowadzącemu
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="grid gap-4">
            <div className="rounded-2xl overflow-hidden border border-black/5 [box-shadow:0_1px_2px_rgba(11,40,69,.04),0_8px_24px_rgba(11,40,69,.06)] bg-white">
              <Image
                src="/hero-illustration.svg"
                alt="Recepcja samoobsługowa — kiosk hotelowy i zamki KWHotel"
                width={720}
                height={540}
                priority
                className="block w-full h-auto"
              />
            </div>
            <TicketCard />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Variant C: text-left + single CTA + image ─────────────────── */

function VariantC() {
  return (
    <div className="py-14 md:py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-6 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6">
          <LiveBadge />

          <h1
            id="hero-heading"
            className="mt-6 font-jakarta font-extrabold leading-[1.04] text-[40px] md:text-[52px] lg:text-[60px] tracking-tight text-ink"
          >
            Jak zautomatyzować
            <span className="block">rutynowe prace w{" "}hotelu</span>
            <span className="text-brand-orange">i{" "}odciążyć recepcję</span>
          </h1>

          <p className="mt-6 text-[17px] md:text-[18px] leading-relaxed text-ink/75 max-w-[600px]">
            Zobacz na żywo, jak nowoczesne hotele automatyzują check-in, obsługę
            gości, wydawanie kart i{" "}codzienną pracę recepcji, nawet
            przy małym zespole i{" "}rosnących oczekiwaniach gości.
          </p>

          <p className="mt-5 text-[15px] text-ink/70">
            Już <strong className="font-semibold text-ink">2 czerwca</strong>{" "}
            {WEBINAR.host} pokaże krok po kroku:
          </p>

          <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-ink/85">
            {pointsShort.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-8 eyebrow text-[11px] tracking-[.16em]">
            Webinar na żywo • Możliwość zadawania pytań prowadzącemu
          </p>
          <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-4">
            <CtaButton />
            <span className="text-[13px] text-ink/55">
              Bezpłatne · bez zobowiązań
            </span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden border border-black/5 [box-shadow:0_1px_3px_rgba(11,40,69,.05),0_20px_40px_-20px_rgba(11,40,69,.18)] bg-white">
            <Image
              src="/hero-illustration.svg"
              alt="Recepcja samoobsługowa — kiosk hotelowy i zamki KWHotel"
              width={720}
              height={540}
              priority
              className="block w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Variant Switcher ───────────────────────────────────────────── */

function VariantSwitcher({
  active,
  onChange,
}: {
  active: HeroVariant;
  onChange: (v: HeroVariant) => void;
}) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 bg-ink/95 backdrop-blur-sm rounded-2xl px-2 py-2 [box-shadow:0_8px_32px_-4px_rgba(11,40,69,0.5)]">
        <span className="px-3 text-[11px] uppercase tracking-[.14em] font-semibold text-white/40 font-jakarta select-none">
          Wariant
        </span>
        {VARIANTS.map((v) => (
          <button
            key={v.id}
            onClick={() => onChange(v.id)}
            className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-medium transition-all duration-200 ${
              active === v.id
                ? "bg-brand-orange text-white [box-shadow:0_4px_12px_-2px_rgba(242,97,33,0.55)]"
                : "text-white/60 hover:text-white hover:bg-white/8"
            }`}
          >
            <span className="font-jakarta font-bold">{v.label}</span>
            <span
              className={`text-[11px] ${active === v.id ? "text-white/80" : "text-white/40"}`}
            >
              · {v.hint}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Export ────────────────────────────────────────────────── */

export function HeroSection() {
  const [variant, setVariant] = useState<HeroVariant>("b");

  return (
    <>
      <section className="hero-mesh" aria-labelledby="hero-heading">
        {variant === "a" && <VariantA />}
        {variant === "b" && <VariantB />}
        {variant === "c" && <VariantC />}
      </section>
      <VariantSwitcher active={variant} onChange={setVariant} />
    </>
  );
}
