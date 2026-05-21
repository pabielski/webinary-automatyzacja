/**
 * Tylko lokalny dev (`npm run dev`).
 * Przy `output: "export"` middleware NIE działa na produkcji —
 * przekierowania obsługują: public/index.html, public/pl/index.html,
 * public/_redirects (Netlify), vercel.json (Vercel), public/.htaccess (Apache).
 */
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { WEBINAR_PATH } from "@/lib/seo";

const destination = WEBINAR_PATH;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/" || pathname === "/pl" || pathname === "/pl/") {
    return NextResponse.redirect(new URL(destination, request.url), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/pl", "/pl/"],
};
