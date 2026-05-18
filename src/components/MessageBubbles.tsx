import type { ReactNode } from 'react'
import { Copy, ThumbsUp, ThumbsDown } from 'lucide-react'
import { CardRenderer } from './Cards'
import type { AssistantMessage } from '../types'

/** User message bubble — right-aligned */
export function UserMessageBubble({ content }: { content: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
      <div
        style={{
          background: 'rgba(93, 54, 255, 0.10)',
          borderRadius: '8px 8px 0px 8px',
          padding: '10px 16px',
          maxWidth: '72%',
          fontFamily: '"72", Inter, sans-serif',
          fontSize: '14px',
          lineHeight: '21px',
          color: '#1D2D3E',
          fontWeight: 400,
        }}
      >
        {content}
      </div>
    </div>
  )
}

/** Assistant rich message — left-aligned, card grid */
interface AssistantRichMessageProps {
  message: AssistantMessage
  onSuggestedReply?: (reply: string) => void
  isLatest?: boolean
  recommendationRefs?: Map<string, HTMLDivElement | null>
  expandedRecommendations?: Set<string>
}

export function AssistantRichMessage({
  message,
  onSuggestedReply,
  isLatest,
  recommendationRefs,
  expandedRecommendations,
}: AssistantRichMessageProps) {
  return (
    <div style={{ marginBottom: '24px', maxWidth: '100%' }}>
      {/* Intro text */}
      {message.intro && (
        <div
          className="joule-bubble"
          style={{
            display: 'inline-block',
            padding: '10px 16px',
            marginBottom: '12px',
            maxWidth: '88%',
            fontFamily: '"72", Inter, sans-serif',
            fontSize: '14px',
            lineHeight: '21px',
            color: '#1D2D3E',
            fontWeight: 400,
          }}
        >
          {message.intro}
        </div>
      )}

      {/* Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '10px',
          marginBottom: message.closing ? '12px' : '0',
        }}
      >
        {message.cards.map((card, i) => {
          const fullWidth = card.type === 'navButtons' || card.type === 'recommendation' || card.type === 'documentList' || card.type === 'documentUploadPrompt' || card.type === 'chartImage' || card.type === 'textBlock'
          const cardKey = card.type === 'recommendation' ? card.label : undefined
          return (
            <div
              key={i}
              style={fullWidth ? { gridColumn: '1 / -1' } : undefined}
            >
              <CardRenderer
                card={card}
                onAction={onSuggestedReply}
                recommendationRef={cardKey && recommendationRefs
                  ? (el) => { recommendationRefs.set(cardKey, el) }
                  : undefined
                }
                forceExpanded={cardKey && expandedRecommendations
                  ? expandedRecommendations.has(cardKey)
                  : undefined
                }
              />
            </div>
          )
        })}
      </div>

      {/* Closing text */}
      {message.closing && (
        <div
          className="joule-bubble"
          style={{
            display: 'inline-block',
            padding: '10px 16px',
            marginTop: '4px',
            maxWidth: '88%',
            fontFamily: '"72", Inter, sans-serif',
            fontSize: '14px',
            lineHeight: '21px',
            color: '#1D2D3E',
            fontWeight: 400,
          }}
        >
          {message.closing}
        </div>
      )}

      {/* Action row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2px', marginTop: '8px' }}>
        <ActionBtn aria-label="Copy response"><Copy size={14} strokeWidth={1.8} /></ActionBtn>
        <ActionBtn aria-label="Like response"><ThumbsUp size={14} strokeWidth={1.8} /></ActionBtn>
        <ActionBtn aria-label="Dislike response"><ThumbsDown size={14} strokeWidth={1.8} /></ActionBtn>
      </div>
    </div>
  )
}

function ActionBtn({ children, 'aria-label': ariaLabel }: { children: ReactNode; 'aria-label': string }) {
  return (
    <button
      aria-label={ariaLabel}
      style={{
        width: '28px',
        height: '28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '8px',
        border: 'none',
        background: 'transparent',
        color: '#556B81',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(93,54,255,0.08)'; e.currentTarget.style.color = '#5D36FF' }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#556B81' }}
    >
      {children}
    </button>
  )
}
