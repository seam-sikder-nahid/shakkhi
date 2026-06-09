import type { Metadata } from "next"
import "./globals.css"
import { LanguageProvider } from "@/lib/i18n"
import SiteHeader from "@/components/SiteHeader"
import SiteFooter from "@/components/SiteFooter"

export const metadata: Metadata = {
  title: {
    default: "Shakkhi — Public Accountability Archive",
    template: "%s · Shakkhi",
  },
  description:
    "A verified, ethical, survivor-centered public archive and justice-tracking platform for sexual violence cases in Bangladesh.",
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="min-h-[60vh]">
            {children}
          </main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  )
}
