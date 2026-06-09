export default function SafetyNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="note"
      className="rounded-lg border border-muted-red/30 bg-muted-red/5 p-4 text-sm text-ink"
    >
      <p className="font-semibold text-muted-red">Safety &amp; ethics notice</p>
      <p className="mt-1 text-soft-grayDark">
        This platform exists for justice, accountability, and public awareness. It is{" "}
        <strong>not</strong> a tool for harassment, doxxing, mob justice, or vigilantism. We
        publish only information from verified public sources and never host private victim
        details.
      </p>
      {!compact && (
        <ul className="mt-2 list-disc pl-5 text-soft-grayDark">
          <li>Do not use any information here to identify, contact, or target individuals.</li>
          <li>Accused persons are presumed innocent unless convicted by a court.</li>
          <li>Report harmful content or request corrections any time.</li>
        </ul>
      )}
    </div>
  )
}
