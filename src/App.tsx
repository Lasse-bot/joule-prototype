import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { EmptyStateView } from './components/EmptyStateView'
import { ChatView } from './components/ChatView'
import { CONVERSATIONS, SCT_CONVERSATION_SCRIPT, REDIRECT_REPLY, NO_THANKS_REPLY } from './mockData'
import type { Conversation, Message, CardData } from './types'

const REC_LABELS: Record<string, string> = {
  rec1: 'Build structural Unit',
  rec2: 'AI Agents as a Product',
  rec3: 'Occupy Foothold Market',
  rec4: 'Disrupt your Business Model',
}

const REC_TEXTS: Record<string, { heading: string; body: string }> = {
  rec1: {
    heading: 'Recommendation 1: Found the Christensen Unit — Now',
    body: `What Christensen demands
Christensen and Raynor (2013) are unequivocal: incumbents seeking to counter disruption from below must not integrate the response into their main organization. Why? Because the main organization is structurally optimized for the high-end customer — in resource allocation, incentives, processes, and culture. A disruptive unit competing in the same resource pool will systematically lose — not out of malicious intent, but due to rational prioritization.

The concrete recommendation
SAP should establish a fully autonomous business unit "SAP Sustainability Agents" (or "SAP Green AI") — with the following characteristics:

• Separate P&L: No revenue pressure from the SCT installation base
• Own pricing model: Outcome-based / pay-per-report instead of active-user blocks
• No S/4HANA prerequisite: Explicitly accessible for non-SAP customers via BTP
• Own go-to-market: Direct sales to CSOs and CFOs in the mid-market, not through SAP enterprise sales
• Own tech stack: Built on Joule Studio 2.0, but without legacy SCT architecture

The pattern is not new: AWS was separated from Amazon in this way, Kindle from Amazon's book business in the same manner. SAP itself executed the shift to the cloud with RISE with SAP through a separate movement.`,
  },
  rec2: {
    heading: 'Recommendation 2: AI Agents as a Product, Not as a Feature',
    body: `The structural misunderstanding
SAP's five Sustainability AI Agents (Sapphire 2026) deliver impressive numbers: 50%+ reduction in compliance review hours, 80% less manual GHS effort, scenario simulations in 20 minutes. That is real value. But: these agents are implemented as features within SCT — not as standalone products. This is the classic Christensen mistake: embedding disruptive technology into a sustaining product neutralizes its value.

The concrete recommendation
SAP should market the Regulatory Readiness Agent and the Carbon Footprint Simulation Agent as standalone, independently deployable SaaS products — with their own onboarding, their own documentation, and their own pricing. Customers who cannot or do not want to purchase the full SCT license must still be able to gain access. The €100 million ecosystem fund should explicitly incentivize partners to deploy these agents outside the SAP installation base context — in combination with Workday HR data, Salesforce customer data, or other non-SAP sources.`,
  },
  rec3: {
    heading: 'Recommendation 3: Actively Occupy the Foothold Market — Before Sweep Does',
    body: `The Christensen Timing Problem
Christensen's research shows: disruptors do not win through technical superiority, but through early foothold occupation in over-served segments. Sweep already has customers in the mid-market (500–5,000 employees) without an SAP stack. Every week SAP waits, Sweep deepens its moat — through references, integrations, and customer loyalty.

The concrete recommendation
SAP should introduce an "SCT Starter" package by Q4 2026:

• Price: ~€500/month (flat, no user blocks)
• Scope: CSRD initial reporting, Scope 1+2, EU Taxonomy screening
• Prerequisite: No S/4HANA — only a BTP account
• Onboarding: <2 weeks via pre-configured ESRS templates
• Upsell path: Clearly defined transition to SCT Full from 1,000+ employees or Scope 3 requirements

The SAP Knowledge Graph (announced at Sapphire 2026) is the technical enabler: it allows context-aware AI outputs without full ERP integration — the first real opportunity to deliver SCT core value outside the installation base.`,
  },
  rec4: {
    heading: 'Recommendation 4: Disrupt the Business Model Before Others Do',
    body: `From License to Outcome
Christensen shows: disruptions change not just the product, but the business model. Sweep and Watershed already partially sell outcome-based (per report, per supplier, per tCO₂). SAP's active-user model is fair for large enterprises, but is a purchase barrier for the mid-market.

The concrete recommendation
SAP should introduce a "Pay-per-Outcome" pilot program for Sustainability Agents:

• Price: e.g. €50 per generated CSRD report draft, €10 per Scope 3 supplier query
• Target audience: Companies with seasonal reporting needs (1x/year CSRD) without continuous SCT usage
• Strategic purpose: Open up a new entry segment, collect data on non-SAP usage behavior

With Joule Studio 2.0 (free until end of 2026), SAP has already taken the first step in this direction — but for end customers, not just for partners.`,
  },
}

export default function App() {
  const [activeId, setActiveId] = useState<string>('new')
  const [conversations] = useState<Conversation[]>(CONVERSATIONS)
  const [showWelcome, setShowWelcome] = useState(true)
  const [sctTurn, setSctTurn] = useState<number>(1)
  const [sctMessages, setSctMessages] = useState<Message[]>([])
  const [seenRecs, setSeenRecs] = useState<Set<string>>(new Set())

  const activeConversation = conversations.find((c) => c.id === activeId)

  function handleWelcomeSubmit() {
    const turn = SCT_CONVERSATION_SCRIPT[0]
    setSctMessages([
      { id: 'u-0', role: 'user', content: turn.user },
      { ...turn.assistant, id: 'a-0' },
    ])
    setSctTurn(1)
    setActiveId('sct')
    setShowWelcome(false)
  }

  function makeRecButtons(exclude: Set<string>): CardData | null {
    const remaining = Object.entries(REC_LABELS)
      .filter(([action]) => !exclude.has(action))
      .map(([action, label]) => ({ label, action }))
    if (remaining.length === 0) return null
    return {
      type: 'navButtons',
      introText: 'Explore another recommendation:',
      buttons: remaining,
    }
  }

  function handleSuggestedReply(action: string) {
    if (action === 'disruption' || action === 'recommendations') {
      const turn = SCT_CONVERSATION_SCRIPT[sctTurn]
      if (!turn) return
      const userMsg: Message = { id: 'u-' + sctTurn, role: 'user', content: turn.user }
      const assistantMsg: Message = { ...turn.assistant, id: 'a-' + sctTurn }
      setSctMessages((prev) => [...prev, userMsg, assistantMsg])
      setSctTurn((prev) => prev + 1)
    } else if (action in REC_LABELS) {
      const nextSeen = new Set([...seenRecs, action])
      setSeenRecs(nextSeen)
      const { heading, body } = REC_TEXTS[action]
      const textCard: CardData = { type: 'textBlock', heading, body }
      const navCard = makeRecButtons(nextSeen)
      const cards: CardData[] = navCard ? [textCard, navCard] : [textCard]
      const userMsg: Message = { id: 'u-' + action + '-' + Date.now(), role: 'user', content: REC_LABELS[action] }
      const assistantMsg: Message = { id: 'a-' + action + '-' + Date.now(), role: 'assistant', cards }
      setSctMessages((prev) => [...prev, userMsg, assistantMsg])
    } else if (action === 'noRecommendations') {
      const userMsg: Message = { id: 'u-no-' + Date.now(), role: 'user', content: 'No, thanks' }
      const replyMsg: Message = { id: 'a-no-' + Date.now(), role: 'assistant', intro: NO_THANKS_REPLY, cards: [] }
      setSctMessages((prev) => [...prev, userMsg, replyMsg])
    } else {
      const userMsg: Message = { id: 'u-redir-' + Date.now(), role: 'user', content: action }
      const redirectMsg: Message = { id: 'a-redir-' + Date.now(), role: 'assistant', intro: REDIRECT_REPLY, cards: [] }
      setSctMessages((prev) => [...prev, userMsg, redirectMsg])
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        width: '100vw',
        background: '#F7F7F7',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          overflow: 'hidden',
          background: '#FFFFFF',
          boxShadow: '0px 0px 2px rgba(91, 115, 139, 0.16), 0px 32px 64px rgba(91, 115, 139, 0.16)',
          borderRadius: '16px',
          width: 'calc(100vw - 48px)',
          height: 'calc(100vh - 48px)',
          maxWidth: '1600px',
          maxHeight: '900px',
        }}
      >
        <Sidebar
          conversations={conversations}
          activeId={activeId}
          onSelect={(id) => setActiveId(id)}
        />

        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
          {showWelcome ? (
            <EmptyStateView onSubmit={handleWelcomeSubmit} />
          ) : (
            <ChatView
              title={activeConversation?.title ?? 'Sustainability Control Tower Roadmap'}
              messages={sctMessages}
              onSuggestedReply={handleSuggestedReply}
            />
          )}
        </main>
      </div>
    </div>
  )
}
