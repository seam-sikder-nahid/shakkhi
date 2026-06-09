// Mock data for the admin UI preview (demo mode). In production these come from
// Supabase tables: submissions, correction_requests, audit_logs.
import type { Submission, CorrectionRequest } from "./types"

export const MOCK_SUBMISSIONS: Submission[] = [
  {
    id: "sub-1",
    submitter_name: "Volunteer (fictional)",
    submitter_contact: "private",
    submitted_data: {
      category: "rape",
      division: "Dhaka",
      district: "Gazipur",
      summary: "Reported assault; one source provided. (Fictional)",
      sources: "https://example.com/fictional-a",
    },
    status: "pending",
    created_at: "2025-02-10T09:00:00Z",
  },
  {
    id: "sub-2",
    submitter_name: "Anonymous",
    submitter_contact: null,
    submitted_data: {
      category: "child_sexual_abuse",
      division: "Khulna",
      summary: "Possible minor involved — needs careful safety review. (Fictional)",
      sources: "https://example.com/fictional-b",
    },
    status: "pending",
    created_at: "2025-02-12T11:30:00Z",
  },
]

export const MOCK_CORRECTIONS: CorrectionRequest[] = [
  {
    id: "cor-1",
    case_id: "55555555-5555-5555-5555-555555555555",
    requester_name: "Affected party (fictional)",
    requester_contact: "private",
    request_type: "takedown",
    message: "Requesting review of an acquitted case record. (Fictional)",
    status: "open",
    created_at: "2025-02-14T08:00:00Z",
  },
]

export interface AuditEntry {
  id: string
  user: string
  action: string
  entity_type: string
  entity_id: string
  created_at: string
}

export const MOCK_AUDIT: AuditEntry[] = [
  { id: "a-1", user: "moderator@demo", action: "publish", entity_type: "case", entity_id: "SHK-2024-0001", created_at: "2025-02-01T10:05:00Z" },
  { id: "a-2", user: "admin@demo", action: "set_verification:court_confirmed", entity_type: "case", entity_id: "SHK-2022-0042", created_at: "2025-02-03T14:20:00Z" },
  { id: "a-3", user: "moderator@demo", action: "reject_submission", entity_type: "submission", entity_id: "sub-9", created_at: "2025-02-05T16:45:00Z" },
  { id: "a-4", user: "moderator@demo", action: "redact_field:summary", entity_type: "case", entity_id: "SHK-2023-0108", created_at: "2025-02-06T09:10:00Z" },
]
