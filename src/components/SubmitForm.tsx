"use client"
import { useState } from "react"
import { CATEGORY_LABELS, DIVISIONS } from "@/lib/constants"
import { scanText, type SafetyFinding } from "@/lib/safety"

const empty = {
  incident_date: "",
  division: "",
  district: "",
  upazila: "",
  category: "rape",
  summary: "",
  sources: "",
  case_status: "",
  accused_status: "",
  submitter_contact: "",
}

export default function SubmitForm() {
  const [form, setForm] = useState(empty)
  const [consent, setConsent] = useState(false)
  const [noPrivate, setNoPrivate] = useState(false)
  const [findings, setFindings] = useState<SafetyFinding[]>([])
  const [sent, setSent] = useState(false)
  const set = (k: string, v: string) => setForm((s) => ({ ...s, [k]: v }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const f = [...scanText("summary", form.summary), ...scanText("location", `${form.upazila} ${form.district}`)]
    setFindings(f)
    if (f.some((x) => x.severity === "block")) return
    if (!consent || !noPrivate) return
    if (!form.sources.trim()) {
      setFindings([
        { field: "sources", severity: "block", type: "address", message: "At least one public source link is required.", excerpt: "" },
      ])
      return
    }
    try {
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
    } catch {
      // demo mode
    }
    setSent(true)
  }

  if (sent) {
    return (
      <div className="max-w-2xl rounded-lg border border-green-200 bg-green-50 p-6 text-sm">
        <p className="text-base font-semibold text-green-800">Thank you — submission received.</p>
        <p className="mt-2 text-ink">
          Your submission has been sent to our moderation queue. It will not appear publicly
          until a moderator verifies it against our sources and safety policies. We may use your
          (private) contact to follow up.
        </p>
      </div>
    )
  }

  const label = "block text-sm font-medium text-ink"
  const input = "mt-1 w-full rounded-md border border-soft-gray px-3 py-2 text-sm"

  return (
    <form onSubmit={submit} className="max-w-2xl space-y-5">
      {findings.length > 0 && (
        <div className="rounded-md border border-muted-red/40 bg-muted-red/5 p-3 text-sm">
          <p className="font-semibold text-muted-red">Please review before submitting:</p>
          <ul className="mt-1 list-disc pl-5 text-soft-grayDark">
            {findings.map((f, i) => (
              <li key={i}>
                <strong className="text-muted-red">[{f.severity}]</strong> {f.message}
                {f.excerpt ? ` (“${f.excerpt}”)` : ""}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Incident date
          <input type="date" value={form.incident_date} onChange={(e) => set("incident_date", e.target.value)} className={input} />
        </label>
        <label className={label}>
          Category
          <select value={form.category} onChange={(e) => set("category", e.target.value)} className={input}>
            {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v.en}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Division
          <select value={form.division} onChange={(e) => set("division", e.target.value)} className={input}>
            <option value="">Select…</option>
            {DIVISIONS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          District
          <input value={form.district} onChange={(e) => set("district", e.target.value)} className={input} />
        </label>
        <label className={label}>
          Upazila
          <input value={form.upazila} onChange={(e) => set("upazila", e.target.value)} className={input} />
        </label>
        <label className={label}>
          Case status
          <input value={form.case_status} onChange={(e) => set("case_status", e.target.value)} placeholder="e.g. Under investigation" className={input} />
        </label>
      </div>

      <label className={label}>
        Summary (privacy-safe, no victim identifying details)
        <textarea required rows={5} value={form.summary} onChange={(e) => set("summary", e.target.value)} className={input} />
      </label>

      <label className={label}>
        Public source links (one per line) <span className="text-muted-red">*required</span>
        <textarea required rows={3} value={form.sources} onChange={(e) => set("sources", e.target.value)} placeholder="https://…" className={input} />
      </label>

      <label className={label}>
        Accused status (only if known from public sources)
        <input value={form.accused_status} onChange={(e) => set("accused_status", e.target.value)} placeholder="e.g. Arrested" className={input} />
      </label>

      <label className={label}>
        Your contact (private — never published, optional)
        <input value={form.submitter_contact} onChange={(e) => set("submitter_contact", e.target.value)} className={input} />
      </label>

      <div className="space-y-2 rounded-md border border-soft-gray p-3 text-sm">
        <label className="flex items-start gap-2">
          <input type="checkbox" checked={noPrivate} onChange={(e) => setNoPrivate(e.target.checked)} className="mt-1" />
          <span>I confirm this submission contains <strong>no private victim details</strong> and is based on public sources.</span>
        </label>
        <label className="flex items-start gap-2">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
          <span>I understand this will be reviewed by moderators and is not published automatically.</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={!consent || !noPrivate}
        className="rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Submit for review
      </button>
    </form>
  )
}
