/**
 * Salient Origination AI – Underwriter Co-pilot Panel
 * 
 * Purpose: Embeddable panel that provides AI-generated summaries,
 * risk flags, and decision support for underwriters.
 * 
 * Status: Illustrative prototype – not production code
 * 
 * Design principles:
 * - Read-only in v1 (no auto-actions)
 * - Underwriter retains full decision authority
 * - Clear confidence indicators
 * - Audit trail for all AI outputs
 */

import React, { useState } from 'react';

// =============================================================================
// TYPES
// =============================================================================

interface CopilotPanelProps {
  applicationId: string;
  summary: ApplicationSummary;
  riskFlags: RiskFlag[];
  keyFacts: KeyFact[];
  suggestedConditions?: string[];
  relatedInteractions: InteractionSummary[];
  qaFindings: QAFinding[];
}

interface ApplicationSummary {
  oneLiner: string;
  narrative: string;
  confidence: number;
  generatedAt: string;
}

interface RiskFlag {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  recommendation?: string;
}

interface KeyFact {
  category: string;
  label: string;
  value: string;
  source: string;
  confidence: number;
  verified: boolean;
}

interface InteractionSummary {
  id: string;
  channel: string;
  date: string;
  summary: string;
  hasQAFlags: boolean;
}

interface QAFinding {
  id: string;
  type: string;
  severity: string;
  description: string;
}

// =============================================================================
// COMPONENT
// =============================================================================

export const UnderwriterCopilotPanel: React.FC<CopilotPanelProps> = ({
  applicationId,
  summary,
  riskFlags,
  keyFacts,
  suggestedConditions,
  relatedInteractions,
  qaFindings,
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'facts' | 'qa'>('summary');
  const criticalFlags = riskFlags.filter(f => f.severity === 'critical' || f.severity === 'high');

  return (
    <div style={styles.panel}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.logo}>🧠</span>
          <div>
            <h2 style={styles.title}>Salient Co-pilot</h2>
            <span style={styles.appId}>App #{applicationId}</span>
          </div>
        </div>
        <ConfidenceBadge confidence={summary.confidence} />
      </header>

      {/* Alert Banner (if critical flags) */}
      {criticalFlags.length > 0 && (
        <div style={styles.alertBanner}>
          ⚠️ {criticalFlags.length} high-priority flag{criticalFlags.length > 1 ? 's' : ''} require attention
        </div>
      )}

      {/* Tabs */}
      <div style={styles.tabs}>
        {(['summary', 'facts', 'qa'] as const).map(tab => (
          <button
            key={tab}
            style={{ ...styles.tab, ...(activeTab === tab ? styles.tabActive : {}) }}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'summary' && '📋 Summary'}
            {tab === 'facts' && '📊 Key Facts'}
            {tab === 'qa' && `🔍 QA (${qaFindings.length})`}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={styles.content}>
        {activeTab === 'summary' && (
          <SummaryTab
            summary={summary}
            riskFlags={riskFlags}
            suggestedConditions={suggestedConditions}
          />
        )}
        {activeTab === 'facts' && <FactsTab keyFacts={keyFacts} />}
        {activeTab === 'qa' && (
          <QATab qaFindings={qaFindings} interactions={relatedInteractions} />
        )}
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <span style={styles.footerNote}>
          AI-generated • Underwriter makes final decision
        </span>
        <span style={styles.timestamp}>
          Updated {formatTime(summary.generatedAt)}
        </span>
      </footer>
    </div>
  );
};

// =============================================================================
// SUB-COMPONENTS
// =============================================================================

const ConfidenceBadge: React.FC<{ confidence: number }> = ({ confidence }) => {
  const level = confidence >= 0.9 ? 'high' : confidence >= 0.7 ? 'medium' : 'low';
  const colors = { high: '#10B981', medium: '#F59E0B', low: '#EF4444' };
  
  return (
    <div style={{ ...styles.confidenceBadge, borderColor: colors[level] }}>
      <span style={{ color: colors[level] }}>{Math.round(confidence * 100)}%</span>
      <span style={styles.confidenceLabel}>confidence</span>
    </div>
  );
};

const SummaryTab: React.FC<{
  summary: ApplicationSummary;
  riskFlags: RiskFlag[];
  suggestedConditions?: string[];
}> = ({ summary, riskFlags, suggestedConditions }) => (
  <div>
    {/* One-liner */}
    <div style={styles.oneLiner}>{summary.oneLiner}</div>
    
    {/* Narrative */}
    <p style={styles.narrative}>{summary.narrative}</p>
    
    {/* Risk Flags */}
    {riskFlags.length > 0 && (
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Risk Flags ({riskFlags.length})</h3>
        {riskFlags.map(flag => (
          <RiskFlagCard key={flag.id} flag={flag} />
        ))}
      </div>
    )}
    
    {/* Suggested Conditions */}
    {suggestedConditions && suggestedConditions.length > 0 && (
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Suggested Conditions</h3>
        <ul style={styles.conditionsList}>
          {suggestedConditions.map((cond, i) => (
            <li key={i} style={styles.conditionItem}>{cond}</li>
          ))}
        </ul>
        <p style={styles.disclaimer}>
          These are suggestions only. Apply conditions per your judgment and policy.
        </p>
      </div>
    )}
  </div>
);

const RiskFlagCard: React.FC<{ flag: RiskFlag }> = ({ flag }) => {
  const severityColors = {
    low: { bg: '#F0FDF4', border: '#86EFAC', text: '#166534' },
    medium: { bg: '#FEF9C3', border: '#FDE047', text: '#854D0E' },
    high: { bg: '#FEF2F2', border: '#FECACA', text: '#991B1B' },
    critical: { bg: '#FEF2F2', border: '#F87171', text: '#7F1D1D' },
  };
  const colors = severityColors[flag.severity];

  return (
    <div style={{ ...styles.flagCard, backgroundColor: colors.bg, borderColor: colors.border }}>
      <div style={styles.flagHeader}>
        <span style={{ ...styles.flagSeverity, color: colors.text }}>
          {flag.severity.toUpperCase()}
        </span>
        <span style={styles.flagType}>{flag.type}</span>
      </div>
      <p style={styles.flagTitle}>{flag.title}</p>
      <p style={styles.flagDescription}>{flag.description}</p>
      {flag.recommendation && (
        <p style={styles.flagRec}>💡 {flag.recommendation}</p>
      )}
    </div>
  );
};

const FactsTab: React.FC<{ keyFacts: KeyFact[] }> = ({ keyFacts }) => {
  const categories = [...new Set(keyFacts.map(f => f.category))];

  return (
    <div>
      {categories.map(cat => (
        <div key={cat} style={styles.factCategory}>
          <h3 style={styles.factCategoryTitle}>{cat}</h3>
          {keyFacts.filter(f => f.category === cat).map((fact, i) => (
            <div key={i} style={styles.factRow}>
              <span style={styles.factLabel}>{fact.label}</span>
              <span style={styles.factValue}>
                {fact.value}
                {fact.verified && <span style={styles.verified}>✓</span>}
              </span>
              <span style={styles.factSource}>{fact.source}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

const QATab: React.FC<{
  qaFindings: QAFinding[];
  interactions: InteractionSummary[];
}> = ({ qaFindings, interactions }) => (
  <div>
    {qaFindings.length === 0 ? (
      <div style={styles.emptyState}>✅ No QA findings for this application</div>
    ) : (
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Findings</h3>
        {qaFindings.map(finding => (
          <div key={finding.id} style={styles.qaFinding}>
            <span style={styles.qaType}>{finding.type}</span>
            <p style={styles.qaDesc}>{finding.description}</p>
          </div>
        ))}
      </div>
    )}
    
    {interactions.length > 0 && (
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Related Interactions</h3>
        {interactions.map(int => (
          <div key={int.id} style={styles.interaction}>
            <span>{int.channel === 'voice' ? '📞' : '💬'}</span>
            <span style={styles.interactionDate}>{int.date}</span>
            <span style={styles.interactionSummary}>{int.summary}</span>
            {int.hasQAFlags && <span style={styles.qaFlag}>⚠️</span>}
          </div>
        ))}
      </div>
    )}
  </div>
);

// =============================================================================
// UTILITIES
// =============================================================================

function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
  });
}

// =============================================================================
// STYLES
// =============================================================================

const styles: Record<string, React.CSSProperties> = {
  panel: {
    width: 360,
    backgroundColor: '#fff',
    borderRadius: 12,
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    fontFamily: "'Inter', sans-serif",
    overflow: 'hidden',
  },
  header: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: 16, borderBottom: '1px solid #E5E7EB',
  },
  headerLeft: { display: 'flex', alignItems: 'center', gap: 12 },
  logo: { fontSize: 28 },
  title: { margin: 0, fontSize: 16, fontWeight: 700, color: '#111827' },
  appId: { fontSize: 12, color: '#6B7280' },
  confidenceBadge: {
    padding: '6px 10px', borderRadius: 8, border: '2px solid',
    textAlign: 'center', backgroundColor: '#F9FAFB',
  },
  confidenceLabel: { display: 'block', fontSize: 10, color: '#6B7280' },
  alertBanner: {
    padding: 12, backgroundColor: '#FEF2F2', color: '#991B1B',
    fontSize: 13, fontWeight: 600, textAlign: 'center',
  },
  tabs: { display: 'flex', borderBottom: '1px solid #E5E7EB' },
  tab: {
    flex: 1, padding: 12, border: 'none', backgroundColor: 'transparent',
    fontSize: 13, cursor: 'pointer', color: '#6B7280',
  },
  tabActive: { color: '#4F46E5', borderBottom: '2px solid #4F46E5', fontWeight: 600 },
  content: { padding: 16, maxHeight: 400, overflowY: 'auto' },
  oneLiner: {
    fontSize: 15, fontWeight: 600, color: '#111827',
    padding: 12, backgroundColor: '#F3F4F6', borderRadius: 8, marginBottom: 12,
  },
  narrative: { fontSize: 13, color: '#4B5563', lineHeight: 1.6, margin: '0 0 16px' },
  section: { marginTop: 16 },
  sectionTitle: { fontSize: 13, fontWeight: 600, color: '#374151', margin: '0 0 8px' },
  flagCard: {
    padding: 12, borderRadius: 8, border: '1px solid', marginBottom: 8,
  },
  flagHeader: { display: 'flex', gap: 8, marginBottom: 4 },
  flagSeverity: { fontSize: 10, fontWeight: 700 },
  flagType: { fontSize: 10, color: '#6B7280' },
  flagTitle: { margin: '4px 0', fontSize: 13, fontWeight: 600 },
  flagDescription: { margin: 0, fontSize: 12, color: '#4B5563' },
  flagRec: { margin: '8px 0 0', fontSize: 12, color: '#4F46E5', fontStyle: 'italic' },
  conditionsList: { margin: 0, paddingLeft: 20 },
  conditionItem: { fontSize: 13, color: '#374151', marginBottom: 4 },
  disclaimer: { fontSize: 11, color: '#9CA3AF', fontStyle: 'italic', margin: '8px 0 0' },
  factCategory: { marginBottom: 16 },
  factCategoryTitle: {
    fontSize: 11, fontWeight: 600, color: '#6B7280',
    textTransform: 'uppercase', margin: '0 0 8px',
  },
  factRow: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '6px 0', borderBottom: '1px solid #F3F4F6',
  },
  factLabel: { fontSize: 13, color: '#374151' },
  factValue: { fontSize: 13, fontWeight: 600, color: '#111827' },
  verified: { color: '#10B981', marginLeft: 4 },
  factSource: { fontSize: 11, color: '#9CA3AF' },
  emptyState: { textAlign: 'center', padding: 24, color: '#10B981' },
  qaFinding: { padding: '8px 0', borderBottom: '1px solid #F3F4F6' },
  qaType: { fontSize: 11, color: '#6B7280', textTransform: 'uppercase' },
  qaDesc: { margin: '4px 0 0', fontSize: 13, color: '#374151' },
  interaction: { display: 'flex', gap: 8, alignItems: 'center', padding: '8px 0' },
  interactionDate: { fontSize: 11, color: '#6B7280' },
  interactionSummary: { flex: 1, fontSize: 12, color: '#374151' },
  qaFlag: { fontSize: 12 },
  footer: {
    display: 'flex', justifyContent: 'space-between',
    padding: 12, backgroundColor: '#F9FAFB', fontSize: 11, color: '#9CA3AF',
  },
  footerNote: { fontStyle: 'italic' },
  timestamp: {},
};

export default UnderwriterCopilotPanel;

