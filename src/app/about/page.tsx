export const metadata = { title: "About & Policies" }

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-xl font-semibold text-navy">{title}</h2>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-ink">{children}</div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <div className="container-page py-10">
      <header className="mb-8 max-w-2xl">
        <h1 className="text-2xl font-semibold text-navy">About &amp; policies</h1>
        <p className="mt-1 text-sm text-soft-grayDark">
          Shakkhi (“witness”) is a survivor-centered public accountability archive. This page
          explains who we are, how we work, and the policies that protect people.
        </p>
      </header>

      <nav className="mb-8 flex flex-wrap gap-2 text-xs">
        {[
          ["mission", "Mission"],
          ["methodology", "Methodology"],
          ["data", "Data policy"],
          ["verification", "Verification"],
          ["privacy", "Privacy"],
          ["child", "Child protection"],
          ["takedown", "Correction / takedown"],
          ["volunteer", "Volunteer guidelines"],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`} className="rounded-full border border-soft-gray px-3 py-1 text-soft-grayDark hover:border-navy hover:text-navy">
            {label}
          </a>
        ))}
      </nav>

      <div className="max-w-3xl space-y-10">
        <Section id="mission" title="Mission">
          <p>
            We document sexual violence cases in Bangladesh from 2000 to the present to support
            justice, accountability, survivor dignity, and public awareness. We believe accurate,
            verified public information helps hold institutions accountable and tracks whether
            justice is delivered — without ever endangering survivors.
          </p>
        </Section>

        <Section id="methodology" title="Methodology">
          <p>Each case is compiled from one or more verified public sources. We record:</p>
          <ul className="list-disc pl-5">
            <li>What happened (privacy-safe summary and reported circumstances)</li>
            <li>Where and when (to upazila level only — never exact addresses)</li>
            <li>The legal process and its current status</li>
            <li>A timeline of documented legal events</li>
          </ul>
          <p>We use neutral, non-sensational language and avoid graphic detail.</p>
        </Section>

        <Section id="data" title="Data policy">
          <ul className="list-disc pl-5">
            <li>We publish only information already available in verified public sources.</li>
            <li>Every published case must include at least one source link.</li>
            <li>We separate <strong>public</strong> fields from <strong>private</strong> fields; private fields are never shown.</li>
            <li>Accused details appear only when they are officially public.</li>
          </ul>
        </Section>

        <Section id="verification" title="Verification process">
          <p>Each case carries a verification level:</p>
          <ul className="list-disc pl-5">
            <li><strong>Unverified</strong> — submitted, not yet checked (never published).</li>
            <li><strong>Single source</strong> — one credible public source.</li>
            <li><strong>Corroborated</strong> — multiple independent sources agree.</li>
            <li><strong>Court confirmed</strong> — confirmed by court records or official documents.</li>
          </ul>
          <p>Moderators complete a verification checklist before a case is published.</p>
        </Section>

        <Section id="privacy" title="Privacy policy">
          <ul className="list-disc pl-5">
            <li>We do not store or publish private victim/survivor identifying data.</li>
            <li>Submitter contact details are kept private and used only to follow up.</li>
            <li>Location is generalized to upazila level.</li>
            <li>We honor legal protections on victim identity.</li>
          </ul>
        </Section>

        <Section id="child" title="Child protection policy">
          <p>
            Cases involving minors receive the strongest protection. We never publish a minor’s
            name, school, photo, address, or family details. Our tools automatically block
            attempts to publish such information, and human moderators must confirm any
            sensitive field before a child-related case goes live.
          </p>
        </Section>

        <Section id="takedown" title="Correction / takedown policy">
          <p>
            Anyone may request a correction or takedown using the button on any case page. We
            prioritize requests from survivors and their families. We review every request,
            correct verified errors promptly, and remove or further anonymize content where
            publication causes harm or where a legal requirement applies.
          </p>
        </Section>

        <Section id="volunteer" title="Volunteer guidelines">
          <ul className="list-disc pl-5">
            <li>Treat every case with dignity and care; this is about real people.</li>
            <li>Never add private victim details, even if you find them elsewhere.</li>
            <li>Always cite verified public sources; never publish rumor.</li>
            <li>Never use the archive to target, contact, or harass anyone.</li>
            <li>Escalate sensitive or child-related cases to senior moderators.</li>
          </ul>
        </Section>
      </div>
    </div>
  )
}
