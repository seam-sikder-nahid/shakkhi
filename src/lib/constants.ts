// ---------------------------------------------------------------------------
// Reference data + human-readable labels (English + Bengali)
// ---------------------------------------------------------------------------
import type {
  AccusedStatus,
  CaseCategory,
  Division,
  SourceType,
  VerificationLevel,
  VictimAgeGroup,
  VictimIdentityStatus,
} from "./types"

export const YEAR_MIN = 2000
export const YEAR_MAX = new Date().getFullYear()

export const DIVISIONS: Division[] = [
  "Dhaka",
  "Chattogram",
  "Khulna",
  "Rajshahi",
  "Sylhet",
  "Barishal",
  "Rangpur",
  "Mymensingh",
]

// A small sample of districts per division (extend as needed).
export const DISTRICTS_BY_DIVISION: Record<Division, string[]> = {
  Dhaka: ["Dhaka", "Gazipur", "Narayanganj", "Tangail", "Manikganj", "Faridpur"],
  Chattogram: ["Chattogram", "Cox's Bazar", "Cumilla", "Feni", "Noakhali"],
  Khulna: ["Khulna", "Jashore", "Satkhira", "Kushtia", "Bagerhat"],
  Rajshahi: ["Rajshahi", "Bogura", "Pabna", "Natore", "Sirajganj"],
  Sylhet: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
  Barishal: ["Barishal", "Patuakhali", "Bhola", "Pirojpur"],
  Rangpur: ["Rangpur", "Dinajpur", "Kurigram", "Gaibandha", "Nilphamari"],
  Mymensingh: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
}

export const CATEGORY_LABELS: Record<CaseCategory, { en: string; bn: string }> = {
  rape: { en: "Rape", bn: "ধর্ষণ" },
  rape_and_murder: { en: "Rape and murder", bn: "ধর্ষণ ও হত্যা" },
  child_sexual_abuse: { en: "Child sexual abuse", bn: "শিশু যৌন নির্যাতন" },
  underage_sexual_violence: { en: "Underage sexual violence", bn: "অপ্রাপ্তবযস্ক যৌন সহিংসতা" },
  gang_rape: { en: "Gang rape", bn: "গণধর্ষণ" },
  attempted_rape: { en: "Attempted rape", bn: "ধর্ষণের চেষ্টা" },
  custodial_sexual_violence: { en: "Custodial sexual violence", bn: "হেফাজতে যৌন সহিংসতা" },
  institutional_abuse: { en: "Institutional abuse", bn: "প্রাতিষ্ঠানিক নির্যাতন" },
  trafficking_related: { en: "Trafficking-related", bn: "পাচার সংশ্লিষ্ট" },
  other: { en: "Other", bn: "অন্যান্য" },
}

export const AGE_GROUP_LABELS: Record<VictimAgeGroup, { en: string; bn: string }> = {
  child: { en: "Child", bn: "শিশু" },
  adolescent: { en: "Adolescent", bn: "কিশোর" },
  adult: { en: "Adult", bn: "প্রাপ্তবযস্ক" },
  unknown: { en: "Unknown", bn: "অজানা" },
}

export const IDENTITY_STATUS_LABELS: Record<VictimIdentityStatus, { en: string; bn: string }> = {
  anonymous: { en: "Anonymous", bn: "পরিচয় গোপন" },
  consented: { en: "Identity shared with consent", bn: "সম্মতিসহ প্রকাশিত" },
  publicly_reported: { en: "Publicly reported", bn: "গণমাধ্যমে প্রকাশিত" },
  protected: { en: "Legally protected", bn: "আইনিভাবে সংরক্ষিত" },
}

export const ACCUSED_STATUS_LABELS: Record<AccusedStatus, { en: string; bn: string }> = {
  accused: { en: "Accused", bn: "অভিযুক্ত" },
  arrested: { en: "Arrested", bn: "গ্রেপ্তার" },
  charged: { en: "Charged", bn: "অভিযোগপত্রভুক্ত" },
  on_trial: { en: "On trial", bn: "বিচারাধীন" },
  convicted: { en: "Convicted", bn: "দোষী সাব্যস্ত" },
  acquitted: { en: "Acquitted", bn: "খালাস" },
  absconding: { en: "Absconding", bn: "পলাতক" },
  unknown: { en: "Unknown", bn: "অজানা" },
}

export const VERIFICATION_LABELS: Record<
  VerificationLevel,
  { en: string; bn: string; weight: number }
> = {
  unverified: { en: "Unverified", bn: "যাচাই হয়নি", weight: 0 },
  single_source: { en: "Single source", bn: "একক সূত্র", weight: 1 },
  corroborated: { en: "Corroborated", bn: "একাধিক সূত্রে নিশ্চিত", weight: 2 },
  court_confirmed: { en: "Court confirmed", bn: "আদালত কর্তৃক নিশ্চিত", weight: 3 },
}

export const SOURCE_TYPE_LABELS: Record<SourceType, { en: string; bn: string }> = {
  news: { en: "News report", bn: "সংবাদ" },
  court: { en: "Court record", bn: "আদালতের নথি" },
  police: { en: "Police statement", bn: "পুলিশের বক্তব্য" },
  ngo: { en: "NGO report", bn: "এনজিও প্রতিবেদন" },
  government: { en: "Government document", bn: "সরকারি নথি" },
  other: { en: "Other", bn: "অন্যান্য" },
}

export const SORT_OPTIONS = [
  { value: "newest_incident", label: "Newest incident date" },
  { value: "latest_updated", label: "Latest updated" },
  { value: "most_verified", label: "Most verified" },
  { value: "pending_justice", label: "Pending justice" },
] as const

export type SortOption = (typeof SORT_OPTIONS)[number]["value"]
