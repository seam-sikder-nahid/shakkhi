import { NextResponse } from "next/server"
import { getSupabaseAdmin } from "@/lib/supabase/server"
import { scanText } from "@/lib/safety"

// POST /api/submissions — public submission intake. Always lands in the review
// queue with status "pending"; never auto-published.
export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const summary = String(body.summary ?? "")
  const sources = String(body.sources ?? "")

  // Server-side safety + source-required checks (defense in depth).
  const blockers = scanText("summary", summary).filter((f) => f.severity === "block")
  if (blockers.length > 0) {
    return NextResponse.json(
      { error: "Submission contains likely private information.", findings: blockers },
      { status: 422 },
    )
  }
  if (!sources.trim()) {
    return NextResponse.json({ error: "At least one source link is required." }, { status: 422 })
  }

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    // DEMO MODE: no database configured. Acknowledge without persisting.
    return NextResponse.json({ ok: true, demo: true })
  }

  const { error } = await supabase.from("submissions").insert({
    submitter_name: body.submitter_name ?? null,
    submitter_contact: body.submitter_contact ?? null,
    submitted_data: body,
    status: "pending",
  })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
