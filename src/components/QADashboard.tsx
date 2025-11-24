/**
 * QA Dashboard Prototype - Monochrome Edition
 * Shows 100% coverage monitoring with flagged interactions
 */

import React, { useState } from 'react'

interface Interaction {
  id: string
  type: 'voice' | 'chat' | 'email'
  agent: string
  timestamp: string
  duration: string
  applicationId: string
  riskScore: number
  flags: Flag[]
  disclosuresDelivered: string[]
  disclosuresMissing: string[]
  summary: string
}

interface Flag {
  type: 'disclosure' | 'steering' | 'policy' | 'tone'
  severity: 'high' | 'medium' | 'low'
  description: string
  timestamp: string
  excerpt: string
}

const SAMPLE_INTERACTIONS: Interaction[] = [
  {
    id: 'INT-2025-8847',
    type: 'voice',
    agent: 'Agent 1247',
    timestamp: '2025-03-11 2:47 PM',
    duration: '8:23',
    applicationId: 'APP-2025-03922',
    riskScore: 78,
    flags: [
      { type: 'disclosure', severity: 'high', description: 'APR disclosure not delivered', timestamp: '2:52 PM', excerpt: '"The rate would be around... well, it depends on your credit."' },
      { type: 'steering', severity: 'medium', description: 'Potential product steering detected', timestamp: '3:01 PM', excerpt: '"You probably don\'t want the secured loan, most people go with personal."' },
    ],
    disclosuresDelivered: ['Equal Credit Opportunity', 'Privacy Notice'],
    disclosuresMissing: ['APR Range Disclosure', 'Fee Schedule'],
    summary: 'Agent discussed loan options but failed to provide required APR disclosure. Potential steering language detected when discussing product options.',
  },
  {
    id: 'INT-2025-8846',
    type: 'chat',
    agent: 'Agent 1189',
    timestamp: '2025-03-11 2:15 PM',
    duration: '12:07',
    applicationId: 'APP-2025-03918',
    riskScore: 23,
    flags: [],
    disclosuresDelivered: ['Equal Credit Opportunity', 'Privacy Notice', 'APR Range Disclosure', 'Fee Schedule'],
    disclosuresMissing: [],
    summary: 'Clean interaction. All required disclosures delivered. Borrower questions handled appropriately.',
  },
  {
    id: 'INT-2025-8845',
    type: 'voice',
    agent: 'Agent 1302',
    timestamp: '2025-03-11 1:33 PM',
    duration: '15:42',
    applicationId: 'APP-2025-03915',
    riskScore: 45,
    flags: [
      { type: 'tone', severity: 'low', description: 'Rushed explanation of terms', timestamp: '1:41 PM', excerpt: 'Agent spoke at elevated pace during fee explanation section.' },
    ],
    disclosuresDelivered: ['Equal Credit Opportunity', 'Privacy Notice', 'APR Range Disclosure', 'Fee Schedule'],
    disclosuresMissing: [],
    summary: 'All disclosures delivered but agent appeared rushed during fee explanation. Recommend coaching on pacing.',
  },
  {
    id: 'INT-2025-8844',
    type: 'voice',
    agent: 'Agent 1247',
    timestamp: '2025-03-11 11:22 AM',
    duration: '6:15',
    applicationId: 'APP-2025-03910',
    riskScore: 62,
    flags: [
      { type: 'policy', severity: 'medium', description: 'Quoted rate outside policy bounds', timestamp: '11:26 AM', excerpt: '"I can probably get you around 8.5% if your credit is good."' },
    ],
    disclosuresDelivered: ['Equal Credit Opportunity', 'Privacy Notice', 'APR Range Disclosure'],
    disclosuresMissing: ['Fee Schedule'],
    summary: 'Agent quoted specific rate before credit pull, potentially setting incorrect expectations. Fee schedule disclosure missing.',
  },
]

type FilterType = 'all' | 'flagged' | 'clean'
type SortType = 'risk' | 'time'

export const QADashboard: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all')
  const [sort, setSort] = useState<SortType>('risk')
  const [selectedInteraction, setSelectedInteraction] = useState<string | null>(null)

  const filteredInteractions = SAMPLE_INTERACTIONS
    .filter(i => {
      if (filter === 'flagged') return i.flags.length > 0
      if (filter === 'clean') return i.flags.length === 0
      return true
    })
    .sort((a, b) => {
      if (sort === 'risk') return b.riskScore - a.riskScore
      return 0 // time sort would be by timestamp
    })

  const totalInteractions = SAMPLE_INTERACTIONS.length
  const flaggedCount = SAMPLE_INTERACTIONS.filter(i => i.flags.length > 0).length
  const highRiskCount = SAMPLE_INTERACTIONS.filter(i => i.riskScore >= 60).length
  const avgRiskScore = Math.round(SAMPLE_INTERACTIONS.reduce((sum, i) => sum + i.riskScore, 0) / totalInteractions)

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerLabel}>COMPLIANCE MONITORING</span>
        <h1 style={styles.title}>QA DASHBOARD</h1>
        <p style={styles.subtitle}>100% interaction coverage • Real-time risk scoring</p>
      </div>

      {/* Coverage Banner */}
      <div style={styles.coverageBanner}>
        <div style={styles.coverageLeft}>
          <span style={styles.coverageValue}>100%</span>
          <span style={styles.coverageLabel}>COVERAGE</span>
        </div>
        <div style={styles.coverageRight}>
          <span style={styles.coverageCompare}>vs. 5-10% with manual sampling</span>
        </div>
      </div>

      {/* Stats Row */}
      <div style={styles.statsRow}>
        <StatCard label="TODAY'S INTERACTIONS" value={totalInteractions.toString()} />
        <StatCard label="FLAGGED" value={flaggedCount.toString()} highlight={flaggedCount > 0} />
        <StatCard label="HIGH RISK (≥60)" value={highRiskCount.toString()} highlight={highRiskCount > 0} />
        <StatCard label="AVG RISK SCORE" value={avgRiskScore.toString()} />
      </div>

      {/* Filters */}
      <div style={styles.filterRow}>
        <div style={styles.filterGroup}>
          <span style={styles.filterLabel}>FILTER:</span>
          {(['all', 'flagged', 'clean'] as FilterType[]).map(f => (
            <button
              key={f}
              style={{ ...styles.filterButton, ...(filter === f ? styles.filterButtonActive : {}) }}
              onClick={() => setFilter(f)}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
        <div style={styles.filterGroup}>
          <span style={styles.filterLabel}>SORT:</span>
          {(['risk', 'time'] as SortType[]).map(s => (
            <button
              key={s}
              style={{ ...styles.filterButton, ...(sort === s ? styles.filterButtonActive : {}) }}
              onClick={() => setSort(s)}
            >
              {s.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Interactions List */}
      <div style={styles.interactionsList}>
        {filteredInteractions.map(interaction => (
          <InteractionCard
            key={interaction.id}
            interaction={interaction}
            isExpanded={selectedInteraction === interaction.id}
            onToggle={() => setSelectedInteraction(selectedInteraction === interaction.id ? null : interaction.id)}
          />
        ))}
      </div>

      {/* Flag Types Legend */}
      <div style={styles.legendSection}>
        <h3 style={styles.legendTitle}>FLAG TYPES</h3>
        <div style={styles.legendGrid}>
          <LegendItem type="DISCLOSURE" description="Required disclosure missing or incomplete" />
          <LegendItem type="STEERING" description="Language that may influence product choice inappropriately" />
          <LegendItem type="POLICY" description="Statements outside approved policy or rate bounds" />
          <LegendItem type="TONE" description="Communication style concerns (pace, clarity, pressure)" />
        </div>
      </div>
    </div>
  )
}

const StatCard: React.FC<{ label: string; value: string; highlight?: boolean }> = ({ label, value, highlight }) => (
  <div style={{ ...styles.statCard, ...(highlight ? styles.statCardHighlight : {}) }}>
    <span style={{ ...styles.statValue, ...(highlight ? styles.statValueHighlight : {}) }}>{value}</span>
    <span style={styles.statLabel}>{label}</span>
  </div>
)

const InteractionCard: React.FC<{ interaction: Interaction; isExpanded: boolean; onToggle: () => void }> = ({ interaction, isExpanded, onToggle }) => {
  const hasFlags = interaction.flags.length > 0
  const isHighRisk = interaction.riskScore >= 60

  return (
    <div style={{ ...styles.interactionCard, ...(isHighRisk ? styles.interactionCardHighRisk : {}) }} onClick={onToggle}>
      <div style={styles.interactionHeader}>
        <div style={styles.interactionMeta}>
          <span style={styles.interactionId}>{interaction.id}</span>
          <span style={styles.channelBadge}>{interaction.type.toUpperCase()}</span>
          <span style={styles.agentName}>{interaction.agent}</span>
          <span style={styles.interactionTime}>{interaction.timestamp}</span>
          <span style={styles.duration}>{interaction.duration}</span>
        </div>
        <div style={styles.riskBadge}>
          <span style={{ ...styles.riskValue, ...(isHighRisk ? styles.riskValueHigh : {}) }}>{interaction.riskScore}</span>
          <span style={styles.riskLabel}>RISK</span>
        </div>
      </div>

      {hasFlags && (
        <div style={styles.flagsSummary}>
          {interaction.flags.map((flag, i) => (
            <span key={i} style={{ ...styles.flagBadge, ...(flag.severity === 'high' ? styles.flagBadgeHigh : flag.severity === 'medium' ? styles.flagBadgeMedium : {}) }}>
              {flag.type.toUpperCase()}
            </span>
          ))}
        </div>
      )}

      <p style={styles.interactionSummary}>{interaction.summary}</p>

      {isExpanded && (
        <div style={styles.expandedContent}>
          {/* Disclosures */}
          <div style={styles.disclosuresSection}>
            <div style={styles.disclosuresCol}>
              <span style={styles.disclosuresLabel}>✓ DELIVERED</span>
              {interaction.disclosuresDelivered.map((d, i) => (
                <span key={i} style={styles.disclosureItem}>{d}</span>
              ))}
            </div>
            {interaction.disclosuresMissing.length > 0 && (
              <div style={styles.disclosuresCol}>
                <span style={styles.disclosuresMissingLabel}>✗ MISSING</span>
                {interaction.disclosuresMissing.map((d, i) => (
                  <span key={i} style={styles.disclosureMissingItem}>{d}</span>
                ))}
              </div>
            )}
          </div>

          {/* Flag Details */}
          {hasFlags && (
            <div style={styles.flagDetails}>
              <span style={styles.flagDetailsLabel}>FLAG DETAILS</span>
              {interaction.flags.map((flag, i) => (
                <div key={i} style={styles.flagDetail}>
                  <div style={styles.flagDetailHeader}>
                    <span style={{ ...styles.flagDetailType, ...(flag.severity === 'high' ? styles.flagDetailTypeHigh : {}) }}>
                      {flag.type.toUpperCase()} • {flag.severity.toUpperCase()}
                    </span>
                    <span style={styles.flagDetailTime}>{flag.timestamp}</span>
                  </div>
                  <p style={styles.flagDetailDesc}>{flag.description}</p>
                  <div style={styles.excerptBox}>
                    <span style={styles.excerptLabel}>EXCERPT</span>
                    <p style={styles.excerptText}>{flag.excerpt}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div style={styles.actionsRow}>
            <button style={styles.actionButton}>REVIEW FULL TRANSCRIPT</button>
            <button style={styles.actionButton}>ASSIGN FOR COACHING</button>
            <button style={styles.actionButtonSecondary}>EXPORT</button>
          </div>
        </div>
      )}

      <span style={styles.expandHint}>{isExpanded ? '− COLLAPSE' : '+ EXPAND DETAILS'}</span>
    </div>
  )
}

const LegendItem: React.FC<{ type: string; description: string }> = ({ type, description }) => (
  <div style={styles.legendItem}>
    <span style={styles.legendType}>{type}</span>
    <span style={styles.legendDesc}>{description}</span>
  </div>
)

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 900, width: '100%' },
  
  header: { textAlign: 'center', marginBottom: 32 },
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

  coverageBanner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 32px',
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    marginBottom: 32,
  },
  coverageLeft: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 12,
  },
  coverageValue: {
    fontSize: 48,
    fontWeight: 900,
    fontFamily: "'JetBrains Mono', monospace",
  },
  coverageLabel: {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#A3A3A3',
  },
  coverageRight: {},
  coverageCompare: {
    fontSize: 13,
    color: '#A3A3A3',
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
    padding: '16px 24px',
    border: '1px solid #E5E5E5',
    minWidth: 120,
  },
  statCardHighlight: {
    borderColor: '#0F0F0F',
    backgroundColor: '#F5F5F5',
  },
  statValue: { 
    fontSize: 28, 
    fontWeight: 900, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },
  statValueHighlight: {
    color: '#0F0F0F',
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    flexWrap: 'wrap',
    gap: 16,
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  filterLabel: {
    fontSize: 10,
    color: '#525252',
    fontWeight: 600,
    letterSpacing: '0.1em',
    marginRight: 8,
  },
  filterButton: {
    padding: '8px 14px',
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

  interactionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    marginBottom: 48,
  },
  interactionCard: {
    padding: 24,
    border: '1px solid #E5E5E5',
    cursor: 'pointer',
  },
  interactionCardHighRisk: {
    borderColor: '#0F0F0F',
    borderWidth: 2,
  },
  interactionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    flexWrap: 'wrap',
    gap: 12,
  },
  interactionMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  interactionId: {
    fontSize: 12,
    fontWeight: 700,
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },
  channelBadge: {
    padding: '3px 8px',
    backgroundColor: '#F5F5F5',
    fontSize: 9,
    fontWeight: 700,
    color: '#525252',
    letterSpacing: '0.1em',
  },
  agentName: {
    fontSize: 12,
    color: '#525252',
  },
  interactionTime: {
    fontSize: 11,
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
  },
  duration: {
    fontSize: 11,
    color: '#A3A3A3',
    fontFamily: "'JetBrains Mono', monospace",
  },
  riskBadge: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '8px 16px',
    backgroundColor: '#F5F5F5',
    minWidth: 60,
  },
  riskValue: {
    fontSize: 20,
    fontWeight: 900,
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
  },
  riskValueHigh: {
    color: '#0F0F0F',
  },
  riskLabel: {
    fontSize: 8,
    fontWeight: 700,
    color: '#A3A3A3',
    letterSpacing: '0.1em',
  },

  flagsSummary: {
    display: 'flex',
    gap: 8,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  flagBadge: {
    padding: '4px 10px',
    backgroundColor: '#F5F5F5',
    fontSize: 9,
    fontWeight: 700,
    color: '#525252',
    letterSpacing: '0.1em',
    border: '1px solid #E5E5E5',
  },
  flagBadgeHigh: {
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    borderColor: '#0F0F0F',
  },
  flagBadgeMedium: {
    backgroundColor: '#525252',
    color: '#FFFFFF',
    borderColor: '#525252',
  },

  interactionSummary: {
    margin: 0,
    fontSize: 14,
    color: '#525252',
    lineHeight: 1.6,
  },

  expandedContent: {
    marginTop: 20,
    paddingTop: 20,
    borderTop: '1px solid #E5E5E5',
  },

  disclosuresSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 24,
    marginBottom: 24,
  },
  disclosuresCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  disclosuresLabel: {
    fontSize: 10,
    fontWeight: 700,
    color: '#0F0F0F',
    letterSpacing: '0.1em',
    marginBottom: 8,
  },
  disclosuresMissingLabel: {
    fontSize: 10,
    fontWeight: 700,
    color: '#525252',
    letterSpacing: '0.1em',
    marginBottom: 8,
  },
  disclosureItem: {
    fontSize: 12,
    color: '#525252',
  },
  disclosureMissingItem: {
    fontSize: 12,
    color: '#0F0F0F',
    fontWeight: 600,
  },

  flagDetails: {
    marginBottom: 24,
  },
  flagDetailsLabel: {
    display: 'block',
    fontSize: 10,
    fontWeight: 700,
    color: '#525252',
    letterSpacing: '0.1em',
    marginBottom: 16,
  },
  flagDetail: {
    padding: 16,
    backgroundColor: '#F5F5F5',
    marginBottom: 12,
  },
  flagDetailHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  flagDetailType: {
    fontSize: 10,
    fontWeight: 700,
    color: '#525252',
    letterSpacing: '0.1em',
  },
  flagDetailTypeHigh: {
    color: '#0F0F0F',
  },
  flagDetailTime: {
    fontSize: 10,
    color: '#A3A3A3',
    fontFamily: "'JetBrains Mono', monospace",
  },
  flagDetailDesc: {
    margin: '0 0 12px',
    fontSize: 13,
    color: '#0F0F0F',
    lineHeight: 1.5,
  },
  excerptBox: {
    padding: 12,
    backgroundColor: '#FFFFFF',
    border: '1px solid #E5E5E5',
  },
  excerptLabel: {
    display: 'block',
    fontSize: 9,
    fontWeight: 700,
    color: '#A3A3A3',
    letterSpacing: '0.1em',
    marginBottom: 8,
  },
  excerptText: {
    margin: 0,
    fontSize: 13,
    color: '#0F0F0F',
    fontStyle: 'italic',
    lineHeight: 1.5,
  },

  actionsRow: {
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
  },
  actionButton: {
    padding: '10px 16px',
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    border: 'none',
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.1em',
    cursor: 'pointer',
  },
  actionButtonSecondary: {
    padding: '10px 16px',
    backgroundColor: '#FFFFFF',
    color: '#0F0F0F',
    border: '1px solid #0F0F0F',
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.1em',
    cursor: 'pointer',
  },

  expandHint: {
    display: 'block',
    marginTop: 16,
    fontSize: 10,
    color: '#525252',
    letterSpacing: '0.1em',
    fontWeight: 600,
  },

  legendSection: {
    padding: 32,
    backgroundColor: '#F5F5F5',
  },
  legendTitle: {
    margin: '0 0 20px',
    fontSize: 11,
    fontWeight: 700,
    color: '#0F0F0F',
    letterSpacing: '0.15em',
    textAlign: 'center',
  },
  legendGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 16,
  },
  legendItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  legendType: {
    fontSize: 10,
    fontWeight: 700,
    color: '#0F0F0F',
    letterSpacing: '0.1em',
  },
  legendDesc: {
    fontSize: 12,
    color: '#525252',
    lineHeight: 1.4,
  },
}

export default QADashboard

