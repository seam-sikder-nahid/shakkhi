import Link from "next/link"
import { DIVISIONS } from "@/lib/constants"
import type { CSSProperties } from "react"

// Lightweight, dependency-free "map preview": a stylized grid of divisions with
// case counts. Swap this for a real Leaflet/Mapbox + GeoJSON map later
// (see README "Future improvements"). Approximate relative positions are used
// to evoke the geography of Bangladesh without external tiles.
const LAYOUT: Record<string, { row: number; col: number }> = {
  Rangpur: { row: 1, col: 2 },
  Mymensingh: { row: 1, col: 3 },
  Sylhet: { row: 1, col: 4 },
  Rajshahi: { row: 2, col: 1 },
  Dhaka: { row: 2, col: 3 },
  Khulna: { row: 3, col: 1 },
  Barishal: { row: 3, col: 3 },
  Chattogram: { row: 3, col: 4 },
}

const gridStyle: CSSProperties = { minHeight: 220 }

export default function BangladeshMapPreview({
  counts = {},
}: {
  counts?: Record<string, number>
}) {
  return (
    <div className="rounded-lg border border-soft-gray bg-navy-50/40 p-4">
      <div className="grid grid-cols-4 grid-rows-3 gap-2" style={gridStyle}>
        {DIVISIONS.map((d) => {
          const pos = LAYOUT[d]
          const count = counts[d] ?? 0
          const cellStyle: CSSProperties = { gridRow: pos.row, gridColumn: pos.col }
          return (
            <Link
              key={d}
              href={`/archive?division=${d}`}
              style={cellStyle}
              className="flex flex-col items-center justify-center rounded-md border border-navy/15 bg-white p-2 text-center transition hover:border-navy hover:shadow-sm"
            >
              <span className="text-xs font-semibold text-navy">{d}</span>
              <span className="text-lg font-bold text-muted-red">{count}</span>
              <span className="text-[10px] text-soft-grayDark">cases</span>
            </Link>
          )
        })}
      </div>
      <p className="mt-3 text-center text-xs text-soft-grayDark">
        Division view · select a division to filter the archive
      </p>
    </div>
  )
}
