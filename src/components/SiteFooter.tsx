import Link from "next/link"

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-soft-gray bg-navy text-white">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-semibold">Shakkhi · সাক্ষী</p>
          <p className="mt-2 text-sm text-navy-50/80">
            A verified, survivor-centered public accountability archive. Built for justice,
            dignity, and awareness — never for harassment.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-navy-50/70">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/archive" className="hover:underline">Case Archive</Link></li>
            <li><Link href="/statistics" className="hover:underline">Statistics</Link></li>
            <li><Link href="/submit" className="hover:underline">Submit a Case</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-navy-50/70">Support</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/resources" className="hover:underline">Help &amp; Resources</Link></li>
            <li><Link href="/about" className="hover:underline">About &amp; Policies</Link></li>
            <li><Link href="/about#takedown" className="hover:underline">Correction / Takedown</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-navy-50/70">In crisis?</p>
          <p className="mt-3 text-sm text-navy-50/80">
            National Emergency: <strong>999</strong><br />
            National Helpline (women &amp; children): <strong>109</strong>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-4 text-xs text-navy-50/70">
          This platform publishes only information from verified public sources. It does not
          host private victim data. Do not use this information for harassment or vigilantism.
        </div>
      </div>
    </footer>
  )
}
