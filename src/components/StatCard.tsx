export default function StatCard({
  label,
  value,
  hint,
}: {
  label: string
  value: string | number
  hint?: string
}) {
  return (
    <div className="rounded-lg border border-soft-gray bg-white p-5">
      <p className="text-3xl font-semibold text-navy">{value}</p>
      <p className="mt-1 text-sm font-medium text-ink">{label}</p>
      {hint && <p className="mt-1 text-xs text-soft-grayDark">{hint}</p>}
    </div>
  )
}
