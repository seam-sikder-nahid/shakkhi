import { MOCK_AUDIT } from "@/lib/adminMock"

export default function AdminAudit() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-navy">Audit log</h1>
      <p className="mt-1 text-sm text-soft-grayDark">
        Every edit is tracked with the editor, timestamp, and before/after values. This is an
        accountability tool — the log itself should be append-only and never editable from the UI.
      </p>
      <div className="mt-6 overflow-x-auto rounded-lg border border-soft-gray bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-soft-gray/50 text-xs uppercase text-soft-grayDark">
            <tr>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Editor</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Entity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-soft-gray">
            {MOCK_AUDIT.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3 text-soft-grayDark">{new Date(a.created_at).toLocaleString("en-GB")}</td>
                <td className="px-4 py-3">{a.user}</td>
                <td className="px-4 py-3 font-mono text-xs">{a.action}</td>
                <td className="px-4 py-3">{a.entity_type}:{a.entity_id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
