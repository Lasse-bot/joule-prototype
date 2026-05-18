interface SuggestedRepliesProps {
  replies: string[]
  onSelect: (reply: string) => void
}

export function SuggestedReplies({ replies, onSelect }: SuggestedRepliesProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginTop: '12px',
      }}
    >
      {replies.map((reply) => (
        <button
          key={reply}
          onClick={() => onSelect(reply)}
          style={{
            fontFamily: '"72", Inter, sans-serif',
            fontSize: '13px',
            fontWeight: 500,
            color: '#5D36FF',
            background: '#FFFFFF',
            border: '1.5px solid #5D36FF',
            borderRadius: '16px',
            padding: '6px 14px',
            cursor: 'pointer',
            transition: 'background 0.15s, color 0.15s',
            lineHeight: '20px',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget
            el.style.background = '#5D36FF'
            el.style.color = '#FFFFFF'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget
            el.style.background = '#FFFFFF'
            el.style.color = '#5D36FF'
          }}
        >
          {reply}
        </button>
      ))}
    </div>
  )
}
