import React, { useState } from 'react'
import { ApplicationStatusView } from './components/ApplicationStatus'
import { UnderwriterCopilotPanel } from './components/UnderwriterCopilot'
import { ExecSummary } from './components/ExecSummary'
import { RoadmapView } from './components/RoadmapView'
import { CompetitivePosition } from './components/CompetitivePosition'
import { RiskRegister } from './components/RiskRegister'
import { ArchitectureDiagram } from './components/ArchitectureDiagram'
import { BorrowerJourney } from './components/BorrowerJourney'
import { QADashboard } from './components/QADashboard'

type ViewCategory = 'strategy' | 'prototypes'
type StrategyView = 'exec' | 'journey' | 'roadmap' | 'competitive' | 'risks' | 'architecture'
type PrototypeView = 'borrower' | 'underwriter' | 'qa'

export default function App() {
  const [category, setCategory] = useState<ViewCategory>('strategy')
  const [strategyView, setStrategyView] = useState<StrategyView>('exec')
  const [prototypeView, setPrototypeView] = useState<PrototypeView>('borrower')

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logo}>
            <span style={styles.logoMark}>S</span>
            <div style={styles.logoText}>
              <span style={styles.logoName}>SALIENT</span>
              <span style={styles.logoTag}>ORIGINATION_AI</span>
            </div>
          </div>
          <span style={styles.badge}>INTERACTIVE DECK</span>
        </div>
      </header>

      {/* Category Tabs */}
      <nav style={styles.categoryNav}>
        <div style={styles.categoryTabs}>
          <button
            style={{ 
              ...styles.categoryTab, 
              ...(category === 'strategy' ? styles.categoryTabActive : {}) 
            }}
            onClick={() => setCategory('strategy')}
          >
            STRATEGY
          </button>
          <button
            style={{ 
              ...styles.categoryTab, 
              ...(category === 'prototypes' ? styles.categoryTabActive : {}) 
            }}
            onClick={() => setCategory('prototypes')}
          >
            PROTOTYPES
          </button>
        </div>
      </nav>

      {/* Sub-navigation */}
      <div style={styles.subNavWrapper}>
        {category === 'strategy' && (
          <nav style={styles.subNav}>
            {[
              { key: 'exec', label: 'SUMMARY' },
              { key: 'journey', label: 'JOURNEY' },
              { key: 'roadmap', label: 'ROADMAP' },
              { key: 'architecture', label: 'ARCHITECTURE' },
              { key: 'competitive', label: 'COMPETITIVE' },
              { key: 'risks', label: 'RISKS' },
            ].map(item => (
              <button
                key={item.key}
                style={{ 
                  ...styles.subNavButton, 
                  ...(strategyView === item.key ? styles.subNavButtonActive : {}) 
                }}
                onClick={() => setStrategyView(item.key as StrategyView)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {category === 'prototypes' && (
          <nav style={styles.subNav}>
            <button
              style={{ 
                ...styles.subNavButton, 
                ...(prototypeView === 'borrower' ? styles.subNavButtonActive : {}) 
              }}
              onClick={() => setPrototypeView('borrower')}
            >
              BORROWER VIEW
            </button>
            <button
              style={{ 
                ...styles.subNavButton, 
                ...(prototypeView === 'underwriter' ? styles.subNavButtonActive : {}) 
              }}
              onClick={() => setPrototypeView('underwriter')}
            >
              UNDERWRITER COPILOT
            </button>
            <button
              style={{ 
                ...styles.subNavButton, 
                ...(prototypeView === 'qa' ? styles.subNavButtonActive : {}) 
              }}
              onClick={() => setPrototypeView('qa')}
            >
              QA DASHBOARD
            </button>
          </nav>
        )}
      </div>

      {/* Content */}
      <main style={styles.main}>
        {category === 'strategy' && (
          <>
            {strategyView === 'exec' && <ExecSummary />}
            {strategyView === 'journey' && <BorrowerJourney />}
            {strategyView === 'roadmap' && <RoadmapView />}
            {strategyView === 'architecture' && <ArchitectureDiagram />}
            {strategyView === 'competitive' && <CompetitivePosition />}
            {strategyView === 'risks' && <RiskRegister />}
          </>
        )}
        {category === 'prototypes' && (
          <>
            {prototypeView === 'borrower' && <BorrowerDemo />}
            {prototypeView === 'underwriter' && <UnderwriterDemo />}
            {prototypeView === 'qa' && <QADashboardDemo />}
          </>
        )}
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <span>SALIENT</span>
        <span style={styles.footerDivider}>|</span>
        <span style={styles.footerMono}>ORIGINATION_AI_v1.0</span>
      </footer>
    </div>
  )
}

// =============================================================================
// PROTOTYPE DEMOS
// =============================================================================

function BorrowerDemo() {
  const [demoState, setDemoState] = useState<'status' | 'chat'>('status')
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'assistant', text: string}[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [inputValue, setInputValue] = useState('')

  const sampleProps = {
    application: {
      id: 'APP-2025-03847',
      status: 'documents_pending' as const,
      loanProduct: 'Personal Loan',
      requestedAmount: 15000,
      submittedAt: '2025-03-10T14:30:00Z',
      estimatedDecisionDate: '2025-03-17T00:00:00Z',
    },
    stipulations: [
      { id: 'stip_1', name: 'Proof of Income', friendlyDescription: 'Your last two paystubs or a recent W-2', status: 'pending' as const, dueDate: '2025-03-14T00:00:00Z' },
      { id: 'stip_2', name: 'Government ID', friendlyDescription: "Driver's license or passport", status: 'verified' as const },
      { id: 'stip_3', name: 'Bank Statement', friendlyDescription: 'Most recent monthly statement', status: 'received' as const },
    ],
    nextAction: {
      type: 'upload_document' as const,
      title: 'Upload Your Paystubs',
      description: "We need your last two paystubs to verify your income. You can upload photos – just make sure all the text is readable.",
      ctaLabel: 'Upload Documents',
      ctaUrl: '#upload',
    },
    contactOptions: [
      { channel: 'chat' as const, label: 'Chat', value: 'chat', available: true },
      { channel: 'phone' as const, label: 'Call', value: '1-800-555-0123', available: true },
      { channel: 'email' as const, label: 'Email', value: 'support@lender.com', available: true },
    ],
  }

  const simulateAssistantResponse = (userMessage: string) => {
    setIsTyping(true)
    
    const responses: Record<string, string> = {
      'default': "Based on your application, you're making good progress. One document remains pending: proof of income. Is there anything specific you'd like me to clarify?",
      'income': "For proof of income, we accept paystubs from the last 30 days, W-2 forms from the past year, or tax returns. Your last two paystubs would be the quickest option.",
      'status': "Your application is in 'Documents Pending' status. We've verified your ID and received your bank statement. Once you upload proof of income, we can proceed to review.",
      'how long': "Once you upload your proof of income, review typically takes 2-3 business days. Funding occurs within 24-48 hours after approval.",
    }

    let response = responses.default
    const lowerMessage = userMessage.toLowerCase()
    if (lowerMessage.includes('income') || lowerMessage.includes('paystub')) {
      response = responses.income
    } else if (lowerMessage.includes('status') || lowerMessage.includes('where') || lowerMessage.includes('progress')) {
      response = responses.status
    } else if (lowerMessage.includes('how long') || lowerMessage.includes('time') || lowerMessage.includes('when')) {
      response = responses['how long']
    }

    setTimeout(() => {
      setChatMessages(prev => [...prev, { role: 'assistant', text: response }])
      setIsTyping(false)
    }, 1000)
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return
    setChatMessages(prev => [...prev, { role: 'user', text: inputValue }])
    simulateAssistantResponse(inputValue)
    setInputValue('')
  }

  return (
    <div style={demoStyles.container}>
      <div style={demoStyles.demoHeader}>
        <span style={demoStyles.label}>BORROWER_EXPERIENCE</span>
        <div style={demoStyles.toggleGroup}>
          <button
            style={{ ...demoStyles.toggleButton, ...(demoState === 'status' ? demoStyles.toggleButtonActive : {}) }}
            onClick={() => setDemoState('status')}
          >
            STATUS
          </button>
          <button
            style={{ ...demoStyles.toggleButton, ...(demoState === 'chat' ? demoStyles.toggleButtonActive : {}) }}
            onClick={() => setDemoState('chat')}
          >
            ASSISTANT
          </button>
        </div>
      </div>

      {demoState === 'status' ? (
        <ApplicationStatusView {...sampleProps} />
      ) : (
        <div style={demoStyles.chatContainer}>
          <div style={demoStyles.chatHeader}>
            <span style={demoStyles.chatTitle}>SALIENT ASSISTANT</span>
            <span style={demoStyles.chatStatus}>ONLINE</span>
          </div>
          
          <div style={demoStyles.chatMessages}>
            <div style={demoStyles.assistantMessage}>
              <span style={demoStyles.messageLabel}>ASSISTANT</span>
              <div style={demoStyles.messageBubble}>
                Hello. I'm here to assist with your loan application. You can ask about your status, required documents, or timeline.
              </div>
            </div>
            
            {chatMessages.map((msg, i) => (
              <div key={i} style={msg.role === 'user' ? demoStyles.userMessage : demoStyles.assistantMessage}>
                <span style={demoStyles.messageLabel}>{msg.role === 'user' ? 'YOU' : 'ASSISTANT'}</span>
                <div style={msg.role === 'user' ? demoStyles.userBubble : demoStyles.messageBubble}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div style={demoStyles.assistantMessage}>
                <span style={demoStyles.messageLabel}>ASSISTANT</span>
                <div style={demoStyles.typingIndicator}>...</div>
              </div>
            )}
          </div>
          
          <div style={demoStyles.chatInput}>
            <input
              type="text"
              placeholder="Type your question..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              style={demoStyles.input}
            />
            <button onClick={handleSendMessage} style={demoStyles.sendButton}>
              SEND
            </button>
          </div>
          
          <div style={demoStyles.quickActions}>
            {['What documents do I need?', "What's my status?", 'How long will this take?'].map((q, i) => (
              <button
                key={i}
                style={demoStyles.quickAction}
                onClick={() => {
                  setChatMessages(prev => [...prev, { role: 'user', text: q }])
                  simulateAssistantResponse(q)
                }}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function UnderwriterDemo() {
  const sampleProps = {
    applicationId: 'APP-2025-03847',
    summary: {
      oneLiner: 'W2 employee, $75K income, clean bureau, requesting $15K personal loan for debt consolidation',
      narrative: 'Maria Chen is a 34-year-old marketing manager at ACME Corp with 3 years tenure. She\'s requesting $15,000 to consolidate credit card debt. Income verified via paystubs at $6,250/mo gross. DTI would be 28% post-funding. Credit score 720 with no delinquencies. One minor inconsistency flagged: stated income slightly higher than documented.',
      confidence: 0.87,
      generatedAt: new Date().toISOString(),
    },
    riskFlags: [
      { id: 'rf_1', type: 'Income Verification', severity: 'medium' as const, title: 'Stated vs. documented income variance', description: 'Borrower stated $78,000 annual income; paystubs show $75,000 ($6,250 × 12).', recommendation: 'Confirm with borrower if bonus/commission expected. Consider using documented figure.' },
      { id: 'rf_2', type: 'Credit Utilization', severity: 'low' as const, title: 'High credit utilization', description: 'Current utilization at 67% across 3 cards. Will drop to ~15% if loan used as stated.', recommendation: 'Loan purpose aligns with improving credit profile.' },
    ],
    keyFacts: [
      { category: 'Income', label: 'Annual Income', value: '$75,000', source: 'Paystub', confidence: 0.95, verified: true },
      { category: 'Income', label: 'Employer', value: 'ACME Corp', source: 'Paystub', confidence: 0.98, verified: true },
      { category: 'Income', label: 'Tenure', value: '3 years', source: 'Stated', confidence: 0.7, verified: false },
      { category: 'Credit', label: 'FICO Score', value: '720', source: 'Bureau', confidence: 1.0, verified: true },
      { category: 'Credit', label: 'Delinquencies', value: 'None', source: 'Bureau', confidence: 1.0, verified: true },
      { category: 'Credit', label: 'Current DTI', value: '35%', source: 'Calculated', confidence: 0.9, verified: true },
      { category: 'Loan', label: 'Post-Funding DTI', value: '28%', source: 'Calculated', confidence: 0.88, verified: false },
    ],
    suggestedConditions: ['Use documented income ($75,000) for underwriting', 'Verify employment with verbal VOE', 'Confirm debt payoff intent with signed letter'],
    relatedInteractions: [
      { id: 'int_1', channel: 'voice', date: 'Mar 10, 2:15 PM', summary: 'Initial inquiry call – asked about rates and process', hasQAFlags: false },
      { id: 'int_2', channel: 'chat', date: 'Mar 11, 9:30 AM', summary: 'Asked how to report side income; assisted with paystub upload', hasQAFlags: false },
    ],
    qaFindings: [],
  }

  return (
    <div style={demoStyles.container}>
      <div style={demoStyles.demoHeader}>
        <span style={demoStyles.label}>UNDERWRITER_COPILOT</span>
        <span style={demoStyles.contextBadge}>LOS SIDEBAR</span>
      </div>
      <UnderwriterCopilotPanel {...sampleProps} />
    </div>
  )
}

function QADashboardDemo() {
  return (
    <div style={{ ...demoStyles.container, maxWidth: 900 }}>
      <div style={demoStyles.demoHeader}>
        <span style={demoStyles.label}>QA_ENGINE</span>
        <span style={demoStyles.contextBadge}>COMPLIANCE DASHBOARD</span>
      </div>
      <QADashboard />
    </div>
  )
}

// =============================================================================
// STYLES
// =============================================================================

const styles: Record<string, React.CSSProperties> = {
  container: { 
    minHeight: '100vh', 
    display: 'flex', 
    flexDirection: 'column', 
    fontFamily: "'Inter', sans-serif", 
    color: '#0F0F0F',
    backgroundColor: '#FFFFFF',
  },
  
  header: { 
    borderBottom: '1px solid #0F0F0F',
  },
  headerInner: {
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '20px 40px',
    maxWidth: 1400,
    margin: '0 auto',
  },
  logo: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: 16,
  },
  logoMark: {
    width: 48,
    height: 48,
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 24,
    fontWeight: 900,
  },
  logoText: {
    display: 'flex',
    flexDirection: 'column',
  },
  logoName: { 
    fontSize: 20, 
    fontWeight: 900, 
    letterSpacing: '0.1em',
  },
  logoTag: { 
    fontSize: 11, 
    color: '#525252', 
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: '0.05em',
  },
  badge: { 
    padding: '8px 16px', 
    backgroundColor: '#F5F5F5', 
    color: '#525252', 
    fontSize: 11, 
    fontWeight: 600, 
    letterSpacing: '0.1em',
    border: '1px solid #E5E5E5',
  },
  
  categoryNav: { 
    borderBottom: '1px solid #E5E5E5',
    backgroundColor: '#FFFFFF',
  },
  categoryTabs: {
    display: 'flex',
    justifyContent: 'center',
    gap: 0,
  },
  categoryTab: { 
    padding: '20px 48px', 
    backgroundColor: 'transparent', 
    border: 'none', 
    borderBottom: '2px solid transparent',
    color: '#525252', 
    fontSize: 13, 
    fontWeight: 600, 
    letterSpacing: '0.15em',
    cursor: 'pointer',
  },
  categoryTabActive: { 
    color: '#0F0F0F',
    borderBottomColor: '#0F0F0F',
  },
  
  subNavWrapper: {
    borderBottom: '1px solid #E5E5E5',
    backgroundColor: '#F5F5F5',
  },
  subNav: { 
    display: 'flex', 
    justifyContent: 'center', 
    gap: 0,
  },
  subNavButton: { 
    padding: '14px 24px', 
    backgroundColor: 'transparent', 
    border: 'none',
    color: '#525252', 
    fontSize: 11, 
    fontWeight: 600, 
    letterSpacing: '0.1em',
    cursor: 'pointer',
  },
  subNavButtonActive: { 
    backgroundColor: '#FFFFFF',
    color: '#0F0F0F',
    boxShadow: 'inset 0 -2px 0 #0F0F0F',
  },
  
  main: { 
    flex: 1, 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'flex-start', 
    padding: '48px 24px', 
    backgroundColor: '#FFFFFF',
  },
  
  footer: { 
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: '24px 40px',
    borderTop: '1px solid #E5E5E5',
    color: '#525252', 
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.1em',
  },
  footerDivider: {
    color: '#E5E5E5',
  },
  footerMono: {
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: '0.05em',
  },
}

const demoStyles: Record<string, React.CSSProperties> = {
  container: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    gap: 24,
    width: '100%',
    maxWidth: 480,
  },
  demoHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    flexWrap: 'wrap',
    gap: 16,
  },
  label: { 
    fontSize: 11, 
    fontWeight: 600, 
    color: '#525252',
    letterSpacing: '0.1em',
    fontFamily: "'JetBrains Mono', monospace",
  },
  toggleGroup: {
    display: 'flex',
    border: '1px solid #0F0F0F',
  },
  toggleButton: {
    padding: '10px 20px',
    backgroundColor: '#FFFFFF',
    border: 'none',
    color: '#525252',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.1em',
    cursor: 'pointer',
  },
  toggleButtonActive: {
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
  },
  contextBadge: {
    padding: '6px 12px',
    backgroundColor: '#F5F5F5',
    color: '#525252',
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.1em',
    border: '1px solid #E5E5E5',
  },
  
  // Chat styles
  chatContainer: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: '#FFFFFF',
    border: '1px solid #0F0F0F',
  },
  chatHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px',
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
  },
  chatTitle: {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: '0.1em',
  },
  chatStatus: {
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.1em',
    color: '#A3A3A3',
  },
  chatMessages: {
    padding: 20,
    minHeight: 280,
    maxHeight: 360,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    backgroundColor: '#F5F5F5',
  },
  assistantMessage: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    alignItems: 'flex-start',
  },
  userMessage: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    alignItems: 'flex-end',
  },
  messageLabel: {
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#525252',
  },
  messageBubble: {
    maxWidth: '85%',
    padding: '14px 16px',
    backgroundColor: '#FFFFFF',
    color: '#0F0F0F',
    fontSize: 14,
    lineHeight: 1.6,
    border: '1px solid #E5E5E5',
  },
  userBubble: {
    maxWidth: '85%',
    padding: '14px 16px',
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 1.6,
  },
  typingIndicator: {
    padding: '14px 16px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E5E5E5',
    fontSize: 14,
    color: '#525252',
    letterSpacing: '0.2em',
  },
  chatInput: {
    display: 'flex',
    borderTop: '1px solid #E5E5E5',
  },
  input: {
    flex: 1,
    padding: '16px 20px',
    border: 'none',
    fontSize: 14,
    outline: 'none',
    backgroundColor: '#FFFFFF',
  },
  sendButton: {
    padding: '16px 24px',
    backgroundColor: '#0F0F0F',
    color: '#FFFFFF',
    border: 'none',
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.1em',
    cursor: 'pointer',
  },
  quickActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    padding: '16px 20px',
    borderTop: '1px solid #E5E5E5',
    backgroundColor: '#FFFFFF',
  },
  quickAction: {
    padding: '8px 14px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E5E5E5',
    fontSize: 12,
    color: '#525252',
    cursor: 'pointer',
  },
}
