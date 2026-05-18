import { useState } from 'react'
import { TopGradientBar } from './TopGradientBar'
import { PM_QUESTION } from '../mockData'

interface EmptyStateViewProps {
  onSubmit?: () => void
}

export function EmptyStateView({ onSubmit }: EmptyStateViewProps) {
  const [loading, setLoading] = useState(false)

  function handleSend() {
    if (loading) return
    setLoading(true)
    setTimeout(() => {
      onSubmit?.()
    }, 1500)
  }

  return (
    <div className="flex flex-col h-full">
      <TopGradientBar title="New Conversation" />

      {/* Gradient canvas */}
      <div className="flex-1 relative overflow-hidden flex flex-col joule-welcome-gradient">
        {/* Diamond icon centered */}
        <div className="flex-1 flex items-center justify-center">
          <JouleDiamondIcon />
        </div>

        {/* Bottom text — aligned to input width */}
        <div className="w-full flex justify-center shrink-0">
          <div style={{ width: '100%', maxWidth: '800px', padding: '0 16px 28px' }}>
            <p
              style={{
                fontFamily: '"72", Inter, sans-serif',
                fontWeight: 300,
                fontSize: '20px',
                lineHeight: '30px',
                color: '#FFFFFF',
                margin: 0,
              }}
            >
              Hello Lasse,
            </p>
            <p
              style={{
                fontFamily: '"72", Inter, sans-serif',
                fontWeight: 300,
                fontSize: '42px',
                lineHeight: '60px',
                letterSpacing: '-1px',
                color: '#FFFFFF',
                margin: '0 0 16px 0',
              }}
            >
              How can I help you?
            </p>

            {/* Decorative chip — no click handler */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: '#EFF1F2',
                border: '1px solid #EFF1F2',
                borderRadius: '8px 8px 8px 0px',
                padding: '8px 16px',
                fontFamily: '"72", Inter, sans-serif',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '20px',
                color: '#32363A',
              }}
            >
              Talk to me naturally.
            </div>
          </div>
        </div>
      </div>

      {/* Active composer — pre-filled, clickable send */}
      <div
        style={{
          background: '#FFFFFF',
          padding: '16px 16px 12px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '800px',
            background: '#FFFFFF',
            border: '2px solid #5D36FF',
            borderRadius: '20px',
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span
            style={{
              flex: 1,
              fontFamily: '"72", Inter, sans-serif',
              fontSize: '14px',
              color: '#1D2D3E',
              lineHeight: '20px',
              userSelect: 'none',
            }}
          >
            {PM_QUESTION}
          </span>
          <button
            onClick={handleSend}
            disabled={loading}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '24px',
              background: loading ? '#A89BFF' : '#5D36FF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              border: 'none',
              cursor: loading ? 'default' : 'pointer',
              transition: 'background 0.15s',
            }}
          >
            {loading ? (
              <LoadingDots />
            ) : (
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M2 2L14 8L2 14V9L10 8L2 7V2Z" fill="white" fillRule="evenodd" />
              </svg>
            )}
          </button>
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

function LoadingDots() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="2.5" cy="7" r="1.5" fill="white" opacity="1">
        <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0s" repeatCount="indefinite" />
      </circle>
      <circle cx="7" cy="7" r="1.5" fill="white" opacity="1">
        <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="11.5" cy="7" r="1.5" fill="white" opacity="1">
        <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0.4s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

function JouleDiamondIcon() {
  return (
    <svg width="180" height="180" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main gem body — wide diamond with rounded bottom point */}
      <path
        d="M38 72 L72 44 L128 44 L162 72 L100 164 Z"
        fill="white"
        strokeLinejoin="round"
      />
      {/* Flat top facet line */}
      <line x1="38" y1="72" x2="162" y2="72" stroke="rgba(100,60,220,0.18)" strokeWidth="1.5" />
      {/* Center 4-pointed star cutout */}
      <path
        d="M100 82 L104 95 L117 99 L104 103 L100 116 L96 103 L83 99 L96 95 Z"
        fill="rgba(80,30,200,0.82)"
      />
      {/* Large sparkle — top center */}
      <path
        d="M100 10 L104 24 L118 28 L104 32 L100 46 L96 32 L82 28 L96 24 Z"
        fill="white"
      />
      {/* Medium sparkle — upper left */}
      <path
        d="M46 22 L49 32 L59 35 L49 38 L46 48 L43 38 L33 35 L43 32 Z"
        fill="white"
        opacity="0.85"
      />
      {/* Small sparkle — upper right */}
      <path
        d="M162 30 L164.5 38 L173 40.5 L164.5 43 L162 51 L159.5 43 L151 40.5 L159.5 38 Z"
        fill="white"
        opacity="0.85"
      />
    </svg>
  )
}
