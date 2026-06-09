import { VERIFICATION_LABELS } from "@/lib/constants"
import type { VerificationLevel } from "@/lib/types"

const STYLES: Record<VerificationLevel, string> = {
  unverified: "bg-soft-gray text-soft-grayDark",
  single_source: "bg-yellow-100 text-yellow-800",
  corroborated: "bg-blue-100 text-blue-800",
  court_confirmed: "bg-green-100 text-green-800",
}

export default function VerificationBadge({ level }: { level: VerificationLevel }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${STYLES[level]}`}
      title={`Verification: ${VERIFICATION_LABELS[level].en}`}
    >
      <span aria-hidden>●</span>
      {VERIFICATION_LABELS[level].en}
    </span>
  )
}
