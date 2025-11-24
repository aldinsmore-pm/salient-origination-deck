/**
 * Competitive Positioning View - Monochrome Edition
 */

import React from 'react'

interface CompetitorCategory {
  category: string
  description: string
  marketApproach: string
  limitations: string[]
  salientAdvantage: string
}

const COMPETITOR_CATEGORIES: CompetitorCategory[] = [
  {
    category: 'LOS PLATFORMS',
    description: 'Digital lending platforms with built-in features',
    marketApproach: 'Walled-garden approach with native AI capabilities',
    limitations: ['Only works within their ecosystem', 'Limited servicing footprint', 'Inflexible for multi-vendor environments'],
    salientAdvantage: 'Salient is additive—we orchestrate the AI layer across ANY LOS, not just one.',
  },
  {
    category: 'POINT SOLUTIONS',
    description: 'Focused AI tools for specific origination tasks',
    marketApproach: 'Deep expertise in narrow use cases (e.g., pre-qual chatbots)',
    limitations: ['Narrow scope (single use case)', 'No lifecycle story', 'Requires stitching multiple vendors'],
    salientAdvantage: 'Salient covers intake, doc collection, QA, and underwriter assist in one platform—plus connects to servicing/collections.',
  },
  {
    category: 'DOC INTELLIGENCE VENDORS',
    description: 'Document extraction and verification specialists',
    marketApproach: 'API-first extraction with deep expertise in specific doc types',
    limitations: ['Don\'t own borrower experience', 'No conversation AI', 'No QA/compliance layer'],
    salientAdvantage: 'We can integrate with doc extraction APIs while owning the orchestration and borrower experience.',
  },
  {
    category: 'CONTACT CENTER QA',
    description: 'AI-powered call analytics and coaching platforms',
    marketApproach: 'Deep QA capabilities for agent performance',
    limitations: ['Servicing-focused; weak on origination', 'Don\'t drive borrower experience', 'Expensive standalone'],
    salientAdvantage: 'Salient combines QA with conversation AI and doc intelligence—origination-native from day one.',
  },
]

const POSITIONING_DIMENSIONS = [
  { dimension: 'Conversation AI', salient: 'Core module', market: 'LOS platforms have basic; point solutions exist' },
  { dimension: 'Doc Intelligence', salient: 'Core module', market: 'Specialists strong; LOS platforms basic' },
  { dimension: 'QA/Compliance', salient: 'Core module', market: 'QA vendors strong; others lack' },
  { dimension: 'Underwriter Assist', salient: 'Core module', market: 'Emerging; mostly absent' },
  { dimension: 'LOS Integration', salient: 'Multi-LOS layer', market: 'Native to own platform or API-only' },
  { dimension: 'Servicing Connection', salient: 'Strong (existing)', market: 'Generally weak or absent' },
  { dimension: 'Collections Connection', salient: 'Strong (existing)', market: 'Absent' },
]

export const CompetitivePosition: React.FC = () => {
  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerLabel}>MARKET ANALYSIS</span>
        <h1 style={styles.title}>COMPETITIVE LANDSCAPE</h1>
        <p style={styles.subtitle}>Key players and how Salient differentiates</p>
      </div>

      {/* Positioning Matrix */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>CAPABILITY MATRIX</h2>
        <div style={styles.matrixContainer}>
          <div style={styles.matrixHeader}>
            <span style={styles.matrixLabel}>DIMENSION</span>
            <span style={styles.matrixLabel}>SALIENT</span>
            <span style={styles.matrixLabel}>MARKET</span>
          </div>
          {POSITIONING_DIMENSIONS.map((d, i) => (
            <div key={i} style={styles.matrixRow}>
              <span style={styles.dimensionName}>{d.dimension}</span>
              <span style={styles.salientValue}>{d.salient}</span>
              <span style={styles.competitorValue}>{d.market}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Competitor Categories */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>MARKET LANDSCAPE</h2>
        <div style={styles.competitorGrid}>
          {COMPETITOR_CATEGORIES.map((cat, i) => (
            <CategoryCard key={i} category={cat} />
          ))}
        </div>
      </section>

      {/* Strategic Summary */}
      <section style={styles.summarySection}>
        <h2 style={styles.summaryTitle}>STRATEGIC POSITION</h2>
        <div style={styles.summaryGrid}>
          <SummaryCard 
            title="LAYER ABOVE" 
            content="Salient is not a LOS replacement. We integrate with existing systems—adding AI orchestration without rip-and-replace risk."
          />
          <SummaryCard 
            title="LIFECYCLE DATA" 
            content="Unique position: connect origination to servicing to collections. Learn what flows and behaviors predict performance."
          />
          <SummaryCard 
            title="FULL STACK AI" 
            content="Conversation AI + Doc Intelligence + QA + Copilot in one platform. No stitching together 4 vendors."
          />
          <SummaryCard 
            title="COMPLIANCE DNA" 
            content="Built by people who've been through audits. Audit trails, explainability, human authority are first-class features."
          />
        </div>
      </section>
    </div>
  )
}

const CategoryCard: React.FC<{ category: CompetitorCategory }> = ({ category }) => (
  <div style={styles.competitorCard}>
    <div style={styles.cardHeader}>
      <h3 style={styles.competitorName}>{category.category}</h3>
    </div>
    <p style={styles.competitorDesc}>{category.description}</p>
    
    <div style={styles.approachBox}>
      <span style={styles.approachLabel}>MARKET APPROACH</span>
      <p style={styles.approachText}>{category.marketApproach}</p>
    </div>
    
    <div style={styles.limitationsBox}>
      <span style={styles.consLabel}>LIMITATIONS</span>
      <ul style={styles.consList}>
        {category.limitations.map((l, i) => <li key={i}>{l}</li>)}
      </ul>
    </div>
    
    <div style={styles.diffBox}>
      <span style={styles.diffLabel}>SALIENT ADVANTAGE</span>
      <p style={styles.diffText}>{category.salientAdvantage}</p>
    </div>
  </div>
)

const SummaryCard: React.FC<{ title: string; content: string }> = ({ title, content }) => (
  <div style={styles.summaryCard}>
    <h3 style={styles.summaryCardTitle}>{title}</h3>
    <p style={styles.summaryCardContent}>{content}</p>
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

  section: { marginBottom: 48 },
  sectionTitle: { 
    margin: '0 0 24px', 
    fontSize: 13, 
    fontWeight: 700, 
    color: '#0F0F0F',
    letterSpacing: '0.15em',
  },

  matrixContainer: { 
    border: '1px solid #0F0F0F',
  },
  matrixHeader: { 
    display: 'grid', 
    gridTemplateColumns: '1fr 1fr 2fr', 
    gap: 24, 
    padding: '14px 20px',
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
  },
  matrixLabel: { 
    fontSize: 10, 
    fontWeight: 700, 
    letterSpacing: '0.1em',
  },
  matrixRow: { 
    display: 'grid', 
    gridTemplateColumns: '1fr 1fr 2fr', 
    gap: 24, 
    padding: '14px 20px',
    borderBottom: '1px solid #E5E5E5',
    alignItems: 'center',
  },
  dimensionName: { 
    fontSize: 13, 
    fontWeight: 600, 
    color: '#0F0F0F',
  },
  salientValue: { 
    fontSize: 12, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },
  competitorValue: { 
    fontSize: 12, 
    color: '#525252',
    lineHeight: 1.4,
  },

  competitorGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
    gap: 24,
  },
  competitorCard: { 
    padding: 24, 
    border: '1px solid #E5E5E5',
  },
  cardHeader: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    marginBottom: 12,
  },
  competitorName: { 
    margin: 0, 
    fontSize: 16, 
    fontWeight: 900, 
    color: '#0F0F0F',
    letterSpacing: '0.05em',
  },
  competitorCategory: { 
    fontSize: 10, 
    color: '#525252', 
    padding: '4px 8px',
    backgroundColor: '#F5F5F5',
    letterSpacing: '0.1em',
    fontWeight: 600,
  },
  competitorDesc: { 
    margin: '0 0 20px', 
    fontSize: 14, 
    color: '#525252', 
    lineHeight: 1.5,
  },
  
  prosConsGrid: { 
    display: 'grid', 
    gridTemplateColumns: '1fr 1fr', 
    gap: 20,
    marginBottom: 20,
  },
  prosConsCol: { 
    display: 'flex', 
    flexDirection: 'column',
  },
  prosLabel: { 
    fontSize: 10, 
    fontWeight: 700, 
    color: '#0F0F0F', 
    marginBottom: 8,
    letterSpacing: '0.1em',
  },
  prosList: { 
    margin: 0, 
    paddingLeft: 16, 
    fontSize: 12, 
    color: '#525252', 
    lineHeight: 1.6,
  },
  consLabel: { 
    fontSize: 10, 
    fontWeight: 700, 
    color: '#525252', 
    marginBottom: 8,
    letterSpacing: '0.1em',
  },
  consList: { 
    margin: 0, 
    paddingLeft: 16, 
    fontSize: 12, 
    color: '#525252', 
    lineHeight: 1.6,
  },
  
  approachBox: {
    marginBottom: 16,
  },
  approachLabel: {
    display: 'block',
    fontSize: 10,
    fontWeight: 700,
    color: '#0F0F0F',
    marginBottom: 8,
    letterSpacing: '0.1em',
  },
  approachText: {
    margin: 0,
    fontSize: 13,
    color: '#525252',
    lineHeight: 1.5,
  },
  limitationsBox: {
    marginBottom: 16,
  },
  
  diffBox: { 
    padding: 16, 
    backgroundColor: '#F5F5F5',
    borderLeft: '2px solid #0F0F0F',
  },
  diffLabel: { 
    fontSize: 9, 
    fontWeight: 700, 
    color: '#525252', 
    letterSpacing: '0.1em',
    display: 'block',
    marginBottom: 8,
  },
  diffText: { 
    margin: 0, 
    fontSize: 13, 
    color: '#0F0F0F', 
    lineHeight: 1.5,
  },

  summarySection: { 
    padding: 40, 
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
  },
  summaryTitle: { 
    margin: '0 0 32px', 
    fontSize: 13, 
    fontWeight: 700, 
    color: '#FFFFFF', 
    textAlign: 'center',
    letterSpacing: '0.2em',
  },
  summaryGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
    gap: 24,
  },
  summaryCard: { 
    padding: 0,
  },
  summaryCardTitle: { 
    margin: '0 0 12px', 
    fontSize: 11, 
    fontWeight: 700, 
    color: '#FFFFFF',
    letterSpacing: '0.1em',
  },
  summaryCardContent: { 
    margin: 0, 
    fontSize: 13, 
    color: '#A3A3A3', 
    lineHeight: 1.6,
  },
}

export default CompetitivePosition
