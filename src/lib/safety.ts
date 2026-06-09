// ---------------------------------------------------------------------------
// Data-safety helpers: PII / risky-detail detection + redaction helper.
// Used by the admin Safety Review and by the public submission validator.
// These are heuristics — they assist human moderators, they do not replace them.
// ---------------------------------------------------------------------------

export interface SafetyFinding {
  field: string
  severity: "block" | "warn"
  type:
    | "phone"
    | "email"
    | "national_id"
    | "address"
    | "school"
    | "family_detail"
    | "named_minor"
  message: string
  excerpt: string
}

const PHONE_RE = /(?:\+?88)?0?1[3-9]\d{8}\b/g
const EMAIL_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi
// Bangladesh National ID: 10, 13, or 17 digit numbers
const NID_RE = /\b(\d{10}|\d{13}|\d{17})\b/g
const ADDRESS_HINTS = [
  "house no",
  "holding no",
  "road no",
  "flat",
  "village",
  "para",
  "বাসা",
  "গ্রাম",
  "রোড",
]
const SCHOOL_HINTS = [
  "school",
  "college",
  "madrasa",
  "madrasah",
  "university",
  "স্কুল",
  "কলেজ",
  "মাদ্রাসা",
]
const FAMILY_HINTS = [
  "father's name",
  "mother's name",
  "daughter of",
  "son of",
  "guardian",
  "পিতা",
  "মাতা",
]

function excerptAround(text: string, index: number, len = 24): string {
  const start = Math.max(0, index - len)
  const end = Math.min(text.length, index + len)
  return (start > 0 ? "…" : "") + text.slice(start, end).trim() + (end < text.length ? "…" : "")
}

/**
 * Scan a free-text field for risky personal information.
 * `isMinorContext` raises severity: naming a minor victim should block publish.
 */
export function scanText(
  field: string,
  text: string | null | undefined,
  isMinorContext = false,
): SafetyFinding[] {
  if (!text) return []
  const findings: SafetyFinding[] = []
  const lower = text.toLowerCase()

  let m: RegExpExecArray | null
  PHONE_RE.lastIndex = 0
  while ((m = PHONE_RE.exec(text))) {
    findings.push({
      field,
      severity: "block",
      type: "phone",
      message: "Possible phone number detected. Remove before publishing.",
      excerpt: excerptAround(text, m.index),
    })
  }
  EMAIL_RE.lastIndex = 0
  while ((m = EMAIL_RE.exec(text))) {
    findings.push({
      field,
      severity: "block",
      type: "email",
      message: "Possible email address detected. Remove before publishing.",
      excerpt: excerptAround(text, m.index),
    })
  }
  NID_RE.lastIndex = 0
  while ((m = NID_RE.exec(text))) {
    findings.push({
      field,
      severity: "block",
      type: "national_id",
      message: "Possible national ID / long number. Remove before publishing.",
      excerpt: excerptAround(text, m.index),
    })
  }
  for (const hint of ADDRESS_HINTS) {
    const i = lower.indexOf(hint)
    if (i >= 0)
      findings.push({
        field,
        severity: isMinorContext ? "block" : "warn",
        type: "address",
        message: "Possible street-level address. Keep location to upazila level.",
        excerpt: excerptAround(text, i),
      })
  }
  for (const hint of SCHOOL_HINTS) {
    const i = lower.indexOf(hint)
    if (i >= 0)
      findings.push({
        field,
        severity: isMinorContext ? "block" : "warn",
        type: "school",
        message: "Possible school/institution name that could identify a minor.",
        excerpt: excerptAround(text, i),
      })
  }
  for (const hint of FAMILY_HINTS) {
    const i = lower.indexOf(hint)
    if (i >= 0)
      findings.push({
        field,
        severity: isMinorContext ? "block" : "warn",
        type: "family_detail",
        message: "Possible family detail that could identify the victim.",
        excerpt: excerptAround(text, i),
      })
  }
  return findings
}

/** Redaction helper: replace likely PII with safe placeholders. */
export function redact(text: string): string {
  return text
    .replace(PHONE_RE, "[redacted phone]")
    .replace(EMAIL_RE, "[redacted email]")
    .replace(NID_RE, "[redacted ID]")
}

/**
 * Publishing gate. Returns the list of blocking findings; empty array = OK.
 * Source-required publishing rule is enforced separately (see hasSources).
 */
export function publishBlockers(args: {
  isMinorVictim: boolean
  summary?: string | null
  caseBackground?: string | null
  hasSources: boolean
}): { blockers: SafetyFinding[]; needsSource: boolean } {
  const blockers: SafetyFinding[] = []
  blockers.push(
    ...scanText("summary", args.summary, args.isMinorVictim).filter(
      (f) => f.severity === "block",
    ),
  )
  blockers.push(
    ...scanText("case_background", args.caseBackground, args.isMinorVictim).filter(
      (f) => f.severity === "block",
    ),
  )
  return { blockers, needsSource: !args.hasSources }
}
