import type { Metadata } from "next";
import { ThankYouPageContent } from "@/components/ThankYouPageContent";

export const metadata: Metadata = {
  title: "Dziękujemy za zapis na webinar — KWHotel",
  description:
    "Dziękujemy za rejestrację na webinar KWHotel. Szczegóły otrzymasz na e-mail.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return <ThankYouPageContent />;
}
