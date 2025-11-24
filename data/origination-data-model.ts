/**
 * Salient Origination AI – Core Data Models
 * 
 * Purpose: TypeScript interfaces defining the canonical data model
 * for origination entities. These models represent Salient's view
 * of the data, synced from/to the LOS but not replacing it.
 * 
 * Status: Illustrative prototype – not production code
 */

// =============================================================================
// ENUMS & CONSTANTS
// =============================================================================

export type ApplicationStatus =
  | 'draft'
  | 'submitted'
  | 'documents_pending'
  | 'under_review'
  | 'approved'
  | 'declined'
  | 'withdrawn'
  | 'funded';

export type StipulationStatus =
  | 'pending'
  | 'requested'
  | 'received'
  | 'under_review'
  | 'verified'
  | 'rejected'
  | 'waived';

export type DocumentType =
  | 'government_id'
  | 'paystub'
  | 'w2'
  | 'bank_statement'
  | 'tax_return'
  | 'employment_letter'
  | 'utility_bill'
  | 'other';

export type ChannelType = 'web_chat' | 'voice' | 'sms' | 'email' | 'branch';

export type QARiskLevel = 'low' | 'medium' | 'high' | 'critical';

// =============================================================================
// CORE ENTITIES
// =============================================================================

/**
 * Application
 * The central entity representing a loan application.
 * Mirrors key fields from the LOS but owned by Salient for AI operations.
 */
export interface Application {
  // Identifiers
  id: string;                          // Salient's internal ID
  losApplicationId: string;            // ID in the Loan Origination System
  lenderId: string;                    // Multi-tenant lender identifier
  
  // Borrower reference (PII stored separately)
  borrowerId: string;
  
  // Loan details
  loanProduct: string;                 // e.g., "personal_unsecured", "auto_new"
  requestedAmount: number;
  requestedTermMonths: number;
  purpose?: string;
  
  // Status & workflow
  status: ApplicationStatus;
  currentStage: string;                // Finer-grained stage within status
  assignedUnderwriterId?: string;
  
  // AI-enriched fields
  aiSummary?: ApplicationAISummary;
  riskFlags: RiskFlag[];
  
  // Timestamps
  createdAt: string;                   // ISO 8601
  updatedAt: string;
  submittedAt?: string;
  decisionAt?: string;
  fundedAt?: string;
  
  // Metadata
  source: 'web' | 'phone' | 'branch' | 'partner';
  aiAssisted: boolean;                 // Was this application touched by Salient AI?
}

/**
 * AI-generated summary attached to an application
 */
export interface ApplicationAISummary {
  oneLiner: string;                    // "W2 employee, $75K income, clean bureau, requesting $15K personal loan"
  keyFacts: KeyFact[];
  anomalies: string[];
  suggestedConditions?: string[];
  generatedAt: string;
  modelVersion: string;
}

export interface KeyFact {
  category: 'income' | 'employment' | 'credit' | 'assets' | 'obligations';
  label: string;
  value: string;
  confidence: number;                  // 0-1
  source: string;                      // e.g., "paystub", "bureau", "borrower_stated"
}

export interface RiskFlag {
  type: string;                        // e.g., "income_inconsistency", "fraud_indicator"
  severity: QARiskLevel;
  description: string;
  detectedAt: string;
  resolvedAt?: string;
  resolution?: string;
}

// =============================================================================
// BORROWER
// =============================================================================

/**
 * Borrower
 * PII-containing entity – stored with enhanced encryption and access controls.
 */
export interface Borrower {
  id: string;
  lenderId: string;
  
  // PII fields (encrypted at rest, tokenized where possible)
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  ssn?: string;                        // Tokenized reference, not raw SSN
  dateOfBirth?: string;
  
  // Address
  address?: Address;
  
  // Employment & income (extracted/verified)
  employment?: Employment[];
  statedAnnualIncome?: number;
  verifiedAnnualIncome?: number;
  
  // Preferences
  preferredChannel: ChannelType;
  languagePreference: string;          // ISO 639-1 code
  
  // Consent tracking
  consents: Consent[];
  
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street1: string;
  street2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  residenceSince?: string;             // Date
  residenceType?: 'own' | 'rent' | 'other';
}

export interface Employment {
  employerName: string;
  title?: string;
  employmentType: 'w2' | '1099' | 'self_employed' | 'retired' | 'other';
  startDate?: string;
  annualIncome?: number;
  verified: boolean;
  verificationSource?: string;
}

export interface Consent {
  type: 'credit_pull' | 'electronic_communications' | 'data_sharing' | 'esign';
  granted: boolean;
  grantedAt?: string;
  ipAddress?: string;
  channel: ChannelType;
}

// =============================================================================
// STIPULATIONS & DOCUMENTS
// =============================================================================

/**
 * Stipulation
 * A condition/requirement that must be satisfied for the application to proceed.
 */
export interface Stipulation {
  id: string;
  applicationId: string;
  
  // What's required
  name: string;                        // e.g., "Proof of Income"
  description: string;                 // Lender-facing description
  borrowerFriendlyDescription: string; // AI-generated clear explanation
  requiredDocumentTypes: DocumentType[];
  
  // Status
  status: StipulationStatus;
  
  // Outreach tracking
  requestsSent: StipulationRequest[];
  
  // Linked documents
  documentIds: string[];
  
  // Verification
  verifiedAt?: string;
  verifiedBy?: 'ai' | 'human';
  verificationNotes?: string;
  
  // Timestamps
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
}

export interface StipulationRequest {
  id: string;
  channel: ChannelType;
  sentAt: string;
  messageContent: string;              // AI-generated friendly request
  opened?: boolean;
  openedAt?: string;
  responded?: boolean;
  respondedAt?: string;
}

/**
 * Document
 * A file uploaded by the borrower or received from a third party.
 */
export interface Document {
  id: string;
  applicationId: string;
  stipulationId?: string;
  
  // File metadata
  fileName: string;
  fileType: string;                    // MIME type
  fileSizeBytes: number;
  storageUri: string;                  // Encrypted S3 path
  
  // Classification
  documentType: DocumentType;
  classificationConfidence: number;    // 0-1
  classifiedAt?: string;
  classifiedBy: 'ai' | 'human';
  
  // Extraction
  extractedFields?: ExtractedField[];
  extractionConfidence?: number;       // Overall confidence
  
  // Validation
  validationResults?: ValidationResult[];
  
  // Review status
  reviewStatus: 'pending' | 'auto_verified' | 'human_review' | 'verified' | 'rejected';
  reviewedBy?: string;
  reviewedAt?: string;
  reviewNotes?: string;
  
  // Upload metadata
  uploadedAt: string;
  uploadedVia: ChannelType;
  uploadedByBorrowerId: string;
}

export interface ExtractedField {
  fieldName: string;                   // e.g., "gross_pay", "employer_name", "pay_period_end"
  value: string | number | boolean;
  confidence: number;
  boundingBox?: BoundingBox;           // For visual verification
}

export interface BoundingBox {
  pageNumber: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ValidationResult {
  rule: string;                        // e.g., "pay_date_within_30_days"
  passed: boolean;
  message?: string;
  checkedAt: string;
}

// =============================================================================
// INTERACTIONS & QA
// =============================================================================

/**
 * Interaction
 * A conversation or touchpoint with the borrower.
 */
export interface Interaction {
  id: string;
  applicationId?: string;
  borrowerId: string;
  lenderId: string;
  
  // Channel & timing
  channel: ChannelType;
  startedAt: string;
  endedAt?: string;
  durationSeconds?: number;
  
  // Content
  transcript?: TranscriptEntry[];
  recordingUri?: string;               // For voice calls
  
  // AI handling
  aiHandled: boolean;
  aiHandledPercentage?: number;        // What portion was AI vs human
  humanAgentId?: string;
  handoffAt?: string;                  // When AI handed off to human
  
  // Classification
  primaryIntent?: string;
  intents: string[];
  
  // QA
  qaFindings: QAFinding[];
  qaScore?: number;                    // Overall risk score 0-100
  
  createdAt: string;
}

export interface TranscriptEntry {
  timestamp: string;
  speaker: 'borrower' | 'ai' | 'agent';
  text: string;
  intents?: string[];
  entities?: ExtractedEntity[];
  confidence?: number;
}

export interface ExtractedEntity {
  type: string;                        // e.g., "loan_amount", "income", "employer"
  value: string | number;
  confidence: number;
}

/**
 * QAFinding
 * A quality assurance finding from automated monitoring.
 */
export interface QAFinding {
  id: string;
  interactionId: string;
  applicationId?: string;
  
  // Finding details
  type: 'disclosure_missing' | 'disclosure_incorrect' | 'prohibited_language' | 
        'steering' | 'policy_violation' | 'fairness_concern' | 'other';
  riskLevel: QARiskLevel;
  description: string;
  
  // Evidence
  evidenceTimestamp?: string;          // Where in transcript/call
  evidenceText?: string;
  
  // Detection
  detectedAt: string;
  detectedBy: 'ai' | 'human';
  modelVersion?: string;
  confidence?: number;
  
  // Resolution
  reviewStatus: 'pending' | 'confirmed' | 'dismissed' | 'escalated';
  reviewedBy?: string;
  reviewedAt?: string;
  reviewNotes?: string;
  
  // Remediation
  remediationRequired?: boolean;
  remediationAction?: string;
  remediationCompletedAt?: string;
}

// =============================================================================
// UNDERWRITER DECISION
// =============================================================================

/**
 * UnderwriterDecision
 * The final credit decision on an application.
 * Salient does NOT make this decision – we surface it for tracking and feedback.
 */
export interface UnderwriterDecision {
  id: string;
  applicationId: string;
  
  // Decision
  decision: 'approved' | 'declined' | 'counter_offer' | 'pending_conditions';
  
  // Approved terms (if applicable)
  approvedAmount?: number;
  approvedRate?: number;
  approvedTermMonths?: number;
  conditions?: string[];
  
  // Decline reasons (if applicable)
  declineReasons?: string[];
  adverseActionReasons?: string[];
  
  // Decision maker
  underwriterId: string;
  decidedAt: string;
  
  // AI assistance tracking
  copilotUsed: boolean;
  copilotSuggestedDecision?: string;
  underwriterOverrodeCopilot?: boolean;
  
  // Rationale
  rationaleText?: string;              // Underwriter's written rationale
  aiDraftedRationale?: string;         // Co-pilot's suggested rationale
  
  // For feedback loops
  feedbackCaptured?: boolean;
}

// =============================================================================
// EVENTS (for the event bus)
// =============================================================================

/**
 * Base event envelope for all Salient events
 */
export interface SalientEvent<T = unknown> {
  eventId: string;
  eventType: SalientEventType;
  timestamp: string;
  
  // Context
  lenderId: string;
  applicationId?: string;
  borrowerId?: string;
  
  // Payload
  payload: T;
  
  // Metadata
  metadata: {
    source: 'conversation-ai' | 'doc-intel' | 'qa-engine' | 'copilot' | 'platform';
    version: string;
    traceId: string;
    correlationId?: string;
  };
}

export type SalientEventType =
  // Application events
  | 'application.created'
  | 'application.updated'
  | 'application.submitted'
  | 'application.status_changed'
  
  // Stipulation events
  | 'stipulation.created'
  | 'stipulation.request_sent'
  | 'stipulation.document_received'
  | 'stipulation.verified'
  
  // Document events
  | 'document.uploaded'
  | 'document.classified'
  | 'document.extracted'
  | 'document.validated'
  | 'document.review_completed'
  
  // Interaction events
  | 'interaction.started'
  | 'interaction.ended'
  | 'interaction.handoff'
  | 'interaction.qa_completed'
  
  // Decision events
  | 'decision.made'
  | 'decision.copilot_suggestion'
  
  // QA events
  | 'qa.finding_detected'
  | 'qa.finding_reviewed';

