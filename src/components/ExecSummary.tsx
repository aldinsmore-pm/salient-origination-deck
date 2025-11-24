/**
 * Executive Summary - Monochrome Edition
 */

import React from 'react'

export const ExecSummary: React.FC = () => {
  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroLabel}>PRODUCT STRATEGY</div>
        <h1 style={styles.title}>SALIENT ORIGINATION AI</h1>
        <p style={styles.subtitle}>The intelligent layer above the LOS</p>
        <p style={styles.vision}>
          Guide borrowers through origination with conversational AI, automate document collection 
          and review, and give underwriters AI-powered copilots—without replacing your LOS.
        </p>
        <div style={styles.stats}>
          <StatCard value="10-15%" label="COMPLETION LIFT" />
          <StatCard value="30-40%" label="DOC REVIEW SAVINGS" />
          <StatCard value="100%" label="QA COVERAGE" />
        </div>
      </section>

      <div style={styles.divider} />

      {/* Problem / Solution */}
      <section style={styles.twoColumn}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>THE PROBLEM</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <strong>Borrowers drop off</strong>
              <span style={styles.listMeta}>25-40% abandonment</span>
              <span style={styles.listDesc}>Forms don't match how people think; no guidance through the process</span>
            </li>
            <li style={styles.listItem}>
              <strong>Ops costs are high</strong>
              <span style={styles.listMeta}>$400+ per app</span>
              <span style={styles.listDesc}>Agents re-key data, chase documents, reconcile mismatches manually</span>
            </li>
            <li style={styles.listItem}>
              <strong>QA is blind</strong>
              <span style={styles.listMeta}>90% unmonitored</span>
              <span style={styles.listDesc}>Only 5-10% of interactions reviewed; compliance risk lurks</span>
            </li>
            <li style={styles.listItem}>
              <strong>Change is risky</strong>
              <span style={styles.listMeta}>18-24 mo timelines</span>
              <span style={styles.listDesc}>Replacing the LOS triggers multi-year projects and exec anxiety</span>
            </li>
          </ul>
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>OUR SOLUTION</h2>
          <ul style={styles.list}>
            <li style={styles.solutionItem}>
              <span style={styles.solutionLabel}>CONVERSATION_AI</span>
              <span style={styles.solutionDesc}>Guides borrowers via voice/chat, writes clean data to LOS</span>
            </li>
            <li style={styles.solutionItem}>
              <span style={styles.solutionLabel}>DOC_INTELLIGENCE</span>
              <span style={styles.solutionDesc}>Orchestrates requests, classifies, extracts, validates automatically</span>
            </li>
            <li style={styles.solutionItem}>
              <span style={styles.solutionLabel}>QA_ENGINE</span>
              <span style={styles.solutionDesc}>Monitors 100% of interactions for compliance and quality</span>
            </li>
            <li style={styles.solutionItem}>
              <span style={styles.solutionLabel}>UNDERWRITER_COPILOT</span>
              <span style={styles.solutionDesc}>Summarizes files, flags risks, suggests conditions</span>
            </li>
          </ul>
        </div>
      </section>

      <div style={styles.divider} />

      {/* Why Salient */}
      <section style={styles.card}>
        <h2 style={styles.cardTitle}>WHY SALIENT WINS</h2>
        <div style={styles.diffGrid}>
          <DiffCard 
            title="LAYER ABOVE, NOT REPLACE" 
            description="We integrate with existing LOS platforms in weeks, not years. Low risk, easy rollback."
          />
          <DiffCard 
            title="VOICE AI HERITAGE" 
            description="Battle-tested conversational AI from servicing and collections. Not starting from scratch."
          />
          <DiffCard 
            title="COMPLIANCE-FIRST" 
            description="QA tools that risk teams respect. Audit trails, explainability, human-in-the-loop by design."
          />
          <DiffCard 
            title="LIFECYCLE DATA MOAT" 
            description="Connect origination → servicing → collections. Learn what flows predict performance."
          />
        </div>
      </section>

      <div style={styles.divider} />

      {/* Roadmap Summary */}
      <section style={styles.card}>
        <h2 style={styles.cardTitle}>PHASED ROADMAP</h2>
        <div style={styles.roadmapTrack}>
          <RoadmapPhase 
            phase="MVP" 
            timeline="2 MO" 
            items={['Conversation AI (pre-qual)', 'Doc outreach', 'QA v0']}
            target="1 design partner"
          />
          <RoadmapPhase 
            phase="V1.0" 
            timeline="6 MO" 
            items={['Doc Intelligence', 'Co-pilot v1', 'Flow builder']}
            target="2-3 lenders"
          />
          <RoadmapPhase 
            phase="FULL" 
            timeline="12 MO" 
            items={['Co-pilot v2', 'Multi-channel', 'Feedback loops']}
            target="5-10 lenders"
          />
        </div>
      </section>

      <div style={styles.divider} />

      {/* Business Impact */}
      <section style={styles.card}>
        <h2 style={styles.cardTitle}>TARGET BUSINESS IMPACT</h2>
        <div style={styles.metricsGrid}>
          <MetricCard category="CUSTOMER VALUE" metrics={[
            { label: 'Application completion', target: '+10-15%' },
            { label: 'Document cycle time', target: '-20-30%' },
            { label: 'Ops throughput per FTE', target: '+15-25%' },
            { label: 'QA coverage', target: '80-100%' },
          ]} />
          <MetricCard category="SALIENT VALUE" metrics={[
            { label: 'Origination AI ARR', target: 'New revenue line' },
            { label: 'Attach rate (existing)', target: '30-50%' },
            { label: 'Time-to-value', target: '<8 weeks' },
          ]} />
        </div>
      </section>

      <div style={styles.divider} />

      {/* Ask */}
      <section style={styles.askSection}>
        <h2 style={styles.askTitle}>THE ASK</h2>
        <div style={styles.askGrid}>
          <div style={styles.askCard}>
            <span style={styles.askLabel}>TEAM</span>
            <span style={styles.askValue}>PM + 5-8 Eng + Design</span>
          </div>
          <div style={styles.askCard}>
            <span style={styles.askLabel}>MVP TIMELINE</span>
            <span style={styles.askValue}>8 weeks</span>
          </div>
          <div style={styles.askCard}>
            <span style={styles.askLabel}>DESIGN PARTNER</span>
            <span style={styles.askValue}>1 existing customer</span>
          </div>
        </div>
      </section>
    </div>
  )
}

// Sub-components
const StatCard: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div style={styles.statCard}>
    <span style={styles.statValue}>{value}</span>
    <span style={styles.statLabel}>{label}</span>
  </div>
)

const DiffCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div style={styles.diffCard}>
    <h3 style={styles.diffTitle}>{title}</h3>
    <p style={styles.diffDesc}>{description}</p>
  </div>
)

const RoadmapPhase: React.FC<{ phase: string; timeline: string; items: string[]; target: string }> = ({ phase, timeline, items, target }) => (
  <div style={styles.roadmapPhase}>
    <div style={styles.phaseHeader}>
      <span style={styles.phaseBadge}>{phase}</span>
      <span style={styles.phaseTimeline}>{timeline}</span>
    </div>
    <ul style={styles.phaseItems}>
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
    <span style={styles.phaseTarget}>{target}</span>
  </div>
)

const MetricCard: React.FC<{ category: string; metrics: { label: string; target: string }[] }> = ({ category, metrics }) => (
  <div style={styles.metricCard}>
    <h3 style={styles.metricCategory}>{category}</h3>
    {metrics.map((m, i) => (
      <div key={i} style={styles.metricRow}>
        <span style={styles.metricLabel}>{m.label}</span>
        <span style={styles.metricTarget}>{m.target}</span>
      </div>
    ))}
  </div>
)

// Styles
const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 900, width: '100%', display: 'flex', flexDirection: 'column', gap: 0 },
  
  divider: { height: 1, backgroundColor: '#E5E5E5', margin: '48px 0' },
  
  hero: { 
    textAlign: 'center',
    paddingBottom: 48,
  },
  heroLabel: { 
    fontSize: 11, 
    fontWeight: 600, 
    color: '#525252', 
    letterSpacing: '0.2em', 
    marginBottom: 16,
  },
  title: { 
    margin: 0, 
    fontSize: 48, 
    fontWeight: 900, 
    color: '#0F0F0F', 
    letterSpacing: '-0.02em', 
    lineHeight: 1,
  },
  subtitle: { 
    margin: '16px 0 0', 
    fontSize: 20, 
    fontWeight: 400, 
    color: '#525252',
    fontStyle: 'italic',
  },
  vision: { 
    margin: '32px auto 0', 
    fontSize: 16, 
    color: '#525252', 
    lineHeight: 1.7, 
    maxWidth: 640,
  },
  stats: { 
    display: 'flex', 
    justifyContent: 'center', 
    gap: 32, 
    marginTop: 48,
    flexWrap: 'wrap',
  },
  statCard: { 
    textAlign: 'center',
    padding: '24px 32px',
    border: '1px solid #E5E5E5',
    minWidth: 160,
  },
  statValue: { 
    display: 'block', 
    fontSize: 32, 
    fontWeight: 900, 
    color: '#0F0F0F',
    letterSpacing: '-0.02em',
  },
  statLabel: { 
    display: 'block', 
    fontSize: 10, 
    color: '#525252', 
    letterSpacing: '0.15em', 
    fontWeight: 600,
    marginTop: 8,
  },

  twoColumn: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 32 },
  card: { 
    padding: 0,
  },
  cardTitle: { 
    margin: '0 0 24px', 
    fontSize: 13, 
    fontWeight: 700, 
    color: '#0F0F0F', 
    letterSpacing: '0.15em',
  },
  
  list: { margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 20 },
  listItem: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: 4,
    paddingBottom: 20,
    borderBottom: '1px solid #E5E5E5',
  },
  listMeta: { 
    fontSize: 11, 
    fontWeight: 600, 
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: '0.05em',
  },
  listDesc: { 
    fontSize: 14, 
    color: '#525252', 
    lineHeight: 1.5,
  },

  solutionItem: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: 6,
    paddingBottom: 20,
    borderBottom: '1px solid #E5E5E5',
  },
  solutionLabel: { 
    fontSize: 12, 
    fontWeight: 700, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: '0.05em',
  },
  solutionDesc: { 
    fontSize: 14, 
    color: '#525252', 
    lineHeight: 1.5,
  },

  diffGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 },
  diffCard: { 
    padding: 24, 
    border: '1px solid #E5E5E5',
  },
  diffTitle: { 
    margin: '0 0 12px', 
    fontSize: 12, 
    fontWeight: 700, 
    color: '#0F0F0F',
    letterSpacing: '0.1em',
  },
  diffDesc: { 
    margin: 0, 
    fontSize: 14, 
    color: '#525252', 
    lineHeight: 1.6,
  },

  roadmapTrack: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 },
  roadmapPhase: { 
    padding: 24, 
    border: '1px solid #E5E5E5',
    display: 'flex', 
    flexDirection: 'column', 
    gap: 16,
  },
  phaseHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  phaseBadge: { 
    padding: '6px 12px', 
    backgroundColor: '#0F0F0F', 
    color: '#FFFFFF', 
    fontSize: 11, 
    fontWeight: 700, 
    letterSpacing: '0.1em',
  },
  phaseTimeline: { 
    fontSize: 12, 
    fontWeight: 700, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },
  phaseItems: { margin: 0, paddingLeft: 18, fontSize: 14, color: '#525252', lineHeight: 1.7 },
  phaseTarget: { 
    fontSize: 11, 
    color: '#525252', 
    borderTop: '1px solid #E5E5E5', 
    paddingTop: 16,
    fontFamily: "'JetBrains Mono', monospace",
  },

  metricsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 },
  metricCard: { 
    padding: 24, 
    border: '1px solid #E5E5E5',
  },
  metricCategory: { 
    margin: '0 0 20px', 
    fontSize: 11, 
    fontWeight: 700, 
    color: '#525252', 
    letterSpacing: '0.15em',
  },
  metricRow: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    padding: '12px 0', 
    borderBottom: '1px solid #E5E5E5',
  },
  metricLabel: { fontSize: 14, color: '#525252' },
  metricTarget: { 
    fontSize: 14, 
    fontWeight: 700, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },

  askSection: { 
    padding: 48, 
    backgroundColor: '#0F0F0F', 
    color: '#FFFFFF',
    textAlign: 'center',
  },
  askTitle: { 
    margin: '0 0 32px', 
    fontSize: 13, 
    fontWeight: 700, 
    letterSpacing: '0.2em',
  },
  askGrid: { display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap' },
  askCard: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    gap: 8, 
    minWidth: 160,
  },
  askLabel: { 
    fontSize: 10, 
    color: '#A3A3A3', 
    letterSpacing: '0.15em', 
    fontWeight: 600,
  },
  askValue: { 
    fontSize: 16, 
    fontWeight: 700, 
    color: '#FFFFFF',
  },
}

export default ExecSummary
