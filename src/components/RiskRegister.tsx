/**
 * Risk Register View - Monochrome Edition
 */

import React, { useState } from 'react'

interface Risk {
  id: string
  category: 'technical' | 'market' | 'regulatory' | 'operational'
  title: string
  description: string
  likelihood: 1 | 2 | 3 | 4 | 5
  impact: 1 | 2 | 3 | 4 | 5
  mitigations: string[]
  owner: string
  status: 'monitoring' | 'mitigating' | 'accepted'
}

const RISKS: Risk[] = [
  {
    id: 'R1',
    category: 'regulatory',
    title: 'Compliance Review Delays',
    description: 'Fair lending, UDAP, or disclosure requirements may need extensive review cycles before AI-driven conversations go live.',
    likelihood: 4,
    impact: 4,
    mitigations: [
      'Engage compliance early in design phase',
      'Build explainability and audit trails from day one',
      'Start with "assist" mode, not fully autonomous',
      'Document all decision points and human checkpoints',
    ],
    owner: 'Compliance Lead',
    status: 'mitigating',
  },
  {
    id: 'R2',
    category: 'technical',
    title: 'LOS Integration Complexity',
    description: 'Each LOS (Blend, Encompass, nCino) has different APIs, data models, and integration patterns. May take longer than expected.',
    likelihood: 3,
    impact: 3,
    mitigations: [
      'Start with read-heavy integrations (lower risk)',
      'Build abstraction layer for multi-LOS support',
      'Partner with LOS vendors for early access',
      'Design for graceful degradation if writes fail',
    ],
    owner: 'Engineering Lead',
    status: 'mitigating',
  },
  {
    id: 'R3',
    category: 'market',
    title: 'Lender Adoption Hesitation',
    description: 'Lenders may be slow to adopt AI for origination due to regulatory uncertainty or change management fatigue.',
    likelihood: 3,
    impact: 4,
    mitigations: [
      'Lead with existing customer relationships',
      'Offer pilot programs with limited scope',
      'Quantify ROI clearly (time savings, completion rates)',
      'Build case studies with early adopters',
    ],
    owner: 'Product Lead',
    status: 'monitoring',
  },
  {
    id: 'R4',
    category: 'technical',
    title: 'AI Quality in Edge Cases',
    description: 'Conversation AI or doc extraction may fail on edge cases (accents, unusual documents, complex income).',
    likelihood: 4,
    impact: 2,
    mitigations: [
      'Always have human escalation paths',
      'Confidence scoring with auto-escalation thresholds',
      'Continuous monitoring and retraining pipeline',
      'Scope initial launch to common cases only',
    ],
    owner: 'ML Lead',
    status: 'mitigating',
  },
  {
    id: 'R5',
    category: 'operational',
    title: 'Design Partner Churn',
    description: 'Design partner may deprioritize or exit pilot due to internal changes, leaving us without validation.',
    likelihood: 2,
    impact: 4,
    mitigations: [
      'Multi-thread relationships (exec + ops)',
      'Document commitments formally',
      'Have backup candidates identified',
      'Show value quickly to create switching cost',
    ],
    owner: 'Account Lead',
    status: 'monitoring',
  },
  {
    id: 'R6',
    category: 'regulatory',
    title: 'Underwriter Copilot Liability',
    description: 'If copilot suggestions are perceived as automated decisions, may trigger regulatory scrutiny on fair lending.',
    likelihood: 2,
    impact: 5,
    mitigations: [
      'UX clearly positions underwriter as decision-maker',
      'No pricing or rate suggestions',
      'Suggestions as "information" not "recommendations"',
      'Legal review of all copilot features',
    ],
    owner: 'Legal/Compliance',
    status: 'mitigating',
  },
]

type Category = 'all' | 'technical' | 'market' | 'regulatory' | 'operational'

export const RiskRegister: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all')
  
  const filteredRisks = selectedCategory === 'all' 
    ? RISKS 
    : RISKS.filter(r => r.category === selectedCategory)

  const riskScore = (r: Risk) => r.likelihood * r.impact

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerLabel}>RISK MANAGEMENT</span>
        <h1 style={styles.title}>RISK REGISTER</h1>
        <p style={styles.subtitle}>Key risks, likelihood, impact, and mitigations</p>
      </div>

      {/* Summary Stats */}
      <div style={styles.statsRow}>
        <StatCard label="TOTAL RISKS" value={RISKS.length.toString()} />
        <StatCard label="HIGH SCORE (≥12)" value={RISKS.filter(r => riskScore(r) >= 12).length.toString()} />
        <StatCard label="MITIGATING" value={RISKS.filter(r => r.status === 'mitigating').length.toString()} />
        <StatCard label="MONITORING" value={RISKS.filter(r => r.status === 'monitoring').length.toString()} />
      </div>

      {/* Filter */}
      <div style={styles.filterRow}>
        <span style={styles.filterLabel}>FILTER:</span>
        {(['all', 'technical', 'market', 'regulatory', 'operational'] as Category[]).map(cat => (
          <button
            key={cat}
            style={{
              ...styles.filterButton,
              ...(selectedCategory === cat ? styles.filterButtonActive : {}),
            }}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Risk Matrix Visual */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>RISK MATRIX</h2>
        <div style={styles.matrixWrapper}>
          <div style={styles.matrixYLabel}>IMPACT</div>
          <div style={styles.matrix}>
            {[5, 4, 3, 2, 1].map(impact => (
              <div key={impact} style={styles.matrixRow}>
                <span style={styles.matrixYAxisLabel}>{impact}</span>
                {[1, 2, 3, 4, 5].map(likelihood => {
                  const risksInCell = RISKS.filter(r => r.likelihood === likelihood && r.impact === impact)
                  const score = likelihood * impact
                  return (
                    <div 
                      key={likelihood} 
                      style={{
                        ...styles.matrixCell,
                        ...(score >= 15 ? styles.cellCritical : score >= 10 ? styles.cellHigh : score >= 5 ? styles.cellMedium : styles.cellLow),
                      }}
                    >
                      {risksInCell.map(r => (
                        <span key={r.id} style={{
                          ...styles.riskDot,
                          ...(score >= 15 ? { color: '#FFFFFF' } : {}),
                        }}>{r.id}</span>
                      ))}
                    </div>
                  )
                })}
              </div>
            ))}
            <div style={styles.matrixXLabels}>
              <span style={styles.matrixYAxisLabel}></span>
              {[1, 2, 3, 4, 5].map(l => <span key={l} style={styles.matrixXAxisLabel}>{l}</span>)}
            </div>
          </div>
          <div style={styles.matrixXLabel}>LIKELIHOOD</div>
        </div>
        <div style={styles.matrixLegend}>
          <span style={styles.legendItem}><span style={{...styles.legendDot, backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5'}}></span>LOW (1-4)</span>
          <span style={styles.legendItem}><span style={{...styles.legendDot, backgroundColor: '#E5E5E5'}}></span>MEDIUM (5-9)</span>
          <span style={styles.legendItem}><span style={{...styles.legendDot, backgroundColor: '#525252'}}></span>HIGH (10-14)</span>
          <span style={styles.legendItem}><span style={{...styles.legendDot, backgroundColor: '#0F0F0F'}}></span>CRITICAL (15+)</span>
        </div>
      </section>

      {/* Risk Cards */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>RISK DETAILS ({filteredRisks.length})</h2>
        <div style={styles.riskList}>
          {filteredRisks.sort((a, b) => riskScore(b) - riskScore(a)).map(risk => (
            <RiskCard key={risk.id} risk={risk} />
          ))}
        </div>
      </section>
    </div>
  )
}

const StatCard: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={styles.statCard}>
    <span style={styles.statValue}>{value}</span>
    <span style={styles.statLabel}>{label}</span>
  </div>
)

const RiskCard: React.FC<{ risk: Risk }> = ({ risk }) => {
  const [expanded, setExpanded] = useState(false)
  const score = risk.likelihood * risk.impact
  
  return (
    <div style={styles.riskCard} onClick={() => setExpanded(!expanded)}>
      <div style={styles.riskHeader}>
        <div style={styles.riskMeta}>
          <span style={styles.riskId}>{risk.id}</span>
          <span style={styles.riskCategory}>{risk.category.toUpperCase()}</span>
          <span style={{
            ...styles.riskStatus,
            ...(risk.status === 'mitigating' ? styles.statusMitigating : {}),
          }}>
            {risk.status.toUpperCase()}
          </span>
        </div>
        <div style={styles.scoreBox}>
          <span style={styles.scoreValue}>{score}</span>
          <span style={styles.scoreBreakdown}>{risk.likelihood}×{risk.impact}</span>
        </div>
      </div>
      
      <h3 style={styles.riskTitle}>{risk.title}</h3>
      <p style={styles.riskDescription}>{risk.description}</p>
      
      {expanded && (
        <div style={styles.riskExpanded}>
          <div style={styles.mitigationsBox}>
            <span style={styles.mitigationsLabel}>MITIGATIONS</span>
            <ul style={styles.mitigationsList}>
              {risk.mitigations.map((m, i) => <li key={i}>{m}</li>)}
            </ul>
          </div>
          <div style={styles.ownerBox}>
            <span style={styles.ownerLabel}>OWNER</span>
            <span style={styles.ownerValue}>{risk.owner}</span>
          </div>
        </div>
      )}
      
      <span style={styles.expandHint}>{expanded ? '− COLLAPSE' : '+ EXPAND'}</span>
    </div>
  )
}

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
    marginBottom: 32,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  statCard: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    padding: '20px 32px',
    border: '1px solid #E5E5E5',
    minWidth: 120,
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

  filterRow: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: 8, 
    marginBottom: 48,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  filterLabel: { 
    fontSize: 10, 
    color: '#525252', 
    fontWeight: 600,
    letterSpacing: '0.1em',
    marginRight: 8,
  },
  filterButton: { 
    padding: '8px 16px', 
    backgroundColor: '#FFFFFF', 
    border: '1px solid #E5E5E5', 
    fontSize: 10, 
    fontWeight: 600, 
    color: '#525252', 
    cursor: 'pointer',
    letterSpacing: '0.1em',
  },
  filterButtonActive: { 
    backgroundColor: '#0F0F0F', 
    color: '#FFFFFF',
    borderColor: '#0F0F0F',
  },

  section: { marginBottom: 48 },
  sectionTitle: { 
    margin: '0 0 24px', 
    fontSize: 13, 
    fontWeight: 700, 
    color: '#0F0F0F',
    letterSpacing: '0.15em',
  },

  matrixWrapper: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center',
    padding: 24,
    border: '1px solid #E5E5E5',
    marginBottom: 16,
  },
  matrixYLabel: { 
    fontSize: 10, 
    color: '#525252', 
    fontWeight: 600, 
    letterSpacing: '0.1em',
    marginBottom: 8,
  },
  matrix: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: 2,
  },
  matrixRow: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: 2,
  },
  matrixYAxisLabel: { 
    width: 24, 
    textAlign: 'center', 
    fontSize: 10, 
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
  },
  matrixXAxisLabel: { 
    width: 64, 
    textAlign: 'center', 
    fontSize: 10, 
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
  },
  matrixCell: { 
    width: 64, 
    height: 40, 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 4,
    border: '1px solid #E5E5E5',
  },
  cellLow: { backgroundColor: '#FFFFFF' },
  cellMedium: { backgroundColor: '#F5F5F5' },
  cellHigh: { backgroundColor: '#E5E5E5' },
  cellCritical: { backgroundColor: '#525252' },
  riskDot: { 
    fontSize: 9, 
    fontWeight: 700, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },
  matrixXLabels: { 
    display: 'flex', 
    gap: 2,
    marginTop: 2,
  },
  matrixXLabel: { 
    fontSize: 10, 
    color: '#525252', 
    fontWeight: 600, 
    letterSpacing: '0.1em',
    marginTop: 8,
  },
  matrixLegend: { 
    display: 'flex', 
    justifyContent: 'center', 
    gap: 24, 
    flexWrap: 'wrap',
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
    width: 12, 
    height: 12,
  },

  riskList: { display: 'flex', flexDirection: 'column', gap: 16 },
  riskCard: { 
    padding: 24, 
    border: '1px solid #E5E5E5',
    cursor: 'pointer',
  },
  riskHeader: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    marginBottom: 12,
  },
  riskMeta: { display: 'flex', alignItems: 'center', gap: 8 },
  riskId: { 
    fontSize: 11, 
    fontWeight: 700, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },
  riskCategory: { 
    fontSize: 9, 
    color: '#525252', 
    padding: '3px 8px',
    backgroundColor: '#F5F5F5',
    letterSpacing: '0.1em',
    fontWeight: 600,
  },
  riskStatus: { 
    fontSize: 9, 
    color: '#525252',
    padding: '3px 8px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E5E5E5',
    letterSpacing: '0.1em',
    fontWeight: 600,
  },
  statusMitigating: { 
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    borderColor: '#0F0F0F',
  },
  scoreBox: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center',
    padding: '8px 16px',
    backgroundColor: '#F5F5F5',
    border: '1px solid #E5E5E5',
  },
  scoreValue: { 
    fontSize: 20, 
    fontWeight: 900, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },
  scoreBreakdown: { 
    fontSize: 9, 
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
  },
  riskTitle: { 
    margin: '0 0 8px', 
    fontSize: 16, 
    fontWeight: 700, 
    color: '#0F0F0F',
  },
  riskDescription: { 
    margin: 0, 
    fontSize: 14, 
    color: '#525252', 
    lineHeight: 1.6,
  },
  riskExpanded: { 
    marginTop: 20, 
    paddingTop: 20, 
    borderTop: '1px solid #E5E5E5',
  },
  mitigationsBox: { marginBottom: 16 },
  mitigationsLabel: { 
    display: 'block', 
    fontSize: 10, 
    fontWeight: 700, 
    color: '#525252', 
    marginBottom: 12,
    letterSpacing: '0.1em',
  },
  mitigationsList: { 
    margin: 0, 
    paddingLeft: 18, 
    fontSize: 13, 
    color: '#0F0F0F', 
    lineHeight: 1.7,
  },
  ownerBox: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: 12,
  },
  ownerLabel: { 
    fontSize: 10, 
    color: '#525252', 
    fontWeight: 600,
    letterSpacing: '0.1em',
  },
  ownerValue: { 
    fontSize: 13, 
    fontWeight: 600, 
    color: '#0F0F0F',
  },
  expandHint: { 
    display: 'block', 
    marginTop: 16, 
    fontSize: 10, 
    color: '#525252',
    letterSpacing: '0.1em',
    fontWeight: 600,
  },
}

export default RiskRegister
