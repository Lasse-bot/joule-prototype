import React, { useState, forwardRef } from 'react'
import { FileText, ExternalLink, ChevronDown, ChevronUp, Upload, Link, X } from 'lucide-react'
import type {
  CardData,
  DocumentListCard,
  DocumentUploadPromptCard,
  ChartImageCard,
  NavButtonSetCard,
  RecommendationButtonCard,
  TextBlockCard,
} from '../types'

// ── Document List Card ───────────────────────────────────────────

function DocumentListCardView({
  card,
  onSelect,
}: {
  card: DocumentListCard
  onSelect?: (action: string) => void
}) {
  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid #E8E8EA',
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <p
        style={{
          margin: 0,
          fontFamily: '"72", Inter, sans-serif',
          fontSize: '13px',
          color: '#556B81',
          lineHeight: '18px',
        }}
      >
        {card.promptText}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {card.documents.map((doc, i) => {
          const inner = (
            <>
              <FileText size={14} strokeWidth={1.8} color="#5D36FF" style={{ flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: '"72", Inter, sans-serif',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: doc.url ? '#5D36FF' : '#1D2D3E',
                    lineHeight: '18px',
                    wordBreak: 'break-word',
                  }}
                >
                  {doc.title}
                </div>
                <div
                  style={{
                    fontFamily: '"72", Inter, sans-serif',
                    fontSize: '11px',
                    color: '#556B81',
                    lineHeight: '14px',
                  }}
                >
                  {doc.source} · {doc.date}
                </div>
              </div>
              {doc.url && <ExternalLink size={12} strokeWidth={1.8} color="#5D36FF" style={{ flexShrink: 0 }} />}
            </>
          )

          const rowStyle: React.CSSProperties = {
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            padding: '8px 12px',
            background: '#F7F7F8',
            borderRadius: '6px',
            border: '1px solid #E8E8EA',
            textDecoration: 'none',
          }

          return doc.url ? (
            <a
              key={i}
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              style={rowStyle}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#EDE9F8' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#F7F7F8' }}
            >
              {inner}
            </a>
          ) : (
            <div key={i} style={rowStyle}>{inner}</div>
          )
        })}
      </div>
    </div>
  )
}

// ── Chart Image Card ─────────────────────────────────────────────

function ChartImageCardView({ card }: { card: ChartImageCard }) {
  const [showSources, setShowSources] = React.useState(false)

  return (
    <div style={{ background: '#FFFFFF', border: '1px solid #E8E8EA', borderRadius: '8px', overflow: 'visible', position: 'relative' }}>
      {/* Caption above image */}
      <div
        style={{
          padding: '10px 14px 8px',
          fontFamily: '"72", Inter, sans-serif',
          fontSize: '13px',
          color: '#32363A',
          lineHeight: '20px',
        }}
      >
        {card.caption}
      </div>

      {/* Image */}
      <img
        src={`data:image/png;base64,${card.base64}`}
        alt={card.caption}
        style={{ width: '100%', display: 'block' }}
      />

      {/* Footer: Sources button */}
      {card.sources.length > 0 && (
        <div style={{ padding: '6px 12px', borderTop: '1px solid #E8E8EA', display: 'flex', alignItems: 'center', position: 'relative' }}>
          <button
            onClick={() => setShowSources((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 8px',
              borderRadius: '8px',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              fontFamily: '"72", Inter, sans-serif',
              fontSize: '13px',
              color: '#1D2D3E',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(93,54,255,0.06)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
          >
            <Link size={13} strokeWidth={1.8} color="#5D36FF" />
            <span style={{ color: '#5D36FF', fontWeight: 500 }}>Sources</span>
            <span style={{
              background: '#A100C2', color: '#FFFFFF', fontSize: '10px', fontWeight: 700,
              borderRadius: '16px', minWidth: '16px', height: '16px',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px',
            }}>
              {card.sources.length}
            </span>
          </button>

          {/* Sources popup */}
          {showSources && (
            <div style={{
              position: 'absolute',
              bottom: '100%',
              left: 0,
              marginBottom: '6px',
              background: '#FFFFFF',
              border: '1px solid #E8E8EA',
              borderRadius: '10px',
              boxShadow: '0 4px 24px rgba(91,115,139,0.18)',
              padding: '14px 16px',
              minWidth: '340px',
              maxWidth: '520px',
              zIndex: 100,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '13px', fontWeight: 600, color: '#1D2D3E' }}>
                  Sources
                </span>
                <button
                  onClick={() => setShowSources(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px', color: '#556B81', display: 'flex', alignItems: 'center' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#1D2D3E' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#556B81' }}
                >
                  <X size={14} strokeWidth={1.8} />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {card.sources.map((src, i) => (
                  <a
                    key={i}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px',
                      textDecoration: 'none',
                      padding: '6px 8px',
                      borderRadius: '6px',
                      background: '#F7F7F8',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#EDE9F8' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#F7F7F8' }}
                  >
                    <span style={{
                      fontFamily: '"72", Inter, sans-serif', fontSize: '12px',
                      color: '#5D36FF', lineHeight: '18px', flex: 1,
                    }}>
                      {src.title}
                    </span>
                    <ExternalLink size={11} strokeWidth={1.8} color="#5D36FF" style={{ flexShrink: 0, marginTop: '3px' }} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Nav Buttons Card ─────────────────────────────────────────────

function NavButtonSetCardView({
  card,
  onAction,
}: {
  card: NavButtonSetCard
  onAction?: (action: string) => void
}) {
  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid #E8E8EA',
        borderRadius: '8px',
        padding: '14px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <p
        style={{
          margin: 0,
          fontFamily: '"72", Inter, sans-serif',
          fontSize: '13px',
          color: '#556B81',
          lineHeight: '18px',
        }}
      >
        {card.introText}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {card.buttons.map((btn) => (
          <button
            key={btn.action}
            onClick={() => onAction?.(btn.action)}
            style={{
              fontFamily: '"72", Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 500,
              color: '#5D36FF',
              background: '#FFFFFF',
              border: '1.5px solid #5D36FF',
              borderRadius: '16px',
              padding: '6px 16px',
              cursor: 'pointer',
              lineHeight: '20px',
              transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#5D36FF'
              e.currentTarget.style.color = '#FFFFFF'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#FFFFFF'
              e.currentTarget.style.color = '#5D36FF'
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Recommendation Card ──────────────────────────────────────────

interface RecommendationCardViewProps {
  card: RecommendationButtonCard
  forceExpanded?: boolean
}

export const RecommendationCardView = forwardRef<HTMLDivElement, RecommendationCardViewProps>(
  ({ card, forceExpanded }, ref) => {
    const [expanded, setExpanded] = useState(false)
    const isExpanded = forceExpanded || expanded

    return (
      <div ref={ref} style={{ background: '#FFFFFF', border: '1px solid #E8E8EA', borderRadius: '8px', overflow: 'hidden' }}>
        <button
          onClick={() => setExpanded((v) => !v)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            background: isExpanded ? '#F3EEFF' : '#FFFFFF',
            border: 'none',
            cursor: 'pointer',
            fontFamily: '"72", Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 600,
            color: '#1D2D3E',
            textAlign: 'left',
            gap: '12px',
            transition: 'background 0.15s',
          }}
          onMouseEnter={(e) => {
            if (!isExpanded) e.currentTarget.style.background = '#F7F5FF'
          }}
          onMouseLeave={(e) => {
            if (!isExpanded) e.currentTarget.style.background = '#FFFFFF'
          }}
        >
          <span style={{ flex: 1, lineHeight: '20px' }}>{card.label}</span>
          {isExpanded
            ? <ChevronUp size={16} strokeWidth={1.8} color="#5D36FF" style={{ flexShrink: 0 }} />
            : <ChevronDown size={16} strokeWidth={1.8} color="#556B81" style={{ flexShrink: 0 }} />
          }
        </button>
        {isExpanded && (
          <div
            style={{
              padding: '0 16px 14px',
              fontFamily: '"72", Inter, sans-serif',
              fontSize: '13px',
              lineHeight: '20px',
              color: '#32363A',
              whiteSpace: 'pre-wrap',
              borderTop: '1px solid #EDE9F8',
            }}
          >
            <div style={{ paddingTop: '12px' }}>{card.fullText}</div>
          </div>
        )}
      </div>
    )
  }
)

RecommendationCardView.displayName = 'RecommendationCardView'

// ── Document Upload Prompt Card ──────────────────────────────────

function DocumentUploadPromptCardView({ card }: { card: DocumentUploadPromptCard }) {
  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid #E8E8EA',
        borderRadius: '8px',
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
      }}
    >
      <p
        style={{
          margin: 0,
          fontFamily: '"72", Inter, sans-serif',
          fontSize: '13px',
          color: '#556B81',
          lineHeight: '20px',
          flex: 1,
        }}
      >
        {card.message}
      </p>
      <button
        onClick={() => {}}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '7px 14px',
          fontFamily: '"72", Inter, sans-serif',
          fontSize: '13px',
          fontWeight: 500,
          color: '#5D36FF',
          background: '#FFFFFF',
          border: '1.5px solid #5D36FF',
          borderRadius: '16px',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          flexShrink: 0,
          transition: 'background 0.15s, color 0.15s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#5D36FF'
          e.currentTarget.style.color = '#FFFFFF'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#FFFFFF'
          e.currentTarget.style.color = '#5D36FF'
        }}
      >
        <Upload size={13} strokeWidth={1.8} />
        Upload Document
      </button>
    </div>
  )
}

// ── Text Block Card ──────────────────────────────────────────────

function BodyRenderer({ body }: { body: string }) {
  const textStyle: React.CSSProperties = {
    fontFamily: '"72", Inter, sans-serif',
    fontSize: '13px',
    fontWeight: 400,
    color: '#32363A',
    lineHeight: '20px',
    margin: 0,
  }

  // Split into chunks: consecutive bullet lines become a <ul>, rest become <p>
  const lines = body.split('\n')
  const chunks: Array<{ type: 'bullet'; items: string[] } | { type: 'text'; content: string }> = []

  for (const line of lines) {
    if (line.startsWith('• ')) {
      const last = chunks[chunks.length - 1]
      if (last?.type === 'bullet') {
        last.items.push(line.slice(2))
      } else {
        chunks.push({ type: 'bullet', items: [line.slice(2)] })
      }
    } else {
      const last = chunks[chunks.length - 1]
      if (last?.type === 'text') {
        last.content += (last.content ? '\n' : '') + line
      } else {
        chunks.push({ type: 'text', content: line })
      }
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {chunks.map((chunk, i) =>
        chunk.type === 'bullet' ? (
          <ul key={i} style={{ ...textStyle, paddingLeft: '18px', margin: '0' }}>
            {chunk.items.map((item, j) => <li key={j}>{item}</li>)}
          </ul>
        ) : (
          chunk.content.trim() ? (
            <p key={i} style={{ ...textStyle, whiteSpace: 'pre-wrap' }}>{chunk.content}</p>
          ) : null
        )
      )}
    </div>
  )
}

function TextBlockCardView({ card }: { card: TextBlockCard }) {
  const [showSources, setShowSources] = React.useState(false)
  const sources = card.sources ?? []

  return (
    <div style={{ background: '#FFFFFF', border: '1px solid #E8E8EA', borderRadius: '8px', overflow: 'visible', position: 'relative' }}>
      <div style={{ padding: '14px 16px' }}>
        <div
          style={{
            fontFamily: '"72", Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 600,
            color: '#1D2D3E',
            lineHeight: '20px',
            marginBottom: '8px',
          }}
        >
          {card.heading}
        </div>
        <BodyRenderer body={card.body} />
      </div>

      {sources.length > 0 && (
        <div style={{ padding: '6px 12px', borderTop: '1px solid #E8E8EA', display: 'flex', alignItems: 'center', position: 'relative' }}>
          <button
            onClick={() => setShowSources((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 8px',
              borderRadius: '8px',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              fontFamily: '"72", Inter, sans-serif',
              fontSize: '13px',
              color: '#1D2D3E',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(93,54,255,0.06)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
          >
            <Link size={13} strokeWidth={1.8} color="#5D36FF" />
            <span style={{ color: '#5D36FF', fontWeight: 500 }}>Sources</span>
            <span style={{
              background: '#A100C2', color: '#FFFFFF', fontSize: '10px', fontWeight: 700,
              borderRadius: '16px', minWidth: '16px', height: '16px',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px',
            }}>
              {sources.length}
            </span>
          </button>

          {showSources && (
            <div style={{
              position: 'absolute',
              bottom: '100%',
              left: 0,
              marginBottom: '6px',
              background: '#FFFFFF',
              border: '1px solid #E8E8EA',
              borderRadius: '10px',
              boxShadow: '0 4px 24px rgba(91,115,139,0.18)',
              padding: '14px 16px',
              minWidth: '340px',
              maxWidth: '520px',
              zIndex: 100,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '13px', fontWeight: 600, color: '#1D2D3E' }}>
                  Sources
                </span>
                <button
                  onClick={() => setShowSources(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px', color: '#556B81', display: 'flex', alignItems: 'center' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#1D2D3E' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#556B81' }}
                >
                  <X size={14} strokeWidth={1.8} />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {sources.map((src, i) => (
                  <a
                    key={i}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px',
                      textDecoration: 'none',
                      padding: '6px 8px',
                      borderRadius: '6px',
                      background: '#F7F7F8',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#EDE9F8' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#F7F7F8' }}
                  >
                    <span style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '12px', color: '#5D36FF', lineHeight: '18px', flex: 1 }}>
                      {src.title}
                    </span>
                    <ExternalLink size={11} strokeWidth={1.8} color="#5D36FF" style={{ flexShrink: 0, marginTop: '3px' }} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Card Dispatcher ──────────────────────────────────────────────

interface CardRendererProps {
  card: CardData
  onAction?: (action: string) => void
  recommendationRef?: (el: HTMLDivElement | null) => void
  forceExpanded?: boolean
}

export function CardRenderer({ card, onAction, recommendationRef, forceExpanded }: CardRendererProps) {
  switch (card.type) {
    case 'documentList':
      return <DocumentListCardView card={card} onSelect={onAction} />
    case 'documentUploadPrompt':
      return <DocumentUploadPromptCardView card={card} />
    case 'chartImage':
      return <ChartImageCardView card={card} />
    case 'navButtons':
      return <NavButtonSetCardView card={card} onAction={onAction} />
    case 'recommendation':
      return (
        <RecommendationCardView
          card={card}
          ref={recommendationRef}
          forceExpanded={forceExpanded}
        />
      )
    case 'textBlock':
      return <TextBlockCardView card={card} />
  }
}
