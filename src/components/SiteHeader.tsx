"use client"
import Link from "next/link"
import { useState } from "react"
import { useLang } from "@/lib/i18n"
import LanguageToggle from "./LanguageToggle"

const NAV = [
  { href: "/", key: "nav_home" },
  { href: "/archive", key: "nav_archive" },
  { href: "/statistics", key: "nav_statistics" },
  { href: "/submit", key: "nav_submit" },
  { href: "/resources", key: "nav_resources" },
  { href: "/about", key: "nav_about" },
]

export default function SiteHeader() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-soft-gray bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Shakkhi home">
          <span className="flex h-8 w-8 items-center justify-center rounded bg-navy text-sm font-bold text-white">
            শ
          </span>
          <span className="text-lg font-semibold text-navy">{t("site_name")}</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-ink hover:text-navy"
            >
              {t(n.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageToggle />
          <button
            type="button"
            className="md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="block h-0.5 w-6 bg-navy" />
            <span className="mt-1.5 block h-0.5 w-6 bg-navy" />
            <span className="mt-1.5 block h-0.5 w-6 bg-navy" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-soft-gray bg-white md:hidden" aria-label="Mobile">
          <div className="container-page flex flex-col py-2">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium text-ink hover:text-navy"
              >
                {t(n.key)}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
