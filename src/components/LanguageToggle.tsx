"use client"
import { useLang } from "@/lib/i18n"

export default function LanguageToggle() {
  const { lang, setLang } = useLang()
  return (
    <div
      className="inline-flex items-center rounded-full border border-soft-gray text-xs font-medium"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`rounded-full px-3 py-1 ${lang === "en" ? "bg-navy text-white" : "text-soft-grayDark"}`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("bn")}
        aria-pressed={lang === "bn"}
        className={`rounded-full px-3 py-1 ${lang === "bn" ? "bg-navy text-white" : "text-soft-grayDark"}`}
      >
        বাংলা
      </button>
    </div>
  )
}
