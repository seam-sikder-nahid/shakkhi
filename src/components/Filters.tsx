"use client"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import {
  ACCUSED_STATUS_LABELS,
  AGE_GROUP_LABELS,
  CATEGORY_LABELS,
  DISTRICTS_BY_DIVISION,
  DIVISIONS,
  SORT_OPTIONS,
  SOURCE_TYPE_LABELS,
  VERIFICATION_LABELS,
  YEAR_MAX,
  YEAR_MIN,
} from "@/lib/constants"
import type { Division } from "@/lib/types"

function Select({
  name,
  label,
  value,
  onChange,
  children,
}: {
  name: string
  label: string
  value: string
  onChange: (v: string) => void
  children: React.ReactNode
}) {
  return (
    <label className="block text-xs font-medium text-ink">
      {label}
      <select
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-md border border-soft-gray bg-white px-2 py-2 text-sm"
      >
        {children}
      </select>
    </label>
  )
}

export default function Filters() {
  const router = useRouter()
  const sp = useSearchParams()
  const [state, setState] = useState<Record<string, string>>({
    q: sp.get("q") ?? "",
    yearFrom: sp.get("yearFrom") ?? "",
    yearTo: sp.get("yearTo") ?? "",
    division: sp.get("division") ?? "",
    district: sp.get("district") ?? "",
    upazila: sp.get("upazila") ?? "",
    category: sp.get("category") ?? "",
    ageGroup: sp.get("ageGroup") ?? "",
    accusedStatus: sp.get("accusedStatus") ?? "",
    convictionStatus: sp.get("convictionStatus") ?? "",
    verification: sp.get("verification") ?? "",
    sourceType: sp.get("sourceType") ?? "",
    sort: sp.get("sort") ?? "newest_incident",
  })

  const set = (k: string, v: string) => setState((s) => ({ ...s, [k]: v }))

  const apply = () => {
    const params = new URLSearchParams()
    Object.entries(state).forEach(([k, v]) => {
      if (v) params.set(k, v)
    })
    router.push(`/archive?${params.toString()}`)
  }
  const reset = () => router.push("/archive")

  const years = Array.from({ length: YEAR_MAX - YEAR_MIN + 1 }, (_, i) => YEAR_MIN + i)
  const districts = state.division
    ? DISTRICTS_BY_DIVISION[state.division as Division] ?? []
    : []

  return (
    <div className="rounded-lg border border-soft-gray bg-white p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="block text-xs font-medium text-ink sm:col-span-2 lg:col-span-3">
          Keyword
          <input
            value={state.q}
            onChange={(e) => set("q", e.target.value)}
            placeholder="Search title, summary, location, case code"
            className="mt-1 w-full rounded-md border border-soft-gray px-2 py-2 text-sm"
          />
        </label>

        <Select name="yearFrom" label="Year from" value={state.yearFrom} onChange={(v) => set("yearFrom", v)}>
          <option value="">Any</option>
          {years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </Select>
        <Select name="yearTo" label="Year to" value={state.yearTo} onChange={(v) => set("yearTo", v)}>
          <option value="">Any</option>
          {years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </Select>
        <Select name="sort" label="Sort by" value={state.sort} onChange={(v) => set("sort", v)}>
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </Select>

        <Select name="division" label="Division" value={state.division} onChange={(v) => { set("division", v); set("district", "") }}>
          <option value="">All divisions</option>
          {DIVISIONS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </Select>
        <Select name="district" label="District" value={state.district} onChange={(v) => set("district", v)}>
          <option value="">All districts</option>
          {districts.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </Select>
        <label className="block text-xs font-medium text-ink">
          Upazila
          <input
            value={state.upazila}
            onChange={(e) => set("upazila", e.target.value)}
            placeholder="e.g. Saturia"
            className="mt-1 w-full rounded-md border border-soft-gray px-2 py-2 text-sm"
          />
        </label>

        <Select name="category" label="Case category" value={state.category} onChange={(v) => set("category", v)}>
          <option value="">All categories</option>
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v.en}</option>
          ))}
        </Select>
        <Select name="ageGroup" label="Victim age group" value={state.ageGroup} onChange={(v) => set("ageGroup", v)}>
          <option value="">Any</option>
          {Object.entries(AGE_GROUP_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v.en}</option>
          ))}
        </Select>
        <Select name="accusedStatus" label="Accused status" value={state.accusedStatus} onChange={(v) => set("accusedStatus", v)}>
          <option value="">Any</option>
          {Object.entries(ACCUSED_STATUS_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v.en}</option>
          ))}
        </Select>

        <Select name="convictionStatus" label="Conviction status" value={state.convictionStatus} onChange={(v) => set("convictionStatus", v)}>
          <option value="">Any</option>
          <option value="convicted">Convicted</option>
          <option value="not_convicted">Not convicted</option>
        </Select>
        <Select name="verification" label="Verification level" value={state.verification} onChange={(v) => set("verification", v)}>
          <option value="">Any</option>
          {Object.entries(VERIFICATION_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v.en}</option>
          ))}
        </Select>
        <Select name="sourceType" label="Source type" value={state.sourceType} onChange={(v) => set("sourceType", v)}>
          <option value="">Any</option>
          {Object.entries(SOURCE_TYPE_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v.en}</option>
          ))}
        </Select>
      </div>

      <div className="mt-4 flex gap-2">
        <button onClick={apply} className="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white hover:bg-navy-700">
          Apply filters
        </button>
        <button onClick={reset} className="rounded-md border border-soft-gray px-4 py-2 text-sm font-medium text-ink hover:bg-soft-gray">
          Reset
        </button>
      </div>
    </div>
  )
}
