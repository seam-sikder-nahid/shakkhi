import SubmitForm from "@/components/SubmitForm"

export const metadata = { title: "Submit a Case" }

export default function SubmitPage() {
  return (
    <div className="container-page py-10">
      <header className="mb-6 max-w-2xl">
        <h1 className="text-2xl font-semibold text-navy">Submit a case</h1>
        <p className="mt-1 text-sm text-soft-grayDark">
          Help build an accurate public record. Submissions are <strong>not</strong> published
          immediately — every submission is reviewed by our moderators against our verification
          and safety policies before it can appear in the archive.
        </p>
      </header>

      <div className="mb-6 rounded-md border-l-4 border-muted-red bg-muted-red/5 p-4 text-sm text-muted-red">
        <strong>Do not submit private details about a victim/survivor</strong> — no names,
        photos, exact addresses, schools, phone numbers, or family information. Submit only
        information that already appears in verified public sources.
      </div>

      <SubmitForm />
    </div>
  )
}
