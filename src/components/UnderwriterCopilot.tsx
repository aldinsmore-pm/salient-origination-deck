/**
 * Underwriter Co-pilot Panel - Monochrome Edition
 */

import React, { useState } from 'react'

// Types
interface CopilotPanelProps {
  applicationId: string
  summary: ApplicationSummary
  riskFlags: RiskFlag[]
  keyFacts: KeyFact[]
  suggestedConditions?: string[]
  relatedInteractions: InteractionSummary[]
  qaFindings: QAFinding[]
}

interface ApplicationSummary {
  oneLiner: string
  narrative: string
  confidence: number
  generatedAt: string
}

interface RiskFlag {
  id: string
  type: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  description: string
  recommendation?: string
}

interface KeyFact {
  category: string
  label: string
  value: string
  source: string
  confidence: number
  verified: boolean
}

interface InteractionSummary {
  id: string
  channel: string
  date: string
  summary: string
  hasQAFlags: boolean
}

interface QAFinding {
  id: string
  type: string
  severity: string
  description: string
}

export const UnderwriterCopilotPanel: React.FC<CopilotPanelProps> = ({
  applicationId,
  summary,
  riskFlags,
  keyFacts,
  suggestedConditions,
  relatedInteractions,
  qaFindings,
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'facts' | 'qa'>('summary')
  const [askInput, setAskInput] = useState('')
  const [isAsking, setIsAsking] = useState(false)
  const [aiResponse, setAiResponse] = useState<string | null>(null)

  const handleAskQuestion = () => {
    if (!askInput.trim()) return
    setIsAsking(true)
    setAiResponse(null)
    
    setTimeout(() => {
      const response = "Based on the application data, Maria Chen shows a strong overall profile with verified income of $75,000 and a clean credit history. The only flag is a minor income discrepancy ($78K stated vs $75K documented), which could indicate expected bonuses."
      setAiResponse(response)
      setIsAsking(false)
      setAskInput('')
    }, 1000)
  }

  return (
    <div style={styles.panel}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.title}>SALIENT COPILOT</span>
          <span style={styles.appId}>{applicationId}</span>
        </div>
        <ConfidenceBadge confidence={summary.confidence} />
      </header>

      {/* Ask AI Section */}
      <div style={styles.askSection}>
        <input
          type="text"
          placeholder="Ask about this application..."
          value={askInput}
          onChange={(e) => setAskInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAskQuestion()}
          style={styles.askInput}
        />
        <button 
          onClick={handleAskQuestion} 
          style={styles.askButton}
          disabled={isAsking}
        >
          {isAsking ? '...' : 'ASK'}
        </button>
      </div>
      
      {aiResponse && (
        <div style={styles.aiResponse}>
          <span style={styles.aiResponseLabel}>RESPONSE</span>
          <p style={styles.aiResponseText}>{aiResponse}</p>
        </div>
      )}

      {/* Tabs */}
      <div style={styles.tabs}>
        {(['summary', 'facts', 'qa'] as const).map(tab => (
          <button 
            key={tab} 
            style={{ 
              ...styles.tab, 
              ...(activeTab === tab ? styles.tabActive : {}) 
            }} 
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'summary' && 'SUMMARY'}
            {tab === 'facts' && 'KEY FACTS'}
            {tab === 'qa' && `QA (${qaFindings.length})`}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={styles.content}>
        {activeTab === 'summary' && (
          <SummaryTab 
            summary={summary} 
            riskFlags={riskFlags} 
            suggestedConditions={suggestedConditions}
          />
        )}
        {activeTab === 'facts' && <FactsTab keyFacts={keyFacts} />}
        {activeTab === 'qa' && <QATab qaFindings={qaFindings} interactions={relatedInteractions} />}
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <span style={styles.footerNote}>AI-generated · Underwriter makes final decision</span>
        <span style={styles.footerTime}>{formatTime(summary.generatedAt)}</span>
      </footer>
    </div>
  )
}

// Sub-components
const ConfidenceBadge: React.FC<{ confidence: number }> = ({ confidence }) => {
  const pct = Math.round(confidence * 100)
  return (
    <div style={styles.confidenceBadge}>
      <span style={styles.confidenceValue}>{pct}%</span>
      <span style={styles.confidenceLabel}>CONFIDENCE</span>
    </div>
  )
}

interface SummaryTabProps {
  summary: ApplicationSummary
  riskFlags: RiskFlag[]
  suggestedConditions?: string[]
}

const SummaryTab: React.FC<SummaryTabProps> = ({ summary, riskFlags, suggestedConditions }) => (
  <div>
    <div style={styles.oneLiner}>
      <span style={styles.oneLinerLabel}>TL;DR</span>
      {summary.oneLiner}
    </div>
    
    <div style={styles.narrativeSection}>
      <h3 style={styles.subsectionTitle}>NARRATIVE</h3>
      <p style={styles.narrative}>{summary.narrative}</p>
    </div>
    
    {riskFlags.length > 0 && (
      <div style={styles.subsection}>
        <h3 style={styles.subsectionTitle}>RISK FLAGS ({riskFlags.length})</h3>
        {riskFlags.map(flag => <RiskFlagCard key={flag.id} flag={flag} />)}
      </div>
    )}
    
    {suggestedConditions && suggestedConditions.length > 0 && (
      <div style={styles.subsection}>
        <h3 style={styles.subsectionTitle}>SUGGESTED CONDITIONS</h3>
        <ul style={styles.conditionsList}>
          {suggestedConditions.map((c, i) => (
            <li key={i} style={styles.conditionItem}>{c}</li>
          ))}
        </ul>
        <p style={styles.disclaimer}>
          Suggestions only. Apply conditions per your judgment and policy.
        </p>
      </div>
    )}
  </div>
)

const RiskFlagCard: React.FC<{ flag: RiskFlag }> = ({ flag }) => {
  const [expanded, setExpanded] = useState(false)
  
  return (
    <div style={styles.flagCard} onClick={() => setExpanded(!expanded)}>
      <div style={styles.flagHeader}>
        <span style={{ 
          ...styles.flagSeverity,
          ...(flag.severity === 'high' || flag.severity === 'critical' ? styles.flagSeverityHigh : {}),
        }}>
          {flag.severity.toUpperCase()}
        </span>
        <span style={styles.flagType}>{flag.type}</span>
        <span style={styles.flagExpand}>{expanded ? '−' : '+'}</span>
      </div>
      <p style={styles.flagTitle}>{flag.title}</p>
      
      {expanded && (
        <div style={styles.flagDetails}>
          <p style={styles.flagDescription}>{flag.description}</p>
          {flag.recommendation && (
            <div style={styles.flagRec}>
              <span style={styles.flagRecLabel}>RECOMMENDATION</span>
              <span>{flag.recommendation}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const FactsTab: React.FC<{ keyFacts: KeyFact[] }> = ({ keyFacts }) => {
  const categories = [...new Set(keyFacts.map(f => f.category))]
  
  return (
    <div>
      {categories.map(cat => (
        <div key={cat} style={styles.factCategory}>
          <h3 style={styles.factCategoryTitle}>{cat.toUpperCase()}</h3>
          {keyFacts.filter(f => f.category === cat).map((fact, i) => (
            <div key={i} style={styles.factRow}>
              <div style={styles.factLeft}>
                <span style={styles.factLabel}>{fact.label}</span>
                <span style={styles.factSource}>{fact.source}</span>
              </div>
              <div style={styles.factRight}>
                <span style={styles.factValue}>{fact.value}</span>
                {fact.verified && <span style={styles.verifiedBadge}>VERIFIED</span>}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

const QATab: React.FC<{ qaFindings: QAFinding[]; interactions: InteractionSummary[] }> = ({ qaFindings, interactions }) => (
  <div>
    {qaFindings.length === 0 ? (
      <div style={styles.emptyState}>
        <span style={styles.emptyTitle}>NO QA FINDINGS</span>
        <span style={styles.emptyText}>All interactions passed compliance review</span>
      </div>
    ) : (
      <div style={styles.subsection}>
        <h3 style={styles.subsectionTitle}>FINDINGS</h3>
        {qaFindings.map(f => (
          <div key={f.id} style={styles.qaFinding}>
            <span style={styles.qaType}>{f.type}</span>
            <p style={styles.qaDesc}>{f.description}</p>
          </div>
        ))}
      </div>
    )}
    
    {interactions.length > 0 && (
      <div style={styles.subsection}>
        <h3 style={styles.subsectionTitle}>INTERACTIONS</h3>
        {interactions.map(int => (
          <div key={int.id} style={styles.interaction}>
            <div style={styles.interactionMeta}>
              <span style={styles.interactionChannel}>{int.channel.toUpperCase()}</span>
              <span style={styles.interactionDate}>{int.date}</span>
            </div>
            <span style={styles.interactionSummary}>{int.summary}</span>
          </div>
        ))}
      </div>
    )}
  </div>
)

function formatTime(dateString: string): string {
  return new Date(dateString).toLocaleString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    hour: 'numeric', 
    minute: '2-digit' 
  })
}

// Styles
const styles: Record<string, React.CSSProperties> = {
  panel: { 
    width: 400, 
    backgroundColor: '#FFFFFF', 
    fontFamily: "'Inter', sans-serif", 
    border: '1px solid #0F0F0F',
  },
  
  header: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    padding: '20px 24px', 
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
  },
  headerLeft: { 
    display: 'flex', 
    flexDirection: 'column',
    gap: 4,
  },
  title: { 
    fontSize: 12, 
    fontWeight: 700, 
    letterSpacing: '0.15em',
  },
  appId: { 
    fontSize: 11, 
    color: '#A3A3A3',
    fontFamily: "'JetBrains Mono', monospace",
  },
  
  confidenceBadge: { 
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '8px 12px',
    backgroundColor: '#FFFFFF',
    color: '#0F0F0F',
  },
  confidenceValue: { 
    fontSize: 18, 
    fontWeight: 900,
    fontFamily: "'JetBrains Mono', monospace",
  },
  confidenceLabel: { 
    fontSize: 8, 
    fontWeight: 600, 
    letterSpacing: '0.1em',
    color: '#525252',
  },

  askSection: {
    display: 'flex',
    borderBottom: '1px solid #E5E5E5',
  },
  askInput: {
    flex: 1,
    padding: '14px 20px',
    border: 'none',
    fontSize: 13,
    outline: 'none',
    backgroundColor: '#F5F5F5',
  },
  askButton: {
    padding: '14px 20px',
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    border: 'none',
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.1em',
    cursor: 'pointer',
  },
  aiResponse: {
    padding: '16px 20px',
    backgroundColor: '#F5F5F5',
    borderBottom: '1px solid #E5E5E5',
  },
  aiResponseLabel: {
    display: 'block',
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#525252',
    marginBottom: 8,
  },
  aiResponseText: {
    margin: 0,
    fontSize: 13,
    color: '#0F0F0F',
    lineHeight: 1.6,
  },
  
  tabs: { 
    display: 'flex', 
    borderBottom: '1px solid #E5E5E5',
  },
  tab: { 
    flex: 1, 
    padding: '14px 12px', 
    border: 'none', 
    backgroundColor: '#FFFFFF', 
    fontSize: 10, 
    cursor: 'pointer', 
    color: '#525252', 
    fontWeight: 600,
    letterSpacing: '0.1em',
    borderBottom: '2px solid transparent',
  },
  tabActive: { 
    color: '#0F0F0F', 
    borderBottomColor: '#0F0F0F',
  },
  
  content: { 
    padding: 20, 
    maxHeight: 400, 
    overflowY: 'auto',
  },
  
  oneLiner: { 
    fontSize: 13, 
    fontWeight: 500, 
    color: '#0F0F0F', 
    padding: 16, 
    backgroundColor: '#F5F5F5', 
    marginBottom: 20, 
    lineHeight: 1.6,
    border: '1px solid #E5E5E5',
    position: 'relative',
  },
  oneLinerLabel: {
    position: 'absolute',
    top: -8,
    left: 12,
    fontSize: 9,
    fontWeight: 700,
    color: '#525252',
    backgroundColor: '#F5F5F5',
    padding: '2px 8px',
    letterSpacing: '0.1em',
  },
  
  narrativeSection: {
    marginBottom: 24,
  },
  subsection: { 
    marginTop: 24,
    paddingTop: 24,
    borderTop: '1px solid #E5E5E5',
  },
  subsectionTitle: { 
    margin: '0 0 16px',
    fontSize: 10, 
    fontWeight: 700, 
    color: '#525252', 
    letterSpacing: '0.15em',
  },
  narrative: { 
    margin: 0,
    fontSize: 14, 
    color: '#525252', 
    lineHeight: 1.7,
  },
  
  flagCard: { 
    padding: 16, 
    border: '1px solid #E5E5E5',
    marginBottom: 12,
    cursor: 'pointer',
  },
  flagHeader: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: 8, 
    marginBottom: 8,
  },
  flagSeverity: { 
    fontSize: 9, 
    fontWeight: 700, 
    padding: '4px 8px',
    letterSpacing: '0.1em',
    backgroundColor: '#F5F5F5',
    color: '#525252',
  },
  flagSeverityHigh: {
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
  },
  flagType: { 
    fontSize: 10, 
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
  },
  flagExpand: { 
    marginLeft: 'auto',
    fontSize: 14, 
    color: '#525252',
    fontWeight: 300,
  },
  flagTitle: { 
    margin: 0, 
    fontSize: 14, 
    fontWeight: 600, 
    color: '#0F0F0F',
  },
  flagDetails: { 
    marginTop: 16, 
    paddingTop: 16, 
    borderTop: '1px solid #E5E5E5',
  },
  flagDescription: { 
    margin: 0, 
    fontSize: 13, 
    color: '#525252', 
    lineHeight: 1.5,
  },
  flagRec: { 
    marginTop: 12,
    padding: 12,
    backgroundColor: '#F5F5F5',
    fontSize: 13, 
    color: '#0F0F0F',
    lineHeight: 1.5,
  },
  flagRecLabel: {
    display: 'block',
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: '0.1em',
    color: '#525252',
    marginBottom: 6,
  },
  
  conditionsList: { 
    margin: 0, 
    padding: 0, 
    listStyle: 'none',
  },
  conditionItem: { 
    padding: '12px 16px',
    fontSize: 13, 
    color: '#0F0F0F', 
    backgroundColor: '#F5F5F5',
    marginBottom: 8,
    lineHeight: 1.4,
    borderLeft: '2px solid #0F0F0F',
  },
  disclaimer: { 
    fontSize: 11, 
    color: '#525252', 
    fontStyle: 'italic', 
    margin: '16px 0 0',
  },
  
  factCategory: { 
    marginBottom: 24,
  },
  factCategoryTitle: { 
    margin: '0 0 12px',
    fontSize: 10, 
    fontWeight: 700, 
    color: '#525252',
    letterSpacing: '0.15em',
  },
  factRow: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '12px 0', 
    borderBottom: '1px solid #E5E5E5',
  },
  factLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  factLabel: { 
    fontSize: 13, 
    color: '#0F0F0F',
    fontWeight: 500,
  },
  factSource: { 
    fontSize: 10, 
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
  },
  factRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  factValue: { 
    fontSize: 14, 
    fontWeight: 700, 
    color: '#0F0F0F',
    fontFamily: "'JetBrains Mono', monospace",
  },
  verifiedBadge: { 
    fontSize: 8, 
    fontWeight: 700,
    padding: '3px 6px',
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    letterSpacing: '0.1em',
  },
  
  emptyState: { 
    textAlign: 'center', 
    padding: 40,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: { 
    fontSize: 11, 
    fontWeight: 700, 
    letterSpacing: '0.15em',
    color: '#0F0F0F',
  },
  emptyText: { 
    fontSize: 13, 
    color: '#525252',
  },
  
  qaFinding: { 
    padding: 16, 
    backgroundColor: '#F5F5F5',
    marginBottom: 12,
    border: '1px solid #E5E5E5',
  },
  qaType: { 
    fontSize: 9, 
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#525252',
  },
  qaDesc: { 
    margin: '8px 0 0', 
    fontSize: 13, 
    color: '#0F0F0F',
    lineHeight: 1.5,
  },
  
  interaction: { 
    padding: '12px 0',
    borderBottom: '1px solid #E5E5E5',
  },
  interactionMeta: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: 12,
    marginBottom: 6,
  },
  interactionChannel: { 
    fontSize: 9, 
    fontWeight: 700,
    letterSpacing: '0.1em',
    color: '#0F0F0F',
  },
  interactionDate: { 
    fontSize: 11, 
    color: '#525252',
    fontFamily: "'JetBrains Mono', monospace",
  },
  interactionSummary: { 
    fontSize: 13, 
    color: '#525252',
    lineHeight: 1.5,
  },
  
  footer: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    padding: '12px 20px', 
    backgroundColor: '#F5F5F5', 
    fontSize: 10, 
    color: '#525252', 
    borderTop: '1px solid #E5E5E5',
  },
  footerNote: { 
    fontStyle: 'italic',
  },
  footerTime: { 
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: '0.05em',
  },
}

export default UnderwriterCopilotPanel
