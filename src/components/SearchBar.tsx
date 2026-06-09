"use client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useLang } from "@/lib/i18n"

export default function SearchBar({ defaultValue = "" }: { defaultValue?: string }) {
  const router = useRouter()
  const { t } = useLang()
  const [q, setQ] = useState(defaultValue)
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        const params = new URLSearchParams()
        if (q.trim()) params.set("q", q.trim())
        router.push(`/archive?${params.toString()}`)
      }}
      className="flex w-full items-center gap-2"
    >
      <label htmlFor="site-search" className="sr-only">
        Search cases
      </label>
      <input
        id="site-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("search_placeholder")}
        className="w-full rounded-lg border border-soft-gray px-4 py-3 text-sm focus:border-navy"
      />
      <button
        type="submit"
        className="rounded-lg bg-navy px-5 py-3 text-sm font-medium text-white hover:bg-navy-700"
      >
        Search
      </button>
    </form>
  )
}
