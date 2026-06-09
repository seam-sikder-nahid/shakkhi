"use client"
import { useState } from "react"

export default function CorrectionButton({ caseCode }: { caseCode: string }) {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ type: "correction", contact: "", message: "" })

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    // In LIVE MODE this POSTs to /api/correction-requests.
    try {
      await fetch("/api/correction-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ case_code: caseCode, ...form }),
      })
    } catch {
      // demo mode — ignore network errors
    }
    setSent(true)
  }

  return (
    <div className="rounded-lg border border-muted-red/40 bg-muted-red/5 p-4">
      <h3 className="text-sm font-semibold text-muted-red">Correction / takedown</h3>
      <p className="mt-1 text-xs text-soft-grayDark">
        Found an error, or are you affected by this record? Request a correction or takedown.
        Requests are reviewed by moderators.
      </p>
      {!open && !sent && (
        <button
          onClick={() => setOpen(true)}
          className="mt-3 w-full rounded-md bg-muted-red px-3 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          Request correction / takedown
        </button>
      )}
      {sent && (
        <p className="mt-3 rounded-md bg-white p-3 text-sm text-ink">
          Thank you. Your request has been recorded and will be reviewed. We may contact you if
          you provided a way to reach you.
        </p>
      )}
      {open && !sent && (
        <form onSubmit={submit} className="mt-3 space-y-2">
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="w-full rounded-md border border-soft-gray px-2 py-2 text-sm"
          >
            <option value="correction">Correction</option>
            <option value="takedown">Takedown</option>
            <option value="privacy">Privacy concern</option>
            <option value="other">Other</option>
          </select>
          <input
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            placeholder="Your contact (kept private, optional)"
            className="w-full rounded-md border border-soft-gray px-2 py-2 text-sm"
          />
          <textarea
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Describe the issue…"
            rows={4}
            className="w-full rounded-md border border-soft-gray px-2 py-2 text-sm"
          />
          <button className="w-full rounded-md bg-muted-red px-3 py-2 text-sm font-medium text-white">
            Submit request
          </button>
        </form>
      )}
    </div>
  )
}
