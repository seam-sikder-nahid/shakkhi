import Link from "next/link"
import { notFound } from "next/navigation"
import VerificationBadge from "@/components/VerificationBadge"
import CorrectionButton from "@/components/CorrectionButton"
import { getCaseByCode, getCases } from "@/lib/data"
import {
  ACCUSED_STATUS_LABELS,
  AGE_GROUP_LABELS,
  CATEGORY_LABELS,
  IDENTITY_STATUS_LABELS,
  SOURCE_TYPE_LABELS,
  VERIFICATION_LABELS,
} from "@/lib/constants"
import type { LegalEventType } from "@/lib/types"

function fmt(d?: string | null) {
  if (!d) return "—"
  return new Date(d).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })
}

const TIMELINE_ORDER: LegalEventType[] = [
  "incident",
  "report_filed",
  "arrest",
  "charge_sheet",
  "trial",
  "verdict",
  "appeal",
  "other",
]
const TIMELINE_LABEL: Record<LegalEventType, string> = {
  incident: "Incident",
  report_filed: "Report filed",
  arrest: "Arrest",
  charge_sheet: "Charge sheet",
  trial: "Trial",
  verdict: "Verdict",
  appeal: "Appeal",
  other: "Other",
}

export async function generateStaticParams() {
  const cases = await getCases({})
  return cases.map((c) => ({ caseCode: c.case_code }))
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col border-b border-soft-gray py-2 sm:flex-row sm:items-baseline sm:gap-4">
      <dt className="w-48 shrink-0 text-sm font-medium text-soft-grayDark">{label}</dt>
      <dd className="text-sm text-ink">{value || "—"}</dd>
    </div>
  )
}

export default async function CaseDetailPage({
  params,
}: {
  params: { caseCode: string }
}) {
  const c = await getCaseByCode(params.caseCode)
  if (!c) notFound()

  const ls = c.legal_status ?? {}
  const accused = (c.persons ?? []).filter((p) => p.role === "accused" || p.role === "convicted")
  const events = [...(c.legal_events ?? [])].sort(
    (a, b) => TIMELINE_ORDER.indexOf(a.event_type) - TIMELINE_ORDER.indexOf(b.event_type),
  )

  return (
    <div className="container-page py-10">
      <nav className="text-sm text-soft-grayDark">
        <Link href="/archive" className="hover:underline">← Back to archive</Link>
      </nav>

      <header className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-soft-grayDark">{c.case_code}</p>
          <h1 className="mt-1 max-w-3xl text-2xl font-semibold text-navy">{c.title}</h1>
        </div>
        <VerificationBadge level={c.verification_level} />
      </header>

      {/* Harassment warning */}
      <div className="mt-4 rounded-md border-l-4 border-muted-red bg-muted-red/5 p-3 text-sm text-muted-red">
        <strong>Do not use this information for harassment or vigilantism.</strong> Accused
        persons are presumed innocent unless convicted by a court of law.
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {/* Summary */}
          <section>
            <h2 className="text-lg font-semibold text-navy">Summary</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink">{c.summary}</p>
          </section>

          {/* Case background */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-navy">Reported circumstances / case background</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink">{c.case_background}</p>
          </section>

          {/* Case facts */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-navy">Case details</h2>
            <dl className="mt-2">
              <Row label="Incident date" value={fmt(c.incident_date)} />
              <Row label="Report date" value={fmt(c.report_date)} />
              <Row label="Location" value={[c.upazila, c.district, c.division].filter(Boolean).join(", ")} />
              <Row label="Category" value={CATEGORY_LABELS[c.category].en} />
              <Row label="Victim age group" value={AGE_GROUP_LABELS[c.victim_age_group].en} />
              <Row label="Victim gender" value={c.victim_gender} />
              <Row label="Victim identity status" value={IDENTITY_STATUS_LABELS[c.victim_identity_status].en} />
            </dl>
          </section>

          {/* Accused information */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-navy">Accused information</h2>
            <p className="mt-1 text-xs text-soft-grayDark">
              Names and personal details appear only when officially public (court records,
              police statements, or official documents).
            </p>
            {accused.length === 0 ? (
              <p className="mt-2 text-sm text-soft-grayDark">
                No publicly releasable accused details on record. Overall status:{" "}
                <strong>{ACCUSED_STATUS_LABELS[c.accused_status].en}</strong>.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {accused.map((p) => (
                  <li key={p.id} className="rounded-md border border-soft-gray p-3 text-sm">
                    <p className="font-medium text-ink">
                      {p.public_record_only && p.display_name ? p.display_name : "Identity withheld"}
                    </p>
                    <p className="mt-1 text-soft-grayDark">
                      {[
                        p.age ? `Age ${p.age}` : null,
                        p.occupation,
                        p.relationship_to_case,
                        p.accused_status ? ACCUSED_STATUS_LABELS[p.accused_status].en : null,
                      ]
                        .filter(Boolean)
                        .join(" · ") || "—"}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Legal status */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-navy">Legal status</h2>
            <dl className="mt-2">
              <Row label="FIR / GD / case no." value={ls.fir_gd_case_number} />
              <Row label="Police station" value={ls.police_station} />
              <Row label="Court" value={ls.court_name} />
              <Row label="Trial status" value={ls.trial_status} />
              <Row label="Verdict" value={ls.verdict} />
              <Row label="Sentence" value={ls.sentence} />
              <Row label="Appeal status" value={ls.appeal_status} />
            </dl>
          </section>

          {/* Timeline */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-navy">Timeline</h2>
            <ol className="mt-4 border-l-2 border-soft-gray pl-5">
              {events.map((e) => (
                <li key={e.id} className="relative pb-5">
                  <span className="absolute -left-[1.42rem] top-1 h-3 w-3 rounded-full bg-navy" />
                  <p className="text-sm font-medium text-ink">{TIMELINE_LABEL[e.event_type]}</p>
                  <p className="text-xs text-soft-grayDark">{fmt(e.event_date)}</p>
                  {e.description && <p className="mt-1 text-sm text-soft-grayDark">{e.description}</p>}
                </li>
              ))}
              {events.length === 0 && (
                <li className="text-sm text-soft-grayDark">No timeline events recorded.</li>
              )}
            </ol>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="rounded-lg border border-soft-gray p-4">
            <h3 className="text-sm font-semibold text-navy">Verification</h3>
            <p className="mt-2 text-sm text-ink">{VERIFICATION_LABELS[c.verification_level].en}</p>
            <p className="mt-1 text-xs text-soft-grayDark">Last updated {fmt(c.last_updated)}</p>
          </div>

          <div className="rounded-lg border border-soft-gray p-4">
            <h3 className="text-sm font-semibold text-navy">Sources</h3>
            <ul className="mt-2 space-y-3">
              {(c.sources ?? []).map((s) => (
                <li key={s.id} className="text-sm">
                  <a href={s.url} target="_blank" rel="noreferrer noopener" className="font-medium text-navy hover:underline">
                    {s.title}
                  </a>
                  <p className="text-xs text-soft-grayDark">
                    {SOURCE_TYPE_LABELS[s.source_type].en}
                    {s.publisher ? ` · ${s.publisher}` : ""}
                    {s.publication_date ? ` · ${fmt(s.publication_date)}` : ""}
                  </p>
                  {s.archived_url && (
                    <a href={s.archived_url} target="_blank" rel="noreferrer noopener" className="text-xs text-soft-grayDark underline">
                      Archived copy
                    </a>
                  )}
                </li>
              ))}
              {(c.sources ?? []).length === 0 && (
                <li className="text-sm text-soft-grayDark">No sources listed.</li>
              )}
            </ul>
          </div>

          <CorrectionButton caseCode={c.case_code} />
        </aside>
      </div>
    </div>
  )
}
