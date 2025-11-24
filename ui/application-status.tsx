/**
 * Salient Origination AI – Application Status View
 * 
 * Purpose: Borrower-facing component showing where they are in the
 * origination journey and what's needed next.
 * 
 * Status: Illustrative prototype – not production code
 * 
 * Design principles:
 * - Clear, friendly language (no jargon)
 * - Progress visibility reduces anxiety
 * - Actionable next steps are prominent
 * - Mobile-first, accessible
 */

import React from 'react';

// =============================================================================
// TYPES
// =============================================================================

interface ApplicationStatusProps {
  application: {
    id: string;
    status: ApplicationStatus;
    loanProduct: string;
    requestedAmount: number;
    submittedAt?: string;
    estimatedDecisionDate?: string;
  };
  stipulations: StipulationSummary[];
  nextAction?: NextAction;
  contactOptions: ContactOption[];
}

type ApplicationStatus =
  | 'draft'
  | 'submitted'
  | 'documents_pending'
  | 'under_review'
  | 'approved'
  | 'declined'
  | 'funded';

interface StipulationSummary {
  id: string;
  name: string;
  friendlyDescription: string;
  status: 'pending' | 'received' | 'verified';
  dueDate?: string;
}

interface NextAction {
  type: 'upload_document' | 'answer_questions' | 'sign_documents' | 'wait' | 'call_us';
  title: string;
  description: string;
  ctaLabel?: string;
  ctaUrl?: string;
}

interface ContactOption {
  channel: 'chat' | 'phone' | 'email';
  label: string;
  value: string;
  available: boolean;
}

// =============================================================================
// STATUS CONFIGURATION
// =============================================================================

const STATUS_CONFIG: Record<ApplicationStatus, {
  label: string;
  description: string;
  color: string;
  icon: string;
  step: number;
}> = {
  draft: {
    label: 'Application Started',
    description: "You've begun your application. Let's finish it together!",
    color: '#6B7280',
    icon: '📝',
    step: 1,
  },
  submitted: {
    label: 'Application Submitted',
    description: "We've received your application and are reviewing it.",
    color: '#3B82F6',
    icon: '✓',
    step: 2,
  },
  documents_pending: {
    label: 'Documents Needed',
    description: 'We need a few documents to continue processing your application.',
    color: '#F59E0B',
    icon: '📄',
    step: 3,
  },
  under_review: {
    label: 'Under Review',
    description: 'Your application is being reviewed by our team.',
    color: '#8B5CF6',
    icon: '🔍',
    step: 4,
  },
  approved: {
    label: 'Approved!',
    description: 'Congratulations! Your loan has been approved.',
    color: '#10B981',
    icon: '🎉',
    step: 5,
  },
  declined: {
    label: 'Application Status',
    description: "We weren't able to approve your application at this time.",
    color: '#EF4444',
    icon: '📋',
    step: 5,
  },
  funded: {
    label: 'Funded',
    description: 'Your loan has been funded. Check your account!',
    color: '#10B981',
    icon: '💰',
    step: 6,
  },
};

const JOURNEY_STEPS = [
  { key: 'apply', label: 'Apply' },
  { key: 'submit', label: 'Submit' },
  { key: 'documents', label: 'Documents' },
  { key: 'review', label: 'Review' },
  { key: 'decision', label: 'Decision' },
  { key: 'funding', label: 'Funding' },
];

// =============================================================================
// COMPONENTS
// =============================================================================

export const ApplicationStatusView: React.FC<ApplicationStatusProps> = ({
  application,
  stipulations,
  nextAction,
  contactOptions,
}) => {
  const statusConfig = STATUS_CONFIG[application.status];
  const pendingStipulations = stipulations.filter(s => s.status === 'pending');
  
  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <span style={styles.icon}>{statusConfig.icon}</span>
        <div>
          <h1 style={{ ...styles.statusLabel, color: statusConfig.color }}>
            {statusConfig.label}
          </h1>
          <p style={styles.statusDescription}>{statusConfig.description}</p>
        </div>
      </header>

      {/* Progress Timeline */}
      <JourneyProgress currentStep={statusConfig.step} />

      {/* Loan Summary */}
      <section style={styles.card}>
        <h2 style={styles.cardTitle}>Your Loan Request</h2>
        <div style={styles.loanDetails}>
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>Amount</span>
            <span style={styles.detailValue}>
              ${application.requestedAmount.toLocaleString()}
            </span>
          </div>
          <div style={styles.detailItem}>
            <span style={styles.detailLabel}>Product</span>
            <span style={styles.detailValue}>{application.loanProduct}</span>
          </div>
          {application.estimatedDecisionDate && (
            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>Est. Decision</span>
              <span style={styles.detailValue}>
                {formatDate(application.estimatedDecisionDate)}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Next Action (if any) */}
      {nextAction && (
        <section style={{ ...styles.card, ...styles.actionCard }}>
          <h2 style={styles.cardTitle}>What's Next</h2>
          <p style={styles.actionDescription}>{nextAction.description}</p>
          {nextAction.ctaLabel && nextAction.ctaUrl && (
            <a href={nextAction.ctaUrl} style={styles.ctaButton}>
              {nextAction.ctaLabel}
            </a>
          )}
        </section>
      )}

      {/* Stipulations / Documents Needed */}
      {stipulations.length > 0 && (
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>
            Documents {pendingStipulations.length > 0 && `(${pendingStipulations.length} needed)`}
          </h2>
          <ul style={styles.stipulationList}>
            {stipulations.map((stip) => (
              <StipulationItem key={stip.id} stipulation={stip} />
            ))}
          </ul>
        </section>
      )}

      {/* Help Section */}
      <section style={styles.helpSection}>
        <h2 style={styles.helpTitle}>Need Help?</h2>
        <p style={styles.helpText}>
          Our team is here to assist you through the process.
        </p>
        <div style={styles.contactOptions}>
          {contactOptions.map((option) => (
            <ContactButton key={option.channel} option={option} />
          ))}
        </div>
      </section>
    </div>
  );
};

// -----------------------------------------------------------------------------
// Sub-components
// -----------------------------------------------------------------------------

const JourneyProgress: React.FC<{ currentStep: number }> = ({ currentStep }) => (
  <div style={styles.progressContainer}>
    {JOURNEY_STEPS.map((step, index) => {
      const stepNumber = index + 1;
      const isCompleted = stepNumber < currentStep;
      const isCurrent = stepNumber === currentStep;
      
      return (
        <React.Fragment key={step.key}>
          <div style={styles.stepWrapper}>
            <div
              style={{
                ...styles.stepCircle,
                ...(isCompleted ? styles.stepCompleted : {}),
                ...(isCurrent ? styles.stepCurrent : {}),
              }}
            >
              {isCompleted ? '✓' : stepNumber}
            </div>
            <span
              style={{
                ...styles.stepLabel,
                ...(isCurrent ? styles.stepLabelCurrent : {}),
              }}
            >
              {step.label}
            </span>
          </div>
          {index < JOURNEY_STEPS.length - 1 && (
            <div
              style={{
                ...styles.stepConnector,
                ...(isCompleted ? styles.stepConnectorCompleted : {}),
              }}
            />
          )}
        </React.Fragment>
      );
    })}
  </div>
);

const StipulationItem: React.FC<{ stipulation: StipulationSummary }> = ({
  stipulation,
}) => {
  const statusStyles: Record<string, React.CSSProperties> = {
    pending: { color: '#F59E0B', backgroundColor: '#FEF3C7' },
    received: { color: '#3B82F6', backgroundColor: '#DBEAFE' },
    verified: { color: '#10B981', backgroundColor: '#D1FAE5' },
  };

  const statusLabels: Record<string, string> = {
    pending: 'Needed',
    received: 'Received',
    verified: 'Verified ✓',
  };

  return (
    <li style={styles.stipulationItem}>
      <div style={styles.stipulationInfo}>
        <span style={styles.stipulationName}>{stipulation.name}</span>
        <span style={styles.stipulationDescription}>
          {stipulation.friendlyDescription}
        </span>
        {stipulation.dueDate && stipulation.status === 'pending' && (
          <span style={styles.dueDate}>Due: {formatDate(stipulation.dueDate)}</span>
        )}
      </div>
      <span style={{ ...styles.stipulationStatus, ...statusStyles[stipulation.status] }}>
        {statusLabels[stipulation.status]}
      </span>
    </li>
  );
};

const ContactButton: React.FC<{ option: ContactOption }> = ({ option }) => {
  const icons: Record<string, string> = {
    chat: '💬',
    phone: '📞',
    email: '✉️',
  };

  return (
    <button
      style={{
        ...styles.contactButton,
        ...(option.available ? {} : styles.contactButtonDisabled),
      }}
      disabled={!option.available}
    >
      <span>{icons[option.channel]}</span>
      <span>{option.label}</span>
    </button>
  );
};

// -----------------------------------------------------------------------------
// Utilities
// -----------------------------------------------------------------------------

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// =============================================================================
// STYLES
// =============================================================================

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 480,
    margin: '0 auto',
    padding: 24,
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    backgroundColor: '#F9FAFB',
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 16,
    marginBottom: 24,
  },
  icon: {
    fontSize: 40,
  },
  statusLabel: {
    fontSize: 24,
    fontWeight: 700,
    margin: 0,
  },
  statusDescription: {
    fontSize: 15,
    color: '#6B7280',
    margin: '4px 0 0 0',
  },
  
  // Progress
  progressContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    padding: '16px 0',
    overflowX: 'auto',
  },
  stepWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    backgroundColor: '#E5E7EB',
    color: '#9CA3AF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 14,
    fontWeight: 600,
  },
  stepCompleted: {
    backgroundColor: '#10B981',
    color: '#fff',
  },
  stepCurrent: {
    backgroundColor: '#4F46E5',
    color: '#fff',
    boxShadow: '0 0 0 4px rgba(79, 70, 229, 0.2)',
  },
  stepLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  stepLabelCurrent: {
    color: '#4F46E5',
    fontWeight: 600,
  },
  stepConnector: {
    flex: 1,
    height: 2,
    backgroundColor: '#E5E7EB',
    marginBottom: 24,
  },
  stepConnectorCompleted: {
    backgroundColor: '#10B981',
  },
  
  // Cards
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#111827',
    margin: '0 0 16px 0',
  },
  actionCard: {
    borderLeft: '4px solid #4F46E5',
  },
  actionDescription: {
    fontSize: 14,
    color: '#4B5563',
    margin: '0 0 16px 0',
    lineHeight: 1.5,
  },
  ctaButton: {
    display: 'inline-block',
    backgroundColor: '#4F46E5',
    color: '#fff',
    padding: '12px 24px',
    borderRadius: 8,
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: 14,
  },
  
  // Loan details
  loanDetails: {
    display: 'flex',
    gap: 24,
    flexWrap: 'wrap',
  },
  detailItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  detailLabel: {
    fontSize: 12,
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  detailValue: {
    fontSize: 18,
    fontWeight: 600,
    color: '#111827',
  },
  
  // Stipulations
  stipulationList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  stipulationItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '12px 0',
    borderBottom: '1px solid #F3F4F6',
  },
  stipulationInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    flex: 1,
  },
  stipulationName: {
    fontSize: 14,
    fontWeight: 600,
    color: '#111827',
  },
  stipulationDescription: {
    fontSize: 13,
    color: '#6B7280',
  },
  dueDate: {
    fontSize: 12,
    color: '#F59E0B',
    fontWeight: 500,
  },
  stipulationStatus: {
    fontSize: 12,
    fontWeight: 600,
    padding: '4px 8px',
    borderRadius: 4,
  },
  
  // Help section
  helpSection: {
    textAlign: 'center',
    padding: '24px 0',
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#111827',
    margin: '0 0 8px 0',
  },
  helpText: {
    fontSize: 14,
    color: '#6B7280',
    margin: '0 0 16px 0',
  },
  contactOptions: {
    display: 'flex',
    justifyContent: 'center',
    gap: 12,
  },
  contactButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 16px',
    backgroundColor: '#fff',
    border: '1px solid #E5E7EB',
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 500,
    color: '#374151',
    cursor: 'pointer',
  },
  contactButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
};

// =============================================================================
// EXAMPLE USAGE
// =============================================================================

export const ExampleApplicationStatus: React.FC = () => {
  const exampleProps: ApplicationStatusProps = {
    application: {
      id: 'app_12345',
      status: 'documents_pending',
      loanProduct: 'Personal Loan',
      requestedAmount: 15000,
      submittedAt: '2025-03-10T14:30:00Z',
      estimatedDecisionDate: '2025-03-17T00:00:00Z',
    },
    stipulations: [
      {
        id: 'stip_1',
        name: 'Proof of Income',
        friendlyDescription: 'Your last two paystubs or a recent W-2',
        status: 'pending',
        dueDate: '2025-03-14T00:00:00Z',
      },
      {
        id: 'stip_2',
        name: 'Government ID',
        friendlyDescription: "Driver's license or passport",
        status: 'verified',
      },
      {
        id: 'stip_3',
        name: 'Bank Statement',
        friendlyDescription: 'Most recent monthly statement',
        status: 'received',
      },
    ],
    nextAction: {
      type: 'upload_document',
      title: 'Upload Your Paystubs',
      description:
        "We need your last two paystubs to verify your income. You can upload photos – just make sure all the text is readable.",
      ctaLabel: 'Upload Documents',
      ctaUrl: '/upload',
    },
    contactOptions: [
      { channel: 'chat', label: 'Chat', value: 'chat', available: true },
      { channel: 'phone', label: 'Call', value: '1-800-555-0123', available: true },
      { channel: 'email', label: 'Email', value: 'support@lender.com', available: true },
    ],
  };

  return <ApplicationStatusView {...exampleProps} />;
};

export default ApplicationStatusView;

