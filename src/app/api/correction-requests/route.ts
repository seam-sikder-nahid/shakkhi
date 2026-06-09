import { NextResponse } from "next/server"
import { getSupabaseAdmin } from "@/lib/supabase/server"

// POST /api/correction-requests — records a correction/takedown request for review.
export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  if (!body.message || !String(body.message).trim()) {
    return NextResponse.json({ error: "A message is required." }, { status: 422 })
  }

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return NextResponse.json({ ok: true, demo: true })
  }

  // Resolve case_code -> case_id when provided.
  let caseId: string | null = null
  if (body.case_code) {
    const { data } = await supabase
      .from("cases")
      .select("id")
      .eq("case_code", body.case_code)
      .maybeSingle()
    caseId = data?.id ?? null
  }

  const { error } = await supabase.from("correction_requests").insert({
    case_id: caseId,
    requester_name: body.requester_name ?? null,
    requester_contact: body.contact ?? null,
    request_type: body.type ?? "correction",
    message: body.message,
    status: "open",
  })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
