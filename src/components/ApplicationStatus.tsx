/**
 * Borrower-facing Application Status View - Monochrome Edition
 */

import React from 'react'

// Types
interface ApplicationStatusProps {
  application: {
    id: string
    status: ApplicationStatus
    loanProduct: string
    requestedAmount: number
    submittedAt?: string
    estimatedDecisionDate?: string
  }
  stipulations: StipulationSummary[]
  nextAction?: NextAction
  contactOptions: ContactOption[]
}

type ApplicationStatus =
  | 'draft'
  | 'submitted'
  | 'documents_pending'
  | 'under_review'
  | 'approved'
  | 'declined'
  | 'funded'

interface StipulationSummary {
  id: string
  name: string
  friendlyDescription: string
  status: 'pending' | 'received' | 'verified'
  dueDate?: string
}

interface NextAction {
  type: 'upload_document' | 'answer_questions' | 'sign_documents' | 'wait' | 'call_us'
  title: string
  description: string
  ctaLabel?: string
  ctaUrl?: string
}

interface ContactOption {
  channel: 'chat' | 'phone' | 'email'
  label: string
  value: string
  available: boolean
}

// Status config
const STATUS_CONFIG: Record<ApplicationStatus, {
  label: string
  description: string
  step: number
}> = {
  draft: { label: 'APPLICATION STARTED', description: "You've begun your application. Let's finish it together.", step: 1 },
  submitted: { label: 'APPLICATION SUBMITTED', description: "We've received your application and are reviewing it.", step: 2 },
  documents_pending: { label: 'DOCUMENTS NEEDED', description: 'We need a few documents to continue processing your application.', step: 3 },
  under_review: { label: 'UNDER REVIEW', description: 'Your application is being reviewed by our team.', step: 4 },
  approved: { label: 'APPROVED', description: 'Congratulations. Your loan has been approved.', step: 5 },
  declined: { label: 'APPLICATION STATUS', description: "We weren't able to approve your application at this time.", step: 5 },
  funded: { label: 'FUNDED', description: 'Your loan has been funded. Check your account.', step: 6 },
}

const JOURNEY_STEPS = [
  { key: 'apply', label: 'APPLY' },
  { key: 'submit', label: 'SUBMIT' },
  { key: 'documents', label: 'DOCS' },
  { key: 'review', label: 'REVIEW' },
  { key: 'decision', label: 'DECISION' },
  { key: 'funding', label: 'FUNDING' },
]

export const ApplicationStatusView: React.FC<ApplicationStatusProps> = ({
  application,
  stipulations,
  nextAction,
  contactOptions,
}) => {
  const statusConfig = STATUS_CONFIG[application.status]
  const pendingStipulations = stipulations.filter(s => s.status === 'pending')

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <span style={styles.statusLabel}>{statusConfig.label}</span>
        <p style={styles.statusDescription}>{statusConfig.description}</p>
      </header>

      {/* Progress */}
      <JourneyProgress currentStep={statusConfig.step} />

      {/* Loan Summary */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>LOAN REQUEST</h2>
        <div style={styles.loanDetails}>
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>AMOUNT</span>
            <span style={styles.detailValue}>${application.requestedAmount.toLocaleString()}</span>
          </div>
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>PRODUCT</span>
            <span style={styles.detailValue}>{application.loanProduct}</span>
          </div>
          {application.estimatedDecisionDate && (
            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>EST. DECISION</span>
              <span style={styles.detailValue}>{formatDate(application.estimatedDecisionDate)}</span>
            </div>
          )}
        </div>
        <div style={styles.applicationId}>
          <span style={styles.applicationIdLabel}>APPLICATION_ID</span>
          <span style={styles.applicationIdValue}>{application.id}</span>
        </div>
      </section>

      {/* Next Action */}
      {nextAction && (
        <section style={styles.actionSection}>
          <h2 style={styles.sectionTitle}>NEXT STEP</h2>
          <p style={styles.actionDescription}>{nextAction.description}</p>
          {nextAction.ctaLabel && nextAction.ctaUrl && (
            <a href={nextAction.ctaUrl} style={styles.ctaButton}>{nextAction.ctaLabel}</a>
          )}
        </section>
      )}

      {/* Stipulations */}
      {stipulations.length > 0 && (
        <section style={styles.section}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>DOCUMENTS</h2>
            {pendingStipulations.length > 0 && (
              <span style={styles.countBadge}>{pendingStipulations.length} PENDING</span>
            )}
          </div>
          <ul style={styles.stipulationList}>
            {stipulations.map((stip) => (
              <StipulationItem key={stip.id} stipulation={stip} />
            ))}
          </ul>
        </section>
      )}

      {/* Help */}
      <section style={styles.helpSection}>
        <h2 style={styles.sectionTitle}>NEED HELP?</h2>
        <p style={styles.helpText}>Our team is here to assist you through the process.</p>
        <div style={styles.contactOptions}>
          {contactOptions.map((option) => (
            <ContactButton key={option.channel} option={option} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <div style={styles.footer}>
        <span style={styles.footerMono}>POWERED BY SALIENT</span>
      </div>
    </div>
  )
}

// Sub-components
const JourneyProgress: React.FC<{ currentStep: number }> = ({ currentStep }) => (
  <div style={styles.progressContainer}>
    {JOURNEY_STEPS.map((step, index) => {
      const stepNumber = index + 1
      const isCompleted = stepNumber < currentStep
      const isCurrent = stepNumber === currentStep
      return (
        <React.Fragment key={step.key}>
          <div style={styles.stepWrapper}>
            <div style={{ 
              ...styles.stepCircle, 
              ...(isCompleted ? styles.stepCompleted : {}), 
              ...(isCurrent ? styles.stepCurrent : {}),
            }}>
              {isCompleted ? '✓' : stepNumber}
            </div>
            <span style={{ 
              ...styles.stepLabel, 
              ...(isCurrent ? styles.stepLabelCurrent : {}),
            }}>
              {step.label}
            </span>
          </div>
          {index < JOURNEY_STEPS.length - 1 && (
            <div style={{ 
              ...styles.stepConnector, 
              ...(isCompleted ? styles.stepConnectorCompleted : {}),
            }} />
          )}
        </React.Fragment>
      )
    })}
  </div>
)

const StipulationItem: React.FC<{ stipulation: StipulationSummary }> = ({ stipulation }) => {
  const statusLabels: Record<string, string> = { pending: 'PENDING', received: 'RECEIVED', verified: 'VERIFIED' }

  return (
    <li style={styles.stipulationItem}>
      <div style={styles.stipulationInfo}>
        <span style={styles.stipulationName}>{stipulation.name}</span>
        <span style={styles.stipulationDescription}>{stipulation.friendlyDescription}</span>
        {stipulation.dueDate && stipulation.status === 'pending' && (
          <span style={styles.dueDate}>Due: {formatDate(stipulation.dueDate)}</span>
        )}
      </div>
      <span style={{ 
        ...styles.stipulationStatus, 
        ...(stipulation.status === 'verified' ? styles.statusVerified : {}),
        ...(stipulation.status === 'pending' ? styles.statusPending : {}),
      }}>
        {statusLabels[stipulation.status]}
      </span>
    </li>
  )
}

const ContactButton: React.FC<{ option: ContactOption }> = ({ option }) => {
  return (
    <button 
      style={{ 
        ...styles.contactButton, 
        ...(option.available ? {} : styles.contactButtonDisabled),
      }} 
      disabled={!option.available}
    >
      {option.label.toUpperCase()}
    </button>
  )
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// Styles
const styles: Record<string, React.CSSProperties> = {
  container: { 
    maxWidth: 480, 
    margin: '0 auto', 
    fontFamily: "'Inter', sans-serif", 
    backgroundColor: '#FFFFFF', 
    border: '1px solid #0F0F0F',
  },
  
  header: { 
    padding: '32px 24px',
    borderBottom: '1px solid #E5E5E5',
    textAlign: 'center',
  },
  statusLabel: { 
    fontSize: 13, 
    fontWeight: 700, 
    letterSpacing: '0.15em',
    color: '#0F0F0F',
    display: 'block',
  },
  statusDescription: { 
    fontSize: 14, 
    color: '#525252', 
    margin: '12px 0 0 0', 
    lineHeight: 1.5,
  },
  
  progressContainer: { 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: '24px',
    borderBottom: '1px solid #E5E5E5',
    backgroundColor: '#F5F5F5',
  },
  stepWrapper: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    gap: 8, 
    zIndex: 1,
  },
  stepCircle: { 
    width: 28, 
    height: 28, 
    backgroundColor: '#FFFFFF', 
    color: '#525252', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    fontSize: 11, 
    fontWeight: 700, 
    border: '2px solid #E5E5E5',
  },
  stepCompleted: { 
    backgroundColor: '#0F0F0F', 
    color: '#FFFFFF', 
    borderColor: '#0F0F0F',
  },
  stepCurrent: { 
    backgroundColor: '#0F0F0F', 
    color: '#FFFFFF', 
    borderColor: '#0F0F0F',
  },
  stepLabel: { 
    fontSize: 9, 
    color: '#525252', 
    fontWeight: 600, 
    letterSpacing: '0.1em',
  },
  stepLabelCurrent: { 
    color: '#0F0F0F',
  },
  stepConnector: { 
    flex: 1, 
    height: 1, 
    backgroundColor: '#E5E5E5', 
    marginBottom: 22, 
    marginLeft: -4, 
    marginRight: -4,
  },
  stepConnectorCompleted: { 
    backgroundColor: '#0F0F0F',
  },
  
  section: { 
    padding: 24, 
    borderBottom: '1px solid #E5E5E5',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: { 
    margin: 0,
    fontSize: 11, 
    fontWeight: 700, 
    color: '#525252', 
    letterSpacing: '0.15em',
  },
  
  actionSection: { 
    padding: 24,
    backgroundColor: '#F5F5F5',
    borderBottom: '1px solid #E5E5E5',
  },
  actionDescription: { 
    fontSize: 14, 
    color: '#0F0F0F', 
    margin: '12px 0 20px 0', 
    lineHeight: 1.6,
  },
  ctaButton: { 
    display: 'block', 
    backgroundColor: '#0F0F0F', 
    color: '#FFFFFF', 
    padding: '16px 24px', 
    textDecoration: 'none', 
    fontWeight: 700, 
    fontSize: 12, 
    width: '100%', 
    textAlign: 'center',
    letterSpacing: '0.1em',
  },
  
  loanDetails: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(3, 1fr)', 
    gap: 24, 
    marginBottom: 24,
  },
  detailItem: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: 4,
  },
  detailLabel: { 
    fontSize: 10, 
    color: '#525252', 
    letterSpacing: '0.1em', 
    fontWeight: 600,
  },
  detailValue: { 
    fontSize: 18, 
    fontWeight: 700, 
    color: '#0F0F0F',
  },
  applicationId: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    backgroundColor: '#F5F5F5',
    border: '1px solid #E5E5E5',
  },
  applicationIdLabel: { 
    fontSize: 10, 
    color: '#525252', 
    fontWeight: 600, 
    letterSpacing: '0.1em',
    fontFamily: "'JetBrains Mono', monospace",
  },
  applicationIdValue: { 
    fontSize: 12, 
    fontWeight: 600, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },
  
  stipulationList: { 
    listStyle: 'none', 
    padding: 0, 
    margin: 0, 
    display: 'flex', 
    flexDirection: 'column', 
    gap: 0,
  },
  stipulationItem: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    padding: '16px 0',
    borderBottom: '1px solid #E5E5E5',
  },
  stipulationInfo: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: 4, 
    flex: 1,
  },
  stipulationName: { 
    fontSize: 14, 
    fontWeight: 700, 
    color: '#0F0F0F',
  },
  stipulationDescription: { 
    fontSize: 13, 
    color: '#525252', 
    lineHeight: 1.4,
  },
  dueDate: { 
    fontSize: 11, 
    color: '#0F0F0F', 
    fontWeight: 600, 
    marginTop: 4,
    fontFamily: "'JetBrains Mono', monospace",
  },
  stipulationStatus: { 
    fontSize: 10, 
    fontWeight: 700, 
    padding: '6px 10px', 
    letterSpacing: '0.1em',
    backgroundColor: '#F5F5F5',
    color: '#525252',
    border: '1px solid #E5E5E5',
  },
  statusVerified: {
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    borderColor: '#0F0F0F',
  },
  statusPending: {
    backgroundColor: '#FFFFFF',
    borderColor: '#0F0F0F',
    color: '#0F0F0F',
  },
  countBadge: { 
    fontSize: 10, 
    color: '#0F0F0F', 
    fontWeight: 700, 
    padding: '4px 8px', 
    backgroundColor: '#FFFFFF',
    border: '1px solid #0F0F0F',
    letterSpacing: '0.1em',
  },
  
  helpSection: { 
    padding: 24,
  },
  helpText: { 
    fontSize: 14, 
    color: '#525252', 
    margin: '12px 0 20px 0',
  },
  contactOptions: { 
    display: 'flex', 
    gap: 8,
  },
  contactButton: { 
    flex: 1,
    padding: '14px 16px', 
    backgroundColor: '#FFFFFF', 
    border: '1px solid #0F0F0F', 
    fontSize: 11, 
    fontWeight: 700, 
    color: '#0F0F0F', 
    cursor: 'pointer',
    letterSpacing: '0.1em',
  },
  contactButtonDisabled: { 
    opacity: 0.4, 
    cursor: 'not-allowed',
    borderColor: '#E5E5E5',
    color: '#525252',
  },

  footer: {
    padding: '16px 24px',
    textAlign: 'center',
    borderTop: '1px solid #E5E5E5',
    backgroundColor: '#F5F5F5',
  },
  footerMono: {
    fontSize: 10,
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: '0.1em',
  },
}

export default ApplicationStatusView
