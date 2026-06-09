"use client"
import { useState } from "react"
import { redact, scanText, type SafetyFinding } from "@/lib/safety"

const CHECKLIST = [
  "At least one verified public source is attached",
  "Location is generalized to upazila level (no exact address)",
  "No victim name, photo, phone, email, or NID",
  "No school / institution that could identify a minor",
  "No family details (parent/guardian names)",
  "Accused details included only if officially public",
  "Neutral, non-sensational, non-victim-blaming language",
]

export default function SafetyReview() {
  const [text, setText] = useState("")
  const [isMinor, setIsMinor] = useState(false)
  const [findings, setFindings] = useState<SafetyFinding[] | null>(null)
  const [checks, setChecks] = useState<boolean[]>(Array(CHECKLIST.length).fill(false))
  const [confirmed, setConfirmed] = useState(false)

  const scan = () => setFindings(scanText("draft", text, isMinor))
  const blockers = (findings ?? []).filter((f) => f.severity === "block")
  const warnings = (findings ?? []).filter((f) => f.severity === "warn")
  const allChecked = checks.every(Boolean)
  const canPublish = findings !== null && blockers.length === 0 && allChecked && confirmed

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-medium text-ink">
          <input type="checkbox" checked={isMinor} onChange={(e) => setIsMinor(e.target.checked)} />
          This case involves a minor (raises checks to “block”)
        </label>
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setFindings(null) }}
          rows={10}
          placeholder="Paste draft summary / case background…"
          className="w-full rounded-md border border-soft-gray px-3 py-2 text-sm"
        />
        <div className="flex gap-2">
          <button onClick={scan} className="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white">Scan for risky info</button>
          <button
            onClick={() => setText(redact(text))}
            className="rounded-md border border-soft-gray px-4 py-2 text-sm font-medium"
          >
            Auto-redact
          </button>
        </div>

        {findings !== null && (
          <div className="rounded-md border border-soft-gray p-3 text-sm">
            {blockers.length === 0 && warnings.length === 0 ? (
              <p className="text-green-700">No obvious private information detected.</p>
            ) : (
              <ul className="space-y-1">
                {blockers.map((f, i) => (
                  <li key={`b${i}`} className="text-muted-red">⛔ {f.message} {f.excerpt && `(“${f.excerpt}”)`}</li>
                ))}
                {warnings.map((f, i) => (
                  <li key={`w${i}`} className="text-yellow-700">⚠️ {f.message} {f.excerpt && `(“${f.excerpt}”)`}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border border-soft-gray bg-white p-4">
          <h3 className="text-sm font-semibold text-navy">Verification checklist</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {CHECKLIST.map((item, i) => (
              <li key={i}>
                <label className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    checked={checks[i]}
                    onChange={(e) => setChecks((c) => c.map((v, j) => (j === i ? e.target.checked : v)))}
                    className="mt-1"
                  />
                  <span className={checks[i] ? "text-ink" : "text-soft-grayDark"}>{item}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} className="mt-1" />
          <span>I am an admin and I confirm any sensitive fields are appropriate to publish.</span>
        </label>

        <button
          disabled={!canPublish}
          className="w-full rounded-md bg-navy px-4 py-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {blockers.length > 0 ? "Resolve blockers before publishing" : canPublish ? "Approve for publishing" : "Complete checklist to publish"}
        </button>
      </div>
    </div>
  )
}
