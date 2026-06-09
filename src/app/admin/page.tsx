import Link from "next/link"
import StatCard from "@/components/StatCard"
import { getCases } from "@/lib/data"
import { MOCK_SUBMISSIONS, MOCK_CORRECTIONS } from "@/lib/adminMock"
import { VERIFICATION_LABELS } from "@/lib/constants"

export default async function AdminDashboard() {
  const cases = await getCases({ sort: "latest_updated" })
  const needsVerification = cases.filter(
    (c) => VERIFICATION_LABELS[c.verification_level].weight < 2,
  )
  const recent = cases.slice(0, 5)

  return (
    <div>
      <h1 className="text-2xl font-semibold text-navy">Dashboard</h1>
      <p className="mt-1 text-sm text-soft-grayDark">Overview of work that needs attention.</p>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Pending submissions" value={MOCK_SUBMISSIONS.length} />
        <StatCard label="Cases needing verification" value={needsVerification.length} />
        <StatCard label="Open correction requests" value={MOCK_CORRECTIONS.length} />
        <StatCard label="Published cases" value={cases.length} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-soft-gray bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-navy">Pending submissions</h2>
            <Link href="/admin/submissions" className="text-sm text-navy hover:underline">Review →</Link>
          </div>
          <ul className="mt-3 divide-y divide-soft-gray text-sm">
            {MOCK_SUBMISSIONS.map((s) => (
              <li key={s.id} className="py-2">
                <p className="font-medium text-ink">{String(s.submitted_data.category)} · {String(s.submitted_data.division ?? "—")}</p>
                <p className="text-soft-grayDark">{String(s.submitted_data.summary)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-soft-gray bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-navy">Cases needing verification</h2>
            <Link href="/admin/cases" className="text-sm text-navy hover:underline">Manage →</Link>
          </div>
          <ul className="mt-3 divide-y divide-soft-gray text-sm">
            {needsVerification.map((c) => (
              <li key={c.id} className="flex items-center justify-between py-2">
                <span className="text-ink">{c.case_code} · {c.title}</span>
                <span className="text-xs text-muted-red">{VERIFICATION_LABELS[c.verification_level].en}</span>
              </li>
            ))}
            {needsVerification.length === 0 && <li className="py-2 text-soft-grayDark">All caught up.</li>}
          </ul>
        </section>

        <section className="rounded-lg border border-soft-gray bg-white p-5 lg:col-span-2">
          <h2 className="text-lg font-semibold text-navy">Recently updated cases</h2>
          <table className="mt-3 w-full text-left text-sm">
            <thead className="text-xs uppercase text-soft-grayDark">
              <tr>
                <th className="py-2">Code</th>
                <th className="py-2">Title</th>
                <th className="py-2">Verification</th>
                <th className="py-2">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-soft-gray">
              {recent.map((c) => (
                <tr key={c.id}>
                  <td className="py-2 font-mono text-xs">{c.case_code}</td>
                  <td className="py-2">{c.title}</td>
                  <td className="py-2">{VERIFICATION_LABELS[c.verification_level].en}</td>
                  <td className="py-2 text-soft-grayDark">{new Date(c.last_updated).toLocaleDateString("en-GB")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  )
}
