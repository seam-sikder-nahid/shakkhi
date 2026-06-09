import StatCard from "@/components/StatCard"
import BangladeshMapPreview from "@/components/BangladeshMapPreview"
import {
  CasesByYearChart,
  CasesByDivisionChart,
  OutcomePieChart,
} from "@/components/charts/CasesCharts"
import { getCases, getStats } from "@/lib/data"
import { ACCUSED_STATUS_LABELS } from "@/lib/constants"
import type { AccusedStatus } from "@/lib/types"

export const metadata = { title: "Statistics" }

export default async function StatisticsPage() {
  const [stats, cases] = await Promise.all([getStats(), getCases({})])
  const counts = Object.fromEntries(stats.byDivision.map((d) => [d.division, d.count]))

  const outcomeMap = new Map<AccusedStatus, number>()
  for (const c of cases) outcomeMap.set(c.accused_status, (outcomeMap.get(c.accused_status) ?? 0) + 1)
  const outcomeData = [...outcomeMap.entries()].map(([k, v]) => ({
    name: ACCUSED_STATUS_LABELS[k].en,
    value: v,
  }))

  return (
    <div className="container-page py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-navy">Statistics dashboard</h1>
        <p className="mt-1 text-sm text-soft-grayDark">
          Aggregated from published, verified cases only. Figures reflect what is documented in
          this archive — not the full national picture.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <StatCard label="Total cases" value={stats.total} />
        <StatCard label="Child-victim cases" value={stats.childVictimCases} />
        <StatCard label="Rape &amp; murder" value={stats.rapeAndMurderCases} />
        <StatCard label="Pending cases" value={stats.pendingCases} />
        <StatCard label="Arrest rate" value={`${Math.round(stats.arrestRate * 100)}%`} />
        <StatCard label="Conviction rate" value={`${Math.round(stats.convictionRate * 100)}%`} />
        <StatCard
          label="Avg. time to verdict"
          value={stats.avgDaysToVerdict ? `${stats.avgDaysToVerdict} d` : "—"}
          hint="From report to verdict"
        />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section className="rounded-lg border border-soft-gray bg-white p-5">
          <h2 className="text-lg font-semibold text-navy">Cases by year</h2>
          <div className="mt-4">
            <CasesByYearChart data={stats.byYear} />
          </div>
        </section>
        <section className="rounded-lg border border-soft-gray bg-white p-5">
          <h2 className="text-lg font-semibold text-navy">Cases by division</h2>
          <div className="mt-4">
            <CasesByDivisionChart data={stats.byDivision} />
          </div>
        </section>
        <section className="rounded-lg border border-soft-gray bg-white p-5">
          <h2 className="text-lg font-semibold text-navy">Case outcomes</h2>
          <div className="mt-4">
            <OutcomePieChart data={outcomeData} />
          </div>
        </section>
        <section className="rounded-lg border border-soft-gray bg-white p-5">
          <h2 className="text-lg font-semibold text-navy">Geographic distribution</h2>
          <div className="mt-4">
            <BangladeshMapPreview counts={counts} />
          </div>
        </section>
      </div>
    </div>
  )
}
