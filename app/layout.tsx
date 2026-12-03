import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { cookies } from "next/headers";
import CookieConsent from "./components/cookie-consent";
import SiteShell from "./components/site-shell";
import { getContent } from "./content";
import "./globals.css";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = getContent("fr").home.meta;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const rawConsent = cookieStore.get("bisotec_cookie_consent")?.value;
  const consent =
    rawConsent === "all" || rawConsent === "essential" ? rawConsent : null;

  const rawTheme = cookieStore.get("bisotec_theme")?.value;
  const theme = rawTheme === "light" || rawTheme === "dark" ? rawTheme : "dark";

  return (
    <html
      lang="fr"
      data-theme={theme}
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${bodyFont.variable} antialiased`}
    >
      <body>
        <SiteShell initialTheme={theme}>{children}</SiteShell>
        <CookieConsent initialConsent={consent} />
      </body>
    </html>
  );
}
