import { MOCK_SUBMISSIONS } from "@/lib/adminMock"

export default function AdminSubmissions() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-navy">Submission review</h1>
      <p className="mt-1 text-sm text-soft-grayDark">
        Approve or reject public submissions, merge duplicates, and add moderator notes. Nothing
        is published until approved and verified.
      </p>

      <div className="mt-6 space-y-4">
        {MOCK_SUBMISSIONS.map((s) => (
          <div key={s.id} className="rounded-lg border border-soft-gray bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-ink">
                  {String(s.submitted_data.category)} · {String(s.submitted_data.division ?? "—")}
                  {s.submitted_data.district ? `, ${String(s.submitted_data.district)}` : ""}
                </p>
                <p className="mt-1 text-sm text-soft-grayDark">{String(s.submitted_data.summary)}</p>
                <a href={String(s.submitted_data.sources)} className="mt-1 inline-block text-xs text-navy underline" target="_blank" rel="noreferrer">
                  {String(s.submitted_data.sources)}
                </a>
              </div>
              <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs text-yellow-800">{s.status}</span>
            </div>
            <textarea
              placeholder="Moderator notes…"
              rows={2}
              className="mt-3 w-full rounded-md border border-soft-gray px-3 py-2 text-sm"
            />
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <button className="rounded-md bg-navy px-3 py-1.5 font-medium text-white">Approve &amp; create case</button>
              <button className="rounded-md border border-soft-gray px-3 py-1.5">Merge duplicate</button>
              <button className="rounded-md border border-muted-red text-muted-red px-3 py-1.5">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
