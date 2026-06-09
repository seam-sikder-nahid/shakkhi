import { getCases } from "@/lib/data"
import { CATEGORY_LABELS, VERIFICATION_LABELS } from "@/lib/constants"

export default async function AdminCases() {
  const cases = await getCases({ sort: "latest_updated" })
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-navy">Case management</h1>
        <button className="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white">+ New case</button>
      </div>
      <p className="mt-1 text-sm text-soft-grayDark">
        Create, edit, archive, publish/unpublish cases; add sources, legal status, timeline
        events, and set verification level. (Mockup actions are illustrative.)
      </p>

      <div className="mt-6 overflow-x-auto rounded-lg border border-soft-gray bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-soft-gray/50 text-xs uppercase text-soft-grayDark">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Verification</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-soft-gray">
            {cases.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-mono text-xs">{c.case_code}</td>
                <td className="px-4 py-3">{c.title}</td>
                <td className="px-4 py-3">{CATEGORY_LABELS[c.category].en}</td>
                <td className="px-4 py-3">{VERIFICATION_LABELS[c.verification_level].en}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-800">{c.publication_status}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2 text-xs">
                    <button className="rounded border border-soft-gray px-2 py-1 hover:bg-soft-gray">Edit</button>
                    <button className="rounded border border-soft-gray px-2 py-1 hover:bg-soft-gray">Unpublish</button>
                    <button className="rounded border border-soft-gray px-2 py-1 hover:bg-soft-gray">Archive</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
