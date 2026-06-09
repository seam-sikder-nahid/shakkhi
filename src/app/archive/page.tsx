import { Suspense } from "react"
import Filters from "@/components/Filters"
import CaseCard from "@/components/CaseCard"
import SafetyNotice from "@/components/SafetyNotice"
import { getCases, type CaseFilters } from "@/lib/data"
import type { SortOption } from "@/lib/types"

export const metadata = { title: "Case Archive" }

function toFilters(sp: Record<string, string | string[] | undefined>): CaseFilters {
  const g = (k: string) => {
    const v = sp[k]
    return typeof v === "string" ? v : undefined
  }
  const n = (k: string) => {
    const v = g(k)
    return v ? Number(v) : undefined
  }
  return {
    q: g("q"),
    yearFrom: n("yearFrom"),
    yearTo: n("yearTo"),
    division: g("division"),
    district: g("district"),
    upazila: g("upazila"),
    category: g("category"),
    ageGroup: g("ageGroup"),
    accusedStatus: g("accusedStatus"),
    convictionStatus: g("convictionStatus"),
    verification: g("verification"),
    sourceType: g("sourceType"),
    sort: (g("sort") as SortOption) ?? "newest_incident",
  }
}

export default async function ArchivePage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>
}) {
  const filters = toFilters(searchParams)
  const cases = await getCases(filters)

  return (
    <div className="container-page py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-navy">Case Archive</h1>
        <p className="mt-1 text-sm text-soft-grayDark">
          Search and filter documented cases. All entries are drawn from verified public sources
          and use privacy-safe summaries.
        </p>
      </header>

      <Suspense fallback={<div className="text-sm text-soft-grayDark">Loading filters…</div>}>
        <Filters />
      </Suspense>

      <div className="mt-4">
        <SafetyNotice compact />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-soft-grayDark">
          <strong className="text-ink">{cases.length}</strong> case(s) found
        </p>
      </div>

      {cases.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed border-soft-gray p-10 text-center text-sm text-soft-grayDark">
          No cases match these filters. Try widening your search.
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <CaseCard key={c.id} c={c} />
          ))}
        </div>
      )}
    </div>
  )
}
