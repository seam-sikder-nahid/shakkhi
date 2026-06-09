import Link from "next/link"

export const metadata = { title: "Resources & Help" }

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-soft-gray bg-white p-5">
      <h2 className="text-lg font-semibold text-navy">{title}</h2>
      <div className="mt-2 text-sm leading-relaxed text-ink">{children}</div>
    </section>
  )
}

export default function ResourcesPage() {
  return (
    <div className="container-page py-10">
      <header className="mb-6 max-w-2xl">
        <h1 className="text-2xl font-semibold text-navy">Resources &amp; help</h1>
        <p className="mt-1 text-sm text-soft-grayDark">
          If you or someone you know is in danger or needs support, these resources may help.
          In an emergency, call <strong>999</strong> immediately.
        </p>
      </header>

      <div className="rounded-md border-l-4 border-muted-red bg-muted-red/5 p-4 text-sm">
        <p className="font-semibold text-muted-red">Emergency contacts (Bangladesh)</p>
        <ul className="mt-2 grid gap-1 sm:grid-cols-2">
          <li>National Emergency Service: <strong>999</strong></li>
          <li>National Helpline (Women &amp; Children): <strong>109</strong></li>
          <li>Child Helpline: <strong>1098</strong></li>
          <li>One-Stop Crisis Centre (OCC): available at major govt. medical college hospitals</li>
        </ul>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <Card title="Legal aid organizations">
          <ul className="list-disc pl-5">
            <li>National Legal Aid Services Organisation (NLASO) — government legal aid</li>
            <li>Bangladesh National Woman Lawyers’ Association (BNWLA)</li>
            <li>Ain o Salish Kendra (ASK)</li>
            <li>Bangladesh Legal Aid and Services Trust (BLAST)</li>
          </ul>
          <p className="mt-2 text-xs text-soft-grayDark">
            Confirm current contact details directly with each organization.
          </p>
        </Card>

        <Card title="Survivor support organizations">
          <ul className="list-disc pl-5">
            <li>One-Stop Crisis Centres (OCC) under the Ministry of Women &amp; Children Affairs</li>
            <li>Naripokkho</li>
            <li>BRAC — social empowerment &amp; legal support programs</li>
            <li>Manusher Jonno Foundation partners</li>
          </ul>
        </Card>

        <Card title="How to report to police">
          <ol className="list-decimal pl-5">
            <li>Go to the nearest police station to file a First Information Report (FIR), or a General Diary (GD) entry.</li>
            <li>You can bring a trusted person, lawyer, or NGO representative for support.</li>
            <li>Keep a copy of the FIR/GD number for follow-up.</li>
            <li>Cases may be handled under the Women and Children Repression Prevention Act.</li>
          </ol>
        </Card>

        <Card title="Medical support">
          <ul className="list-disc pl-5">
            <li>Seek medical care as soon as possible — health comes first.</li>
            <li>One-Stop Crisis Centres provide medical, legal, and psychosocial support together.</li>
            <li>Medico-legal examination can be important for any future case.</li>
          </ul>
        </Card>

        <Card title="Evidence preservation (general guidance)">
          <ul className="list-disc pl-5">
            <li>Try not to wash, change clothes, or clean the location before medical/forensic care if a case may be pursued.</li>
            <li>Preserve clothing and any items in paper (not plastic) bags if possible.</li>
            <li>Save digital evidence (messages, call logs, screenshots).</li>
          </ul>
          <p className="mt-2 text-xs text-soft-grayDark">
            This is general information, not legal advice. A survivor’s health, safety, and
            consent always come first.
          </p>
        </Card>

        <Card title="Mental health support">
          <ul className="list-disc pl-5">
            <li>Kaan Pete Roi — emotional support &amp; suicide-prevention helpline</li>
            <li>National Institute of Mental Health (NIMH), Dhaka</li>
            <li>Psychosocial counselling at OCCs</li>
          </ul>
        </Card>
      </div>

      <Card title="Your rights under Bangladesh law (overview)">
        <ul className="list-disc pl-5">
          <li>Sexual violence is a criminal offence under Bangladeshi law, including the Women and Children Repression Prevention Act, 2000 (as amended).</li>
          <li>Survivors have the right to file a case, to medical care, and to legal aid.</li>
          <li>The law restricts the publication of information that identifies victims/survivors.</li>
          <li>Children are entitled to additional protections under the Children Act, 2013.</li>
        </ul>
        <p className="mt-2 text-xs text-soft-grayDark">
          This is a simplified overview, not legal advice. Consult a qualified lawyer or legal
          aid organization for guidance on a specific situation.
        </p>
      </Card>

      <section className="mt-6 rounded-lg border border-soft-gray bg-white p-5">
        <h2 className="text-lg font-semibold text-navy">FAQs</h2>
        <div className="mt-3 space-y-4 text-sm">
          <div>
            <p className="font-medium text-ink">Does this site publish victim names?</p>
            <p className="text-soft-grayDark">No. We never publish private victim/survivor details and use privacy-safe summaries.</p>
          </div>
          <div>
            <p className="font-medium text-ink">Where does the data come from?</p>
            <p className="text-soft-grayDark">Only verified public sources: court records, police statements, official documents, and reputable reporting. Every case lists its sources.</p>
          </div>
          <div>
            <p className="font-medium text-ink">Someone is affected by a record. How do we fix or remove it?</p>
            <p className="text-soft-grayDark">Use the correction/takedown button on any case page, or see the <Link href="/about#takedown" className="text-navy underline">takedown policy</Link>.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
