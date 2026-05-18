import { useRef, useState } from 'react'
import { X, ArrowUp, Paperclip } from 'lucide-react'

interface MessageComposerProps {
  onSend: (text: string) => void
  placeholder?: string
}

export function MessageComposer({
  onSend,
  placeholder = 'Message Joule...',
}: MessageComposerProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const canSend = value.trim().length > 0

  function handleSend() {
    if (!canSend) return
    onSend(value.trim())
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setValue(e.target.value)
    const el = e.target
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 160) + 'px'
  }

  return (
    /* Disclaimer container: padding 4px 16px 16px, centered */
    <div
      className="flex flex-col items-center"
      style={{ padding: '16px 16px 12px' }}
    >
      {/* Input area: 44px height, border-radius 20px, exact Figma values */}
      <div
        className="joule-input-field flex flex-row items-center w-full"
        style={{
          maxWidth: '800px',
          padding: '8px',
          height: 'auto',
          minHeight: '44px',
          maxHeight: '482px',
        }}
      >
        {/* Text + cursor area */}
        <div className="flex flex-1 items-center" style={{ padding: '5px 0px 7px 8px', gap: '10px', isolation: 'isolate' }}>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={1}
            className="flex-1 resize-none bg-transparent outline-none leading-normal scrollbar-thin"
            style={{
              fontFamily: '"72", Inter, sans-serif',
              fontSize: '14px',
              lineHeight: '16px',
              color: '#131E29',
              minHeight: '16px',
              height: 'auto',
              maxHeight: '160px',
            }}
          />
        </div>

        {/* Actions: clear + send */}
        <div className="flex items-center gap-1 shrink-0" style={{ padding: '0px' }}>
          {/* Clear button — only visible when there's text */}
          {canSend && (
            <button
              aria-label="Clear input"
              onClick={() => setValue('')}
              className="flex items-center justify-center rounded-[24px] text-[#556B81] hover:bg-[rgba(0,0,0,0.06)] transition-colors"
              style={{ width: '28px', height: '26px', padding: '0px 6px' }}
            >
              <X size={16} strokeWidth={1.8} />
            </button>
          )}

          {/* Send button: 28×28, bg #5D36FF, border-radius 24px */}
          <button
            aria-label="Send message"
            onClick={handleSend}
            disabled={!canSend}
            className="flex items-center justify-center joule-send-btn transition-all active:scale-95"
            style={{
              width: '28px',
              height: '28px',
              minHeight: '26px',
              opacity: canSend ? 1 : 0.45,
              cursor: canSend ? 'pointer' : 'default',
            }}
          >
            {/* Send / paper plane icon */}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 2L14 8L2 14V9L10 8L2 7V2Z"
                fill="white"
                fillRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Disclaimer: 11px, color #32363A, centered */}
      <div
        className="mt-1 text-center w-full"
        style={{
          fontFamily: '"72", Inter, sans-serif',
          fontSize: '11px',
          lineHeight: '12px',
          color: '#32363A',
          maxWidth: '800px',
          padding: '4px 16px 0',
        }}
      >
        Joule uses AI. Verify results.
      </div>
    </div>
  )
}
