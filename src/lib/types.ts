// ---------------------------------------------------------------------------
// Shakkhi shared domain types
// These mirror the database schema in /supabase/schema.sql
// ---------------------------------------------------------------------------

export type Division =
  | "Dhaka"
  | "Chattogram"
  | "Khulna"
  | "Rajshahi"
  | "Sylhet"
  | "Barishal"
  | "Rangpur"
  | "Mymensingh"

export type CaseCategory =
  | "rape"
  | "rape_and_murder"
  | "child_sexual_abuse"
  | "underage_sexual_violence"
  | "gang_rape"
  | "attempted_rape"
  | "custodial_sexual_violence"
  | "institutional_abuse"
  | "trafficking_related"
  | "other"

export type VictimAgeGroup = "child" | "adolescent" | "adult" | "unknown"

export type VictimGender = "female" | "male" | "other" | "unknown"

export type VictimIdentityStatus =
  | "anonymous"
  | "consented"
  | "publicly_reported"
  | "protected"

export type AccusedStatus =
  | "accused"
  | "arrested"
  | "charged"
  | "on_trial"
  | "convicted"
  | "acquitted"
  | "absconding"
  | "unknown"

export type VerificationLevel =
  | "unverified"
  | "single_source"
  | "corroborated"
  | "court_confirmed"

export type PublicationStatus = "draft" | "published" | "unpublished" | "archived"

export type SourceType =
  | "news"
  | "court"
  | "police"
  | "ngo"
  | "government"
  | "other"

export type PersonRole =
  | "victim"
  | "accused"
  | "convicted"
  | "witness"
  | "official"

export type PrivacyLevel = "public" | "restricted" | "private"

export type LegalEventType =
  | "incident"
  | "report_filed"
  | "arrest"
  | "charge_sheet"
  | "trial"
  | "verdict"
  | "appeal"
  | "other"

export interface LegalStatus {
  fir_gd_case_number?: string | null
  police_station?: string | null
  court_name?: string | null
  trial_status?: string | null
  verdict?: string | null
  sentence?: string | null
  appeal_status?: string | null
}

export interface Source {
  id: string
  case_id: string
  source_type: SourceType
  title: string
  url: string
  publisher?: string | null
  publication_date?: string | null
  reliability_score?: number | null
  archived_url?: string | null
  notes?: string | null
}

export interface Person {
  id: string
  case_id: string
  role: PersonRole
  display_name?: string | null // only set when officially public
  anonymized_name?: string | null
  age?: number | null
  gender?: VictimGender | null
  occupation?: string | null
  relationship_to_case?: string | null
  accused_status?: AccusedStatus | null
  public_record_only: boolean
  privacy_level: PrivacyLevel
  notes?: string | null
}

export interface LegalEvent {
  id: string
  case_id: string
  event_type: LegalEventType
  event_date?: string | null
  description?: string | null
  source_id?: string | null
  created_at: string
}

export interface CaseRecord {
  id: string
  case_code: string
  title: string
  summary: string
  incident_date?: string | null
  report_date?: string | null
  division?: Division | null
  district?: string | null
  upazila?: string | null
  category: CaseCategory
  victim_age_group: VictimAgeGroup
  victim_gender: VictimGender
  victim_identity_status: VictimIdentityStatus
  case_background?: string | null
  legal_status: LegalStatus
  accused_status: AccusedStatus
  verification_level: VerificationLevel
  publication_status: PublicationStatus
  last_updated: string
  created_at: string
  updated_at: string
  // joined relations (optional)
  persons?: Person[]
  sources?: Source[]
  legal_events?: LegalEvent[]
}

export interface Submission {
  id: string
  submitter_name?: string | null
  submitter_contact?: string | null
  submitted_data: Record<string, unknown>
  status: "pending" | "approved" | "rejected" | "merged"
  reviewer_notes?: string | null
  created_at: string
  reviewed_at?: string | null
}

export interface CorrectionRequest {
  id: string
  case_id: string
  requester_name?: string | null
  requester_contact?: string | null
  request_type: "correction" | "takedown" | "privacy" | "other"
  message: string
  status: "open" | "in_review" | "resolved" | "rejected"
  created_at: string
  resolved_at?: string | null
}
