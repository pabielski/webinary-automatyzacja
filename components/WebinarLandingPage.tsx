import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AgendaSection } from "@/components/sections/AgendaSection";
import { AudienceSection } from "@/components/sections/AudienceSection";
import { AutomationSection } from "@/components/sections/AutomationSection";
import { RegisterSection } from "@/components/sections/RegisterSection";

export function WebinarLandingPage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AgendaSection />
        <AudienceSection />
        <AutomationSection />
        <RegisterSection />
      </main>
      <Footer />
    </>
  );
}
