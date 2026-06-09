import Link from "next/link"
import { CATEGORY_LABELS } from "@/lib/constants"
import type { CaseCategory } from "@/lib/types"

const FEATURED: CaseCategory[] = [
  "rape",
  "rape_and_murder",
  "child_sexual_abuse",
  "gang_rape",
  "custodial_sexual_violence",
  "trafficking_related",
]

export default function CategoryCards() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {FEATURED.map((cat) => (
        <Link
          key={cat}
          href={`/archive?category=${cat}`}
          className="group rounded-lg border border-soft-gray bg-white p-4 transition hover:border-navy/40 hover:shadow-sm"
        >
          <p className="text-sm font-semibold text-navy group-hover:underline">
            {CATEGORY_LABELS[cat].en}
          </p>
          <p className="mt-1 text-xs text-soft-grayDark">{CATEGORY_LABELS[cat].bn}</p>
        </Link>
      ))}
    </div>
  )
}
