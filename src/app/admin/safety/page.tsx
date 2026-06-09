import SafetyReview from "@/components/admin/SafetyReview"

export default function AdminSafety() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-navy">Safety review</h1>
      <p className="mt-1 text-sm text-soft-grayDark">
        Paste a draft case summary or background below. The tool flags likely private
        information (phone, email, ID, address, school, family details) and blocks publishing of
        identifying details — especially for cases involving minors. A redaction helper is
        included. Admin confirmation is required before any sensitive field is published.
      </p>
      <div className="mt-6">
        <SafetyReview />
      </div>
    </div>
  )
}
