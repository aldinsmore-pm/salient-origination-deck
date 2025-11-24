/**
 * Borrower Journey Map - Monochrome Edition
 * Shows the 9-step origination process with Salient touchpoints
 */

import React, { useState } from 'react'

interface JourneyStep {
  number: number
  name: string
  description: string
  borrowerPain: string
  lenderPain: string
  salientValue: string | null
  modules: string[]
  isHandoff: boolean
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: 1,
    name: 'Lead & Initial Inquiry',
    description: 'Borrower clicks an ad, visits the website, or calls in. Exploring whether they qualify and what terms might look like.',
    borrowerPain: 'Unclear if they qualify; generic information; long hold times',
    lenderPain: 'High volume of unqualified leads; agents handling repetitive questions',
    salientValue: 'Conversation AI handles initial qualification questions, explains products in plain language, and routes qualified leads with context',
    modules: ['CONVERSATION_AI'],
    isHandoff: false,
  },
  {
    number: 2,
    name: 'Pre-qualification',
    description: 'Lender collects minimal data (income, employment, housing) and may run soft pulls to show indicative offers.',
    borrowerPain: 'Repetitive data entry; uncertainty about next steps',
    lenderPain: 'Manual data capture; incomplete applications',
    salientValue: 'AI assistant guides borrowers through pre-qual questions conversationally, extracting clean structured data for the LOS',
    modules: ['CONVERSATION_AI'],
    isHandoff: false,
  },
  {
    number: 3,
    name: 'Full Application & Identity',
    description: 'Borrower completes full application with personal details, income sources, obligations, and consent. KYC/IDV runs in background.',
    borrowerPain: 'Long forms; confusing questions; don\'t know what\'s needed',
    lenderPain: 'Incomplete data; errors; drop-offs mid-application',
    salientValue: 'Conversational intake adapts to borrower responses, explains confusing fields, and writes clean data to LOS without re-keying',
    modules: ['CONVERSATION_AI'],
    isHandoff: false,
  },
  {
    number: 4,
    name: 'Stipulation & Document Collection',
    description: 'LOS generates list of conditions (income proof, ID, bank statements). Lender reaches out with requests.',
    borrowerPain: 'Generic emails don\'t explain what qualifies; confused about requirements',
    lenderPain: 'Ops teams chase documents; clarify requirements repeatedly',
    salientValue: 'Doc Orchestration generates contextual requests ("For your ACME Corp job, upload last two paystubs"), tracks status, answers questions',
    modules: ['DOC_ORCHESTRATION', 'CONVERSATION_AI'],
    isHandoff: false,
  },
  {
    number: 5,
    name: 'Document Review & Verification',
    description: 'Ops/underwriters confirm documents are complete, legible, consistent; extract key fields; reconcile with bureau data.',
    borrowerPain: 'Waiting; no visibility into progress; asked to re-upload',
    lenderPain: 'Manual classification, extraction, validation—slow and error-prone',
    salientValue: 'Doc Intelligence auto-classifies, extracts with confidence scores, validates consistency, and flags only exceptions for human review',
    modules: ['DOC_INTELLIGENCE'],
    isHandoff: false,
  },
  {
    number: 6,
    name: 'Underwriting Decision',
    description: 'Credit models and policy engines evaluate the file. Underwriters review edge cases, apply conditions, finalize decision.',
    borrowerPain: 'Black box; no updates; anxiety about outcome',
    lenderPain: 'Scattered policy info; inconsistent decisions; poor documentation',
    salientValue: 'Copilot summarizes file, highlights risk factors, suggests conditions within policy, drafts rationales—human makes final call',
    modules: ['COPILOT'],
    isHandoff: false,
  },
  {
    number: 7,
    name: 'Offer & Acceptance',
    description: 'Lender presents offer (amount, rate, term, conditions), handles questions or counter-requests, captures acceptance.',
    borrowerPain: 'Confusing terms; questions go unanswered; pressure to decide',
    lenderPain: 'Agent time on offer explanations; compliance risk in communications',
    salientValue: 'Conversation AI explains offer clearly, answers questions within policy, and QA monitors all communications for compliance',
    modules: ['CONVERSATION_AI', 'QA_ENGINE'],
    isHandoff: false,
  },
  {
    number: 8,
    name: 'Closing & Funding',
    description: 'Final disclosures delivered, agreements signed (often electronically), funds disbursed.',
    borrowerPain: 'Paperwork confusion; signing process friction',
    lenderPain: 'Disclosure delivery tracking; compliance documentation',
    salientValue: 'QA ensures required disclosures delivered; audit trail for all interactions',
    modules: ['QA_ENGINE'],
    isHandoff: false,
  },
  {
    number: 9,
    name: 'Onboarding & Servicing Handoff',
    description: 'Borrower receives welcome communications, sets up payments, moves into servicing.',
    borrowerPain: 'Repeat information to new team; feel forgotten',
    lenderPain: 'Context lost in handoff; servicing team starts cold',
    salientValue: 'Full interaction history flows to servicing—Salient already operates here, completing the lifecycle loop',
    modules: ['LIFECYCLE_DATA'],
    isHandoff: true,
  },
]

export const BorrowerJourney: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<number>(1)
  const step = JOURNEY_STEPS.find(s => s.number === selectedStep)!

  const salientSteps = JOURNEY_STEPS.filter(s => s.salientValue).length

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerLabel}>ORIGINATION PROCESS</span>
        <h1 style={styles.title}>BORROWER JOURNEY</h1>
        <p style={styles.subtitle}>9 steps from inquiry to funding—and where Salient adds value</p>
      </div>

      {/* Summary Stats */}
      <div style={styles.statsRow}>
        <StatCard label="JOURNEY STEPS" value="9" />
        <StatCard label="SALIENT TOUCHPOINTS" value={salientSteps.toString()} />
        <StatCard label="MODULES ENGAGED" value="5" />
      </div>

      {/* Journey Timeline */}
      <div style={styles.timeline}>
        {JOURNEY_STEPS.map((s, i) => (
          <button
            key={s.number}
            style={{
              ...styles.timelineStep,
              ...(selectedStep === s.number ? styles.timelineStepActive : {}),
              ...(s.salientValue ? styles.timelineStepWithSalient : {}),
              ...(s.isHandoff ? styles.timelineStepHandoff : {}),
            }}
            onClick={() => setSelectedStep(s.number)}
          >
            <span style={styles.stepNumber}>{s.number}</span>
            <span style={styles.stepName}>{s.name.split(' ')[0]}</span>
            {s.salientValue && <span style={styles.salientDot}>●</span>}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div style={styles.legend}>
        <span style={styles.legendItem}>
          <span style={{...styles.legendDot, backgroundColor: '#0F0F0F'}}></span>
          SALIENT TOUCHPOINT
        </span>
        <span style={styles.legendItem}>
          <span style={{...styles.legendDot, backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5'}}></span>
          STANDARD STEP
        </span>
      </div>

      {/* Step Detail */}
      <div style={styles.stepDetail}>
        <div style={styles.stepHeader}>
          <div style={styles.stepHeaderLeft}>
            <span style={styles.stepBadge}>STEP {step.number}</span>
            <h2 style={styles.stepTitle}>{step.name}</h2>
          </div>
          {step.salientValue && (
            <div style={styles.moduleBadges}>
              {step.modules.map((mod, i) => (
                <span key={i} style={styles.moduleBadge}>{mod}</span>
              ))}
            </div>
          )}
        </div>

        <p style={styles.stepDescription}>{step.description}</p>

        <div style={styles.painGrid}>
          <div style={styles.painCard}>
            <span style={styles.painLabel}>BORROWER PAIN</span>
            <p style={styles.painText}>{step.borrowerPain}</p>
          </div>
          <div style={styles.painCard}>
            <span style={styles.painLabel}>LENDER PAIN</span>
            <p style={styles.painText}>{step.lenderPain}</p>
          </div>
        </div>

        {step.salientValue && (
          <div style={styles.salientBox}>
            <span style={styles.salientLabel}>SALIENT VALUE</span>
            <p style={styles.salientText}>{step.salientValue}</p>
          </div>
        )}

        {!step.salientValue && (
          <div style={styles.noSalientBox}>
            <span style={styles.noSalientText}>Standard process step—Salient does not directly intervene here</span>
          </div>
        )}
      </div>

      {/* Module Coverage Summary */}
      <div style={styles.coverageSection}>
        <h3 style={styles.coverageTitle}>MODULE COVERAGE</h3>
        <div style={styles.coverageGrid}>
          {[
            { module: 'CONVERSATION_AI', steps: [1, 2, 3, 4, 7], description: 'Guides borrowers at inquiry, pre-qual, application, doc questions, and offer' },
            { module: 'DOC_ORCHESTRATION', steps: [4], description: 'Contextual document requests and status tracking' },
            { module: 'DOC_INTELLIGENCE', steps: [5], description: 'Auto-classification, extraction, and validation' },
            { module: 'COPILOT', steps: [6], description: 'Summarizes file and suggests conditions for underwriters' },
            { module: 'QA_ENGINE', steps: [7, 8], description: 'Monitors communications and ensures disclosure compliance' },
          ].map((coverage, i) => (
            <div key={i} style={styles.coverageCard}>
              <div style={styles.coverageHeader}>
                <span style={styles.coverageModule}>{coverage.module}</span>
                <span style={styles.coverageSteps}>Steps {coverage.steps.join(', ')}</span>
              </div>
              <p style={styles.coverageDesc}>{coverage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const StatCard: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={styles.statCard}>
    <span style={styles.statValue}>{value}</span>
    <span style={styles.statLabel}>{label}</span>
  </div>
)

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 900, width: '100%' },
  
  header: { textAlign: 'center', marginBottom: 48 },
  headerLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: '#525252',
    letterSpacing: '0.2em',
    marginBottom: 16,
    display: 'block',
  },
  title: { 
    margin: 0, 
    fontSize: 36, 
    fontWeight: 900, 
    color: '#0F0F0F',
    letterSpacing: '-0.02em',
  },
  subtitle: { 
    margin: '12px 0 0', 
    fontSize: 16, 
    color: '#525252',
    fontStyle: 'italic',
  },

  statsRow: { 
    display: 'flex', 
    gap: 16, 
    marginBottom: 48,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  statCard: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    padding: '20px 32px',
    border: '1px solid #E5E5E5',
    minWidth: 140,
  },
  statValue: { 
    fontSize: 32, 
    fontWeight: 900, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },
  statLabel: { 
    fontSize: 9, 
    color: '#525252', 
    letterSpacing: '0.1em', 
    fontWeight: 600,
    marginTop: 4,
  },

  timeline: {
    display: 'flex',
    justifyContent: 'center',
    gap: 4,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  timelineStep: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    padding: '12px 8px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E5E5E5',
    cursor: 'pointer',
    minWidth: 80,
    position: 'relative' as const,
  },
  timelineStepActive: {
    backgroundColor: '#0F0F0F',
    borderColor: '#0F0F0F',
    color: '#FFFFFF',
  },
  timelineStepWithSalient: {
    borderColor: '#0F0F0F',
  },
  timelineStepHandoff: {
    borderStyle: 'dashed',
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: 900,
    fontFamily: "'JetBrains Mono', monospace",
  },
  stepName: {
    fontSize: 8,
    fontWeight: 600,
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
  },
  salientDot: {
    position: 'absolute' as const,
    top: 4,
    right: 4,
    fontSize: 8,
    color: '#0F0F0F',
  },

  legend: {
    display: 'flex',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 48,
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 10,
    color: '#525252',
    fontWeight: 600,
    letterSpacing: '0.05em',
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
  },

  stepDetail: {
    border: '1px solid #0F0F0F',
    marginBottom: 48,
  },
  stepHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '24px 32px',
    backgroundColor: '#F5F5F5',
    borderBottom: '1px solid #E5E5E5',
    flexWrap: 'wrap',
    gap: 16,
  },
  stepHeaderLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  stepBadge: {
    padding: '6px 12px',
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.1em',
  },
  stepTitle: {
    margin: 0,
    fontSize: 20,
    fontWeight: 900,
    color: '#0F0F0F',
  },
  moduleBadges: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
  },
  moduleBadge: {
    padding: '4px 10px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #0F0F0F',
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: '0.1em',
    fontFamily: "'JetBrains Mono', monospace",
  },

  stepDescription: {
    margin: 0,
    padding: '24px 32px',
    fontSize: 15,
    color: '#525252',
    lineHeight: 1.7,
    borderBottom: '1px solid #E5E5E5',
  },

  painGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 0,
  },
  painCard: {
    padding: '24px 32px',
    borderBottom: '1px solid #E5E5E5',
    borderRight: '1px solid #E5E5E5',
  },
  painLabel: {
    display: 'block',
    fontSize: 10,
    fontWeight: 700,
    color: '#525252',
    letterSpacing: '0.1em',
    marginBottom: 12,
  },
  painText: {
    margin: 0,
    fontSize: 14,
    color: '#0F0F0F',
    lineHeight: 1.6,
  },

  salientBox: {
    padding: '24px 32px',
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
  },
  salientLabel: {
    display: 'block',
    fontSize: 10,
    fontWeight: 700,
    color: '#A3A3A3',
    letterSpacing: '0.1em',
    marginBottom: 12,
  },
  salientText: {
    margin: 0,
    fontSize: 15,
    color: '#FFFFFF',
    lineHeight: 1.7,
  },

  noSalientBox: {
    padding: '24px 32px',
    backgroundColor: '#F5F5F5',
    textAlign: 'center',
  },
  noSalientText: {
    margin: 0,
    fontSize: 13,
    color: '#525252',
    fontStyle: 'italic',
  },

  coverageSection: {
    marginBottom: 48,
  },
  coverageTitle: {
    margin: '0 0 24px',
    fontSize: 13,
    fontWeight: 700,
    color: '#0F0F0F',
    letterSpacing: '0.15em',
  },
  coverageGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: 16,
  },
  coverageCard: {
    padding: 20,
    border: '1px solid #E5E5E5',
  },
  coverageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  coverageModule: {
    fontSize: 10,
    fontWeight: 700,
    color: '#0F0F0F',
    letterSpacing: '0.1em',
    fontFamily: "'JetBrains Mono', monospace",
  },
  coverageSteps: {
    fontSize: 10,
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
  },
  coverageDesc: {
    margin: 0,
    fontSize: 13,
    color: '#525252',
    lineHeight: 1.5,
  },
}

export default BorrowerJourney

