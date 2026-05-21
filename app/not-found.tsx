import type { Metadata } from "next";
import { NotFoundPageContent } from "@/components/NotFoundPageContent";

export const metadata: Metadata = {
  title: "Strona nie istnieje",
  description:
    "Strona, której szukasz, nie istnieje albo została przeniesiona.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return <NotFoundPageContent />;
}
