import Link from "next/link"
import SearchBar from "@/components/SearchBar"
import CategoryCards from "@/components/CategoryCards"
import SafetyNotice from "@/components/SafetyNotice"
import CaseCard from "@/components/CaseCard"
import StatCard from "@/components/StatCard"
import BangladeshMapPreview from "@/components/BangladeshMapPreview"
import { getCases, getStats } from "@/lib/data"

export default async function HomePage() {
  const [cases, stats] = await Promise.all([
    getCases({ sort: "latest_updated" }),
    getStats(),
  ])
  const recent = cases.slice(0, 6)
  const counts = Object.fromEntries(stats.byDivision.map((d) => [d.division, d.count]))

  return (
    <div>
      {/* Hero / mission */}
      <section className="bg-navy text-white">
        <div className="container-page py-14 sm:py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-navy-50/70">
            Shakkhi · সাক্ষী · “Witness”
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
            A verified, survivor-centered public record of sexual violence cases in Bangladesh
          </h1>
          <p className="mt-4 max-w-2xl text-base text-navy-50/85">
            We document cases from 2000 to today using only verified public sources — court
            records, police statements, official documents, and reputable reporting. Our purpose
            is justice, accountability, survivor dignity, and public awareness.
          </p>
          <div className="mt-8 max-w-2xl">
            <SearchBar />
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <Link href="/archive" className="rounded-lg bg-white px-4 py-2 font-medium text-navy hover:bg-navy-50">
              Browse the archive
            </Link>
            <Link href="/submit" className="rounded-lg border border-white/30 px-4 py-2 font-medium text-white hover:bg-white/10">
              Submit a case
            </Link>
            <Link href="/resources" className="rounded-lg border border-white/30 px-4 py-2 font-medium text-white hover:bg-white/10">
              Get help
            </Link>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="container-page -mt-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard label="Documented cases" value={stats.total} hint="Verified, published" />
          <StatCard label="Conviction rate" value={`${Math.round(stats.convictionRate * 100)}%`} hint="Of published cases" />
          <StatCard label="Child-victim cases" value={stats.childVictimCases} hint="Handled with extra care" />
          <StatCard label="Pending justice" value={stats.pendingCases} hint="Awaiting outcome" />
        </div>
      </section>

      {/* Safety notice */}
      <section className="container-page mt-10">
        <SafetyNotice />
      </section>

      {/* Categories */}
      <section className="container-page mt-12">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold text-navy">Browse by category</h2>
          <Link href="/archive" className="text-sm font-medium text-navy hover:underline">
            See all →
          </Link>
        </div>
        <div className="mt-4">
          <CategoryCards />
        </div>
      </section>

      {/* Recent + map */}
      <section className="container-page mt-12 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-navy">Recent verified cases</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {recent.map((c) => (
              <CaseCard key={c.id} c={c} />
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-navy">By division</h2>
          <div className="mt-4">
            <BangladeshMapPreview counts={counts} />
          </div>
          <div className="mt-4 rounded-lg border border-soft-gray bg-white p-4 text-sm">
            <p className="font-semibold text-navy">Need help now?</p>
            <p className="mt-1 text-soft-grayDark">
              National emergency <strong>999</strong> · Women &amp; children helpline{" "}
              <strong>109</strong>. More on the{" "}
              <Link href="/resources" className="text-navy underline">Resources</Link> page.
            </p>
          </div>
        </div>
      </section>

      <div className="h-12" />
    </div>
  )
}
