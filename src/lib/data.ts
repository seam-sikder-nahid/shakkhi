// ---------------------------------------------------------------------------
// Data access layer. Works in two modes:
//   - DEMO MODE: returns fictional SAMPLE_CASES (no database needed).
//   - LIVE MODE: queries Supabase when env vars are configured.
// All page code imports from here so the UI is identical in both modes.
// ---------------------------------------------------------------------------
import { getSupabaseServer } from "./supabase/server"
import { SAMPLE_CASES } from "./sampleData"
import { VERIFICATION_LABELS } from "./constants"
import type { CaseRecord, SortOption } from "./types"
import type { SortOption as _Sort } from "./constants"

export interface CaseFilters {
  q?: string
  yearFrom?: number
  yearTo?: number
  division?: string
  district?: string
  upazila?: string
  category?: string
  ageGroup?: string
  caseStatus?: string
  accusedStatus?: string
  convictionStatus?: string
  verification?: string
  sourceType?: string
  sort?: SortOption
}

function yearOf(d?: string | null): number | null {
  if (!d) return null
  const y = new Date(d).getFullYear()
  return Number.isFinite(y) ? y : null
}

function applyFiltersInMemory(cases: CaseRecord[], f: CaseFilters): CaseRecord[] {
  let out = cases.filter((c) => c.publication_status === "published")
  if (f.q) {
    const q = f.q.toLowerCase()
    out = out.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        (c.district ?? "").toLowerCase().includes(q) ||
        (c.upazila ?? "").toLowerCase().includes(q) ||
        c.case_code.toLowerCase().includes(q),
    )
  }
  if (f.yearFrom) out = out.filter((c) => (yearOf(c.incident_date) ?? 0) >= f.yearFrom!)
  if (f.yearTo) out = out.filter((c) => (yearOf(c.incident_date) ?? 9999) <= f.yearTo!)
  if (f.division) out = out.filter((c) => c.division === f.division)
  if (f.district) out = out.filter((c) => c.district === f.district)
  if (f.upazila) out = out.filter((c) => c.upazila === f.upazila)
  if (f.category) out = out.filter((c) => c.category === f.category)
  if (f.ageGroup) out = out.filter((c) => c.victim_age_group === f.ageGroup)
  if (f.accusedStatus) out = out.filter((c) => c.accused_status === f.accusedStatus)
  if (f.convictionStatus === "convicted") out = out.filter((c) => c.accused_status === "convicted")
  if (f.convictionStatus === "not_convicted")
    out = out.filter((c) => c.accused_status !== "convicted")
  if (f.verification) out = out.filter((c) => c.verification_level === f.verification)
  if (f.sourceType)
    out = out.filter((c) => (c.sources ?? []).some((s) => s.source_type === f.sourceType))

  switch (f.sort) {
    case "latest_updated":
      out.sort((a, b) => +new Date(b.last_updated) - +new Date(a.last_updated))
      break
    case "most_verified":
      out.sort(
        (a, b) =>
          VERIFICATION_LABELS[b.verification_level].weight -
          VERIFICATION_LABELS[a.verification_level].weight,
      )
      break
    case "pending_justice":
      out = out.filter((c) => ["accused", "arrested", "charged", "on_trial", "absconding"].includes(c.accused_status))
      out.sort((a, b) => +new Date(b.incident_date ?? 0) - +new Date(a.incident_date ?? 0))
      break
    case "newest_incident":
    default:
      out.sort((a, b) => +new Date(b.incident_date ?? 0) - +new Date(a.incident_date ?? 0))
  }
  return out
}

export async function getCases(filters: CaseFilters = {}): Promise<CaseRecord[]> {
  const supabase = getSupabaseServer()
  if (!supabase) {
    return applyFiltersInMemory(SAMPLE_CASES, filters)
  }
  // LIVE MODE: fetch published cases with related sources for filtering.
  const { data, error } = await supabase
    .from("cases")
    .select("*, sources(*), persons(*), legal_events(*)")
    .eq("publication_status", "published")
  if (error) {
    console.error("getCases error", error.message)
    return []
  }
  return applyFiltersInMemory((data ?? []) as unknown as CaseRecord[], filters)
}

export async function getCaseByCode(code: string): Promise<CaseRecord | null> {
  const supabase = getSupabaseServer()
  if (!supabase) {
    return SAMPLE_CASES.find((c) => c.case_code === code) ?? null
  }
  const { data, error } = await supabase
    .from("cases")
    .select("*, sources(*), persons(*), legal_events(*)")
    .eq("case_code", code)
    .eq("publication_status", "published")
    .maybeSingle()
  if (error) {
    console.error("getCaseByCode error", error.message)
    return null
  }
  return (data as unknown as CaseRecord) ?? null
}

export interface SiteStats {
  total: number
  byYear: { year: number; count: number }[]
  byDivision: { division: string; count: number }[]
  childVictimCases: number
  rapeAndMurderCases: number
  arrestRate: number // 0..1
  convictionRate: number // 0..1
  pendingCases: number
  avgDaysToVerdict: number | null
}

export async function getStats(): Promise<SiteStats> {
  const cases = await getCases({})
  const total = cases.length

  const yearMap = new Map<number, number>()
  const divMap = new Map<string, number>()
  let child = 0
  let rapeMurder = 0
  let arrested = 0
  let convicted = 0
  let pending = 0
  const verdictDays: number[] = []

  for (const c of cases) {
    const y = yearOf(c.incident_date)
    if (y) yearMap.set(y, (yearMap.get(y) ?? 0) + 1)
    if (c.division) divMap.set(c.division, (divMap.get(c.division) ?? 0) + 1)
    if (c.victim_age_group === "child") child++
    if (c.category === "rape_and_murder") rapeMurder++
    if (["arrested", "charged", "on_trial", "convicted", "acquitted"].includes(c.accused_status))
      arrested++
    if (c.accused_status === "convicted") convicted++
    if (["accused", "arrested", "charged", "on_trial", "absconding"].includes(c.accused_status))
      pending++

    const verdict = (c.legal_events ?? []).find((e) => e.event_type === "verdict")
    if (verdict?.event_date && c.report_date) {
      const days = (+new Date(verdict.event_date) - +new Date(c.report_date)) / 86400000
      if (days > 0) verdictDays.push(days)
    }
  }

  return {
    total,
    byYear: [...yearMap.entries()].map(([year, count]) => ({ year, count })).sort((a, b) => a.year - b.year),
    byDivision: [...divMap.entries()].map(([division, count]) => ({ division, count })).sort((a, b) => b.count - a.count),
    childVictimCases: child,
    rapeAndMurderCases: rapeMurder,
    arrestRate: total ? arrested / total : 0,
    convictionRate: total ? convicted / total : 0,
    pendingCases: pending,
    avgDaysToVerdict: verdictDays.length
      ? Math.round(verdictDays.reduce((a, b) => a + b, 0) / verdictDays.length)
      : null,
  }
}
