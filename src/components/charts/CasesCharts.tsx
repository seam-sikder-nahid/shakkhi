"use client"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const NAVY = "#0f1f3d"
const RED = "#9b2c2c"
const PALETTE = ["#0f1f3d", "#16294d", "#9b2c2c", "#c05050", "#5b6472", "#d4dbea", "#0a1730", "#e9ecf1"]

const TICK = { fontSize: 12, fill: "#5b6472" }
const MARGIN_V = { top: 8, right: 8, bottom: 8, left: -16 }
const MARGIN_H = { top: 8, right: 8, bottom: 8, left: 24 }
const BAR_RADIUS_TOP: [number, number, number, number] = [4, 4, 0, 0]
const BAR_RADIUS_RIGHT: [number, number, number, number] = [0, 4, 4, 0]

export function CasesByYearChart({ data }: { data: { year: number; count: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={MARGIN_V}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e9ecf1" />
        <XAxis dataKey="year" tick={TICK} />
        <YAxis allowDecimals={false} tick={TICK} />
        <Tooltip />
        <Bar dataKey="count" name="Cases" fill={NAVY} radius={BAR_RADIUS_TOP} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function CasesByDivisionChart({
  data,
}: {
  data: { division: string; count: number }[]
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={MARGIN_H}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e9ecf1" />
        <XAxis type="number" allowDecimals={false} tick={TICK} />
        <YAxis type="category" dataKey="division" width={90} tick={TICK} />
        <Tooltip />
        <Bar dataKey="count" name="Cases" fill={RED} radius={BAR_RADIUS_RIGHT} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function OutcomePieChart({ data }: { data: { name: string; value: number }[] }) {
  const filtered = data.filter((d) => d.value > 0)
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={filtered} dataKey="value" nameKey="name" outerRadius={100} label>
          {filtered.map((_, i) => (
            <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )
}
