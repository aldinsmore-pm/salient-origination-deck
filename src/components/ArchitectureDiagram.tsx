/**
 * Architecture Diagram View - Monochrome Edition
 */

import React from 'react'

export const ArchitectureDiagram: React.FC = () => {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.headerLabel}>TECHNICAL ARCHITECTURE</span>
        <h1 style={styles.title}>PLATFORM ARCHITECTURE</h1>
        <p style={styles.subtitle}>Salient as the AI orchestration layer above the LOS</p>
      </div>

      {/* Visual Diagram */}
      <div style={styles.diagram}>
        {/* Borrower Layer */}
        <div style={styles.layer}>
          <div style={styles.layerLabel}>BORROWER TOUCHPOINTS</div>
          <div style={styles.layerContent}>
            {['Web Chat', 'Voice/IVR', 'SMS', 'Email', 'Doc Portal'].map((item, i) => (
              <div key={i} style={styles.box}>{item.toUpperCase()}</div>
            ))}
          </div>
        </div>

        <div style={styles.arrow}>↓</div>

        {/* Salient Layer */}
        <div style={styles.salientLayer}>
          <div style={styles.salientHeader}>SALIENT AI PLATFORM</div>
          
          <div style={styles.moduleRow}>
            {[
              { name: 'CONVERSATION_AI', desc: 'Intent · Entities · Dialogue' },
              { name: 'DOC_INTELLIGENCE', desc: 'Classify · Extract · Validate' },
              { name: 'QA_ENGINE', desc: 'Disclosures · Risk · Fairness' },
              { name: 'COPILOT', desc: 'Summarize · Flag · Suggest' },
            ].map((mod, i) => (
              <div key={i} style={styles.module}>
                <span style={styles.moduleName}>{mod.name}</span>
                <span style={styles.moduleDesc}>{mod.desc}</span>
              </div>
            ))}
          </div>

          <div style={styles.platformServices}>
            {['Data Bus', 'Policy Service', 'Audit', 'Integration Hub'].map((service, i) => (
              <div key={i} style={styles.serviceBox}>{service.toUpperCase()}</div>
            ))}
          </div>

          <div style={styles.mlInfra}>
            <span style={styles.mlLabel}>ML_INFRASTRUCTURE:</span>
            {['Model Registry', 'Training Pipeline', 'Feedback Loops'].map((item, i) => (
              <span key={i} style={styles.mlItem}>{item}</span>
            ))}
          </div>
        </div>

        <div style={styles.arrow}>↓</div>

        {/* Lender Systems */}
        <div style={styles.layer}>
          <div style={styles.layerLabel}>LENDER SYSTEMS</div>
          <div style={styles.layerContent}>
            {[
              { name: 'LOS', sub: 'Loan Origination System' },
              { name: 'CRM', sub: 'Customer Relationship' },
              { name: 'Contact Center', sub: 'Voice & Chat Platform' },
              { name: 'KYC/IDV', sub: 'Identity Verification' },
            ].map((item, i) => (
              <div key={i} style={styles.systemBox}>
                <span style={styles.systemName}>{item.name.toUpperCase()}</span>
                <span style={styles.systemSub}>{item.sub}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Users */}
        <div style={styles.usersRow}>
          <div style={styles.usersLabel}>INTERNAL USERS</div>
          <div style={styles.usersList}>
            {['Agents', 'Underwriters', 'Compliance', 'Ops Managers'].map((user, i) => (
              <div key={i} style={styles.userBox}>{user.toUpperCase()}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Points */}
      <div style={styles.keyPoints}>
        <KeyPoint 
          title="INTEGRATION-FIRST" 
          text="Reads from and writes to existing systems without becoming a system of record"
        />
        <KeyPoint 
          title="COMPLIANCE BUILT-IN" 
          text="Audit trails, decision logs, and explainability are core platform features"
        />
        <KeyPoint 
          title="FEEDBACK LOOPS" 
          text="Outcomes flow back to improve models across origination, servicing, collections"
        />
        <KeyPoint 
          title="CONFIGURABLE" 
          text="Lenders control automation thresholds, flows, and guardrails"
        />
      </div>

      {/* Integrations Detail */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>INTEGRATION APPROACH</h2>
        <div style={styles.integrationGrid}>
          {[
            { 
              system: 'LOS', 
              read: ['Applications', 'Stipulations', 'Status'], 
              write: ['App stubs', 'Extracted fields', 'Decision rationales'],
              examples: 'API-capable platforms',
            },
            { 
              system: 'CONTACT CENTER', 
              read: ['Call recordings', 'Transcripts', 'Agent IDs'], 
              write: ['QA scores', 'Tags', 'Alerts'],
              examples: 'Voice & chat platforms',
            },
            { 
              system: 'DOCUMENT STORAGE', 
              read: ['Uploads', 'Existing docs'], 
              write: ['Classifications', 'Extracted data'],
              examples: 'Cloud or on-prem storage',
            },
          ].map((integration, i) => (
            <IntegrationCard key={i} {...integration} />
          ))}
        </div>
      </div>
    </div>
  )
}

// Sub-components
const KeyPoint: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div style={styles.keyPoint}>
    <span style={styles.keyPointTitle}>{title}</span>
    <span style={styles.keyPointText}>{text}</span>
  </div>
)

const IntegrationCard: React.FC<{ system: string; read: string[]; write: string[]; examples: string }> = ({ system, read, write, examples }) => (
  <div style={styles.integrationCard}>
    <div style={styles.integrationHeader}>
      <h3 style={styles.integrationTitle}>{system}</h3>
      <span style={styles.integrationExamples}>{examples}</span>
    </div>
    <div style={styles.integrationRow}>
      <div style={styles.integrationCol}>
        <span style={styles.integrationLabel}>READ</span>
        {read.map((r, i) => <span key={i} style={styles.integrationItem}>← {r}</span>)}
      </div>
      <div style={styles.integrationCol}>
        <span style={styles.integrationLabel}>WRITE</span>
        {write.map((w, i) => <span key={i} style={styles.integrationItem}>→ {w}</span>)}
      </div>
    </div>
  </div>
)

// Styles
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

  diagram: { 
    backgroundColor: '#FFFFFF', 
    border: '1px solid #0F0F0F',
    padding: 32, 
    marginBottom: 48,
  },
  
  layer: { marginBottom: 0 },
  layerLabel: { 
    fontSize: 10, 
    fontWeight: 700, 
    color: '#525252', 
    letterSpacing: '0.15em', 
    marginBottom: 16, 
    textAlign: 'center',
  },
  layerContent: { 
    display: 'flex', 
    justifyContent: 'center', 
    gap: 12, 
    flexWrap: 'wrap',
  },
  
  box: { 
    padding: '12px 16px', 
    backgroundColor: '#FFFFFF', 
    border: '1px solid #0F0F0F',
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.1em',
    color: '#0F0F0F',
  },

  arrow: { 
    textAlign: 'center', 
    fontSize: 24, 
    color: '#525252', 
    padding: '20px 0',
    fontWeight: 300,
  },

  salientLayer: { 
    backgroundColor: '#F5F5F5',
    border: '1px solid #0F0F0F',
    padding: 24,
    marginBottom: 0,
  },
  salientHeader: {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#0F0F0F',
    textAlign: 'center',
    marginBottom: 24,
  },
  moduleRow: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(4, 1fr)', 
    gap: 12, 
    marginBottom: 24,
  },
  module: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    padding: 16, 
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  moduleName: { 
    fontSize: 9, 
    fontWeight: 700, 
    letterSpacing: '0.1em',
    fontFamily: "'JetBrains Mono', monospace",
  },
  moduleDesc: { 
    fontSize: 10, 
    color: '#A3A3A3', 
    marginTop: 8,
  },

  platformServices: { 
    display: 'flex', 
    justifyContent: 'center', 
    gap: 8, 
    flexWrap: 'wrap', 
    marginBottom: 16,
  },
  serviceBox: { 
    padding: '8px 14px', 
    backgroundColor: '#FFFFFF', 
    border: '1px solid #E5E5E5',
    fontSize: 9, 
    fontWeight: 600, 
    color: '#525252',
    letterSpacing: '0.1em',
  },

  mlInfra: { 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 16, 
    flexWrap: 'wrap',
    padding: '12px 16px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E5E5E5',
  },
  mlLabel: { 
    fontSize: 10, 
    color: '#525252', 
    fontWeight: 600,
    fontFamily: "'JetBrains Mono', monospace",
  },
  mlItem: { 
    fontSize: 11, 
    color: '#0F0F0F',
  },

  systemBox: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    padding: '16px 20px', 
    backgroundColor: '#FFFFFF', 
    border: '1px solid #0F0F0F',
    textAlign: 'center',
  },
  systemName: { 
    fontSize: 11, 
    fontWeight: 700, 
    color: '#0F0F0F',
    letterSpacing: '0.1em',
  },
  systemSub: { 
    fontSize: 10, 
    color: '#525252', 
    marginTop: 4,
  },

  usersRow: { 
    marginTop: 32, 
    paddingTop: 32, 
    borderTop: '1px solid #E5E5E5',
    textAlign: 'center',
  },
  usersLabel: {
    fontSize: 10,
    fontWeight: 700,
    color: '#525252',
    letterSpacing: '0.15em',
    marginBottom: 16,
  },
  usersList: { 
    display: 'flex', 
    justifyContent: 'center', 
    gap: 12, 
    flexWrap: 'wrap',
  },
  userBox: { 
    padding: '10px 16px', 
    backgroundColor: '#F5F5F5', 
    fontSize: 10, 
    fontWeight: 600, 
    color: '#0F0F0F',
    letterSpacing: '0.1em',
    border: '1px solid #E5E5E5',
  },

  keyPoints: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
    gap: 24, 
    marginBottom: 48,
  },
  keyPoint: { 
    display: 'flex', 
    flexDirection: 'column',
    gap: 8,
    padding: 24, 
    border: '1px solid #E5E5E5',
  },
  keyPointTitle: { 
    fontSize: 11, 
    fontWeight: 700, 
    color: '#0F0F0F',
    letterSpacing: '0.1em',
  },
  keyPointText: { 
    fontSize: 13, 
    color: '#525252', 
    lineHeight: 1.5,
  },

  section: { 
    marginBottom: 48,
  },
  sectionTitle: { 
    margin: '0 0 24px', 
    fontSize: 13, 
    fontWeight: 700, 
    color: '#0F0F0F',
    letterSpacing: '0.15em',
  },
  integrationGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
    gap: 24,
  },
  integrationCard: { 
    padding: 24, 
    border: '1px solid #E5E5E5',
  },
  integrationHeader: {
    marginBottom: 20,
    paddingBottom: 16,
    borderBottom: '1px solid #E5E5E5',
  },
  integrationTitle: { 
    margin: 0, 
    fontSize: 12, 
    fontWeight: 700, 
    color: '#0F0F0F',
    letterSpacing: '0.1em',
  },
  integrationExamples: { 
    display: 'block', 
    fontSize: 11, 
    color: '#525252', 
    marginTop: 4,
    fontStyle: 'italic',
  },
  integrationRow: { 
    display: 'flex', 
    gap: 24,
  },
  integrationCol: { 
    flex: 1,
  },
  integrationLabel: { 
    display: 'block', 
    fontSize: 10, 
    fontWeight: 700, 
    color: '#525252', 
    marginBottom: 8,
    letterSpacing: '0.1em',
  },
  integrationItem: { 
    display: 'block', 
    fontSize: 12, 
    color: '#0F0F0F', 
    marginBottom: 6,
    fontFamily: "'JetBrains Mono', monospace",
  },
}

export default ArchitectureDiagram
