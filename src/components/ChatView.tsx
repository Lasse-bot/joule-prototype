import { useRef, useEffect, useState, useCallback } from 'react'
import { TopGradientBar } from './TopGradientBar'
import { UserMessageBubble, AssistantRichMessage } from './MessageBubbles'
import { DateSeparator } from './DateSeparator'
import type { Message, AssistantMessage, CardData } from '../types'

interface ChatViewProps {
  title: string
  messages: Message[]
  onSuggestedReply: (reply: string) => void
}

interface Chip {
  label: string
  action: string
  type: 'navButton' | 'recommendation'
}

function extractChips(messages: Message[]): Chip[] {
  const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant') as AssistantMessage | undefined
  if (!lastAssistant) return []

  // Rule 1: navButtons card → use button labels/actions
  const navCard = lastAssistant.cards.find((c: CardData) => c.type === 'navButtons')
  if (navCard && navCard.type === 'navButtons') {
    return navCard.buttons.map((btn) => ({ label: btn.label, action: btn.action, type: 'navButton' as const }))
  }

  // Rule 2: recommendation cards → use their labels
  const recCards = lastAssistant.cards.filter((c: CardData) => c.type === 'recommendation')
  if (recCards.length > 0) {
    return recCards.map((c) => {
      if (c.type === 'recommendation') {
        return { label: c.label, action: c.label, type: 'recommendation' as const }
      }
      return null
    }).filter(Boolean) as Chip[]
  }

  return []
}

export function ChatView({ title, messages, onSuggestedReply }: ChatViewProps) {
  const bottomRef = useRef<HTMLDivElement>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const [selectedChip, setSelectedChip] = useState<string | null>(null)
  // Map from recommendation label → DOM ref of the card element
  const recommendationRefs = useRef<Map<string, HTMLDivElement | null>>(new Map())
  // Set of recommendation labels that are force-expanded
  const [expandedRecommendations, setExpandedRecommendations] = useState<Set<string>>(new Set())

  const chips = extractChips(messages)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    // Clear selection and reset expanded recs when messages change
    setSelectedChip(null)
  }, [messages])

  const handleChipClick = useCallback((chip: Chip) => {
    if (selectedChip) return // debounce double-clicks
    setSelectedChip(chip.action)

    if (chip.type === 'recommendation') {
      // Scroll to the card and expand it
      const el = recommendationRefs.current.get(chip.action)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      setExpandedRecommendations((prev) => {
        const next = new Set(prev)
        next.add(chip.action)
        return next
      })
      // Reset chip selection after brief visual feedback
      setTimeout(() => setSelectedChip(null), 300)
    } else {
      // navButton: 300ms selected state → fire action → chips will clear via messages update
      setTimeout(() => {
        onSuggestedReply(chip.action)
      }, 300)
    }
  }, [selectedChip, onSuggestedReply])

  return (
    <div className="flex flex-col h-full">
      <TopGradientBar title={title} />

      {/* Scrollable chat area */}
      <div
        ref={scrollAreaRef}
        className="flex-1 overflow-y-auto scrollbar-thin"
        style={{ background: '#FFFFFF', padding: '0 24px' }}
      >
        <DateSeparator label="Today" />

        <div style={{ maxWidth: '860px', margin: '0 auto', paddingBottom: '16px' }}>
          {messages.map((msg, idx) => {
            const isLatest = idx === messages.length - 1

            if (msg.role === 'user') {
              return <UserMessageBubble key={msg.id} content={msg.content} />
            }

            return (
              <AssistantRichMessage
                key={msg.id}
                message={msg}
                isLatest={isLatest}
                onSuggestedReply={onSuggestedReply}
                recommendationRefs={recommendationRefs.current}
                expandedRecommendations={expandedRecommendations}
              />
            )
          })}
        </div>

        <div ref={bottomRef} />
      </div>

      {/* Composer area: suggestion chips + static input */}
      <div
        style={{
          background: '#FFFFFF',
          padding: '12px 24px 12px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flexShrink: 0,
        }}
      >
        {/* Static composer bar — always visible, never interactive */}
        <div
          style={{
            width: '100%',
            maxWidth: '860px',
            background: '#FFFFFF',
            border: '2px solid #D9D9D9',
            borderRadius: '20px',
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            opacity: 0.5,
            cursor: 'not-allowed',
          }}
        >
          <span
            style={{
              flex: 1,
              fontFamily: '"72", Inter, sans-serif',
              fontSize: '14px',
              color: '#8A9BAE',
              lineHeight: '20px',
              userSelect: 'none',
            }}
          >
            Message Joule...
          </span>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '24px',
              background: '#D9D9D9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M2 2L14 8L2 14V9L10 8L2 7V2Z" fill="white" fillRule="evenodd" />
            </svg>
          </div>
        </div>
        <p
          style={{
            marginTop: '6px',
            fontFamily: '"72", Inter, sans-serif',
            fontSize: '11px',
            lineHeight: '12px',
            color: '#32363A',
            textAlign: 'center',
          }}
        >
          Joule uses AI. Verify results.
        </p>
      </div>
    </div>
  )
}
