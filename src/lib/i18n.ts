"use client"
// ---------------------------------------------------------------------------
// Minimal, dependency-free Bengali/English i18n with a React context.
// Not a full i18n framework — intentionally simple for a starter codebase.
// ---------------------------------------------------------------------------
import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

export type Lang = "en" | "bn"

type Dict = Record<string, { en: string; bn: string }>

export const STRINGS: Dict = {
  site_name: { en: "Shakkhi", bn: "সাক্ষী" },
  tagline: {
    en: "A verified, survivor-centered public accountability archive.",
    bn: "একটি যাচাইকৃত, ভুক্তভোগী-কেন্দ্রিক জনজবাবদিহিতা আর্কাইভ।",
  },
  nav_home: { en: "Home", bn: "হোম" },
  nav_archive: { en: "Case Archive", bn: "মামলা আর্কাইভ" },
  nav_statistics: { en: "Statistics", bn: "পরিসংখ্যান" },
  nav_submit: { en: "Submit a Case", bn: "মামলা জমাদিন" },
  nav_resources: { en: "Resources", bn: "সহায়তা" },
  nav_about: { en: "About", bn: "পরিচিতি" },
  search_placeholder: { en: "Search cases by location, category, or keyword", bn: "এলাকা, ধরন বা কীওয়ার্ড দিয়ে খুঁজুন" },
}

interface LangContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  t: (k) => k,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en")

  useEffect(() => {
    const stored = (typeof window !== "undefined" &&
      window.localStorage.getItem("shakkhi_lang")) as Lang | null
    if (stored === "en" || stored === "bn") setLangState(stored)
  }, [])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    if (typeof window !== "undefined") window.localStorage.setItem("shakkhi_lang", l)
  }, [])

  const t = useCallback(
    (key: string) => {
      const entry = STRINGS[key]
      if (!entry) return key
      return entry[lang]
    },
    [lang],
  )

  return createElement(LangContext.Provider, { value: { lang, setLang, t } }, children)
}

export function useLang() {
  return useContext(LangContext)
}
