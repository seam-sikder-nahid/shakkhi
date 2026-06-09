import Link from "next/link"

export const metadata = { title: "Admin" }

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/cases", label: "Case management" },
  { href: "/admin/submissions", label: "Submission review" },
  { href: "/admin/safety", label: "Safety review" },
  { href: "/admin/audit", label: "Audit log" },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page py-8">
      <div className="mb-6 rounded-md border border-yellow-300 bg-yellow-50 p-3 text-xs text-yellow-800">
        <strong>Admin preview.</strong> This is a UI mockup wired to demo data. In production,
        protect all <code>/admin</code> routes behind authentication and role checks (see README
        → “Securing the admin panel”). Never expose the service role key to the browser.
      </div>
      <div className="grid gap-6 lg:grid-cols-[200px_1fr]">
        <aside>
          <nav className="space-y-1">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-soft-gray"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  )
}
