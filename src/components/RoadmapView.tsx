/**
 * Visual Roadmap View - Monochrome Edition
 */

import React, { useState } from 'react'

type Phase = 'mvp' | 'six' | 'twelve'

const PHASES: Record<Phase, PhaseData> = {
  mvp: {
    title: '2-MONTH MVP',
    subtitle: 'Prove Value with One Design Partner',
    target: '1 design partner lender',
    scope: [
      { module: 'CONVERSATION_AI', items: ['Pre-qual + light intake via voice/chat', 'Entity extraction (income, employment)', 'Application stub creation in LOS', 'Agent-assist with live transcript'] },
      { module: 'DOC_OUTREACH', items: ['Read LOS stipulations', 'Generate friendly requests', 'Track status via SMS/email', 'Secure upload portal'] },
      { module: 'QA_V0', items: ['Monitor origination calls', 'Disclosure detection', 'Risk phrase flagging', 'Basic dashboard + exports'] },
    ],
    successCriteria: [
      { metric: 'App/doc completion', target: '+10-15%' },
      { metric: 'Agent handle time', target: '-20% or 30% deflection' },
      { metric: 'QA coverage', target: '≥80%' },
      { metric: 'Stakeholder feedback', target: 'Positive + must-fix list' },
    ],
    risks: [
      { risk: 'LOS integration delays', mitigation: 'Start read-heavy; stub writes if needed' },
      { risk: 'Assistant quality insufficient', mitigation: 'Narrow scope (pre-qual only); human escalation' },
      { risk: 'Compliance discomfort', mitigation: 'Co-design flows; explicit disclosure checkpoints' },
    ],
  },
  six: {
    title: '6-MONTH RELEASE',
    subtitle: 'Add Intelligence & Embed into Workflows',
    target: '2-3 lenders',
    scope: [
      { module: 'CONVERSATION_AI+', items: ['Flow builder (no-code config)', 'Multi-language support', 'KYC/bureau API hooks', 'Flow versioning + compliance approvals'] },
      { module: 'DOC_INTELLIGENCE_V1', items: ['Classify: ID, paystub, W-2, bank stmt', 'OCR + field extraction', 'Confidence scores', 'Correction workflow → retraining'] },
      { module: 'COPILOT_V1', items: ['Summarize file + timeline', 'Highlight anomalies/risk factors', 'Read-only panel in LOS sidebar', 'No suggestions yet'] },
    ],
    successCriteria: [
      { metric: 'Doc extraction accuracy', target: '>90% for core types' },
      { metric: 'Underwriter adoption', target: '50%+ using co-pilot' },
      { metric: 'Flow builder usage', target: '3+ flows configured by ops' },
    ],
    risks: [
      { risk: 'Underwriter distrust', mitigation: 'Read-only first; no suggestions until trust earned' },
      { risk: 'Doc AI struggles with long-tail', mitigation: 'Scope to top 4 types; human fallback' },
      { risk: 'Flow builder misconfigs', mitigation: 'Approval workflow; staging environment' },
    ],
  },
  twelve: {
    title: '12-MONTH PRODUCT',
    subtitle: 'Multi-Lender Platform with Full Suite',
    target: '5-10 lenders across 2+ LOS platforms',
    scope: [
      { module: 'CONVERSATION_AI++', items: ['Cross-channel continuity', 'Propensity models for routing', 'Feedback-tuned prompts', 'Full borrower journey coverage'] },
      { module: 'DOC_INTELLIGENCE_V2', items: ['Cross-doc consistency checks', 'Fraud heuristics (altered templates)', 'Income normalization', 'Risk-prioritized queues'] },
      { module: 'COPILOT_V2', items: ['Suggest decisions within policy', 'Draft rationales + adverse action', 'Integrated QA correlation view', 'Strong UX for underwriter authority'] },
    ],
    successCriteria: [
      { metric: '% interactions via Salient', target: '>20%' },
      { metric: 'Lenders live', target: '5-10' },
      { metric: 'LOS platforms', target: '≥2' },
      { metric: 'NPS from underwriters', target: '>40' },
    ],
    risks: [
      { risk: 'Multi-tenant complexity', mitigation: 'Shared infra with logical isolation' },
      { risk: 'Regulatory scrutiny on suggestions', mitigation: 'No pricing suggestions; human authority UX' },
    ],
  },
}

interface PhaseData {
  title: string
  subtitle: string
  target: string
  scope: { module: string; items: string[] }[]
  successCriteria: { metric: string; target: string }[]
  risks: { risk: string; mitigation: string }[]
}

export const RoadmapView: React.FC = () => {
  const [activePhase, setActivePhase] = useState<Phase>('mvp')
  const phase = PHASES[activePhase]

  return (
    <div style={styles.container}>
      {/* Timeline Header */}
      <div style={styles.header}>
        <span style={styles.headerLabel}>PRODUCT ROADMAP</span>
        <h1 style={styles.title}>PHASED DELIVERY</h1>
        <p style={styles.subtitle}>2 / 6 / 12 Month Milestones</p>
      </div>

      {/* Phase Selector */}
      <div style={styles.phaseSelector}>
        {(['mvp', 'six', 'twelve'] as Phase[]).map((p, index, arr) => (
          <button
            key={p}
            style={{
              ...styles.phaseButton,
              ...(activePhase === p ? styles.phaseButtonActive : {}),
              ...(index === arr.length - 1 ? { borderRight: 'none' } : {}),
            }}
            onClick={() => setActivePhase(p)}
          >
            {PHASES[p].title}
          </button>
        ))}
      </div>

      {/* Phase Content */}
      <div style={styles.phaseContent}>
        {/* Header */}
        <div style={styles.phaseHeader}>
          <div>
            <h2 style={styles.phaseTitle}>{phase.title}</h2>
            <p style={styles.phaseSubtitle}>{phase.subtitle}</p>
          </div>
          <div style={styles.targetBadge}>
            <span style={styles.targetLabel}>TARGET</span>
            <span style={styles.targetValue}>{phase.target}</span>
          </div>
        </div>

        {/* Scope */}
        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>SCOPE</h3>
          <div style={styles.scopeGrid}>
            {phase.scope.map((mod, i) => (
              <div key={i} style={styles.moduleCard}>
                <h4 style={styles.moduleName}>{mod.module}</h4>
                <ul style={styles.moduleItems}>
                  {mod.items.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Success Criteria */}
        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>SUCCESS CRITERIA</h3>
          <div style={styles.criteriaGrid}>
            {phase.successCriteria.map((c, i) => (
              <div key={i} style={styles.criteriaCard}>
                <span style={styles.criteriaMetric}>{c.metric}</span>
                <span style={styles.criteriaTarget}>{c.target}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Risks */}
        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>KEY RISKS & MITIGATIONS</h3>
          <div style={styles.riskList}>
            {phase.risks.map((r, i) => (
              <div key={i} style={styles.riskRow}>
                <div style={styles.riskLabel}>{r.risk}</div>
                <div style={styles.mitigationLabel}>{r.mitigation}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 900, width: '100%', display: 'flex', flexDirection: 'column', gap: 0 },
  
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
  },

  phaseSelector: { 
    display: 'flex', 
    justifyContent: 'center', 
    gap: 0, 
    marginBottom: 48,
    border: '1px solid #0F0F0F',
    alignSelf: 'center',
  },
  phaseButton: { 
    padding: '14px 32px', 
    backgroundColor: '#FFFFFF', 
    border: 'none',
    borderRight: '1px solid #0F0F0F',
    color: '#525252', 
    fontSize: 11, 
    fontWeight: 600, 
    cursor: 'pointer',
    letterSpacing: '0.1em',
  },
  phaseButtonActive: { 
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
  },

  phaseContent: { 
    border: '1px solid #0F0F0F',
  },
  phaseHeader: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    padding: '32px 40px',
    backgroundColor: '#F5F5F5',
    borderBottom: '1px solid #E5E5E5',
  },
  phaseTitle: { 
    margin: 0, 
    fontSize: 24, 
    fontWeight: 900, 
    color: '#0F0F0F',
    letterSpacing: '-0.01em',
  },
  phaseSubtitle: { 
    margin: '8px 0 0', 
    fontSize: 14, 
    color: '#525252',
  },
  targetBadge: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'flex-end',
  },
  targetLabel: { 
    fontSize: 10, 
    color: '#525252', 
    letterSpacing: '0.15em', 
    fontWeight: 600,
  },
  targetValue: { 
    fontSize: 14, 
    fontWeight: 700, 
    color: '#0F0F0F',
    marginTop: 4,
  },

  section: { 
    padding: '32px 40px', 
    borderBottom: '1px solid #E5E5E5',
  },
  sectionTitle: { 
    margin: '0 0 24px', 
    fontSize: 11, 
    fontWeight: 700, 
    color: '#525252',
    letterSpacing: '0.15em',
  },

  scopeGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
    gap: 24,
  },
  moduleCard: { 
    padding: 24, 
    border: '1px solid #E5E5E5',
  },
  moduleName: { 
    margin: '0 0 16px', 
    fontSize: 11, 
    fontWeight: 700,
    color: '#0F0F0F',
    letterSpacing: '0.1em',
    fontFamily: "'JetBrains Mono', monospace",
  },
  moduleItems: { 
    margin: 0, 
    paddingLeft: 18, 
    fontSize: 13, 
    color: '#525252', 
    lineHeight: 1.7,
  },

  criteriaGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
    gap: 16,
  },
  criteriaCard: { 
    display: 'flex', 
    flexDirection: 'column', 
    padding: 20,
    border: '1px solid #E5E5E5',
  },
  criteriaMetric: { 
    fontSize: 12, 
    color: '#525252', 
    marginBottom: 8,
  },
  criteriaTarget: { 
    fontSize: 20, 
    fontWeight: 900,
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },

  riskList: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: 0,
  },
  riskRow: { 
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 24,
    padding: '16px 0',
    borderBottom: '1px solid #E5E5E5',
  },
  riskLabel: { 
    fontSize: 14, 
    fontWeight: 600, 
    color: '#0F0F0F',
  },
  mitigationLabel: { 
    fontSize: 14, 
    color: '#525252',
    lineHeight: 1.5,
  },
}

export default RoadmapView
