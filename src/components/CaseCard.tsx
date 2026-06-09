import Link from "next/link"
import { ACCUSED_STATUS_LABELS, CATEGORY_LABELS } from "@/lib/constants"
import type { CaseRecord } from "@/lib/types"
import VerificationBadge from "./VerificationBadge"

function fmt(d?: string | null) {
  if (!d) return "Unknown"
  return new Date(d).toLocaleDateString("en-GB", { year: "numeric", month: "short" })
}

export default function CaseCard({ c }: { c: CaseRecord }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-soft-gray bg-white p-5 transition hover:border-navy/40 hover:shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-mono text-soft-grayDark">{c.case_code}</span>
        <VerificationBadge level={c.verification_level} />
      </div>
      <h3 className="mt-2 text-base font-semibold text-navy">
        <Link href={`/cases/${c.case_code}`} className="hover:underline">
          {c.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm text-soft-grayDark">{c.summary}</p>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-soft-grayDark">
        <div>
          <dt className="font-medium text-ink">Category</dt>
          <dd>{CATEGORY_LABELS[c.category].en}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink">Location</dt>
          <dd>{[c.upazila, c.district].filter(Boolean).join(", ") || c.division || "—"}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink">Incident</dt>
          <dd>{fmt(c.incident_date)}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink">Accused status</dt>
          <dd>{ACCUSED_STATUS_LABELS[c.accused_status].en}</dd>
        </div>
      </dl>
      <div className="mt-4 flex items-center justify-between border-t border-soft-gray pt-3">
        <span className="text-xs text-soft-grayDark">{(c.sources ?? []).length} source(s)</span>
        <Link
          href={`/cases/${c.case_code}`}
          className="text-sm font-medium text-navy hover:underline"
        >
          View case →
        </Link>
      </div>
    </article>
  )
}
