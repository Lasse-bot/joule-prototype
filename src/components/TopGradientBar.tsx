import type { ReactNode } from 'react'
import { MoreHorizontal, Maximize2, X } from 'lucide-react'

interface TopGradientBarProps {
  title: string
}

export function TopGradientBar({ title }: TopGradientBarProps) {
  return (
    <div className="flex items-center justify-between px-0 h-[56px] shrink-0 joule-header-gradient">
      {/* Title area: Menu icon + Joule wordmark + title */}
      <div className="flex items-center flex-1 gap-0 pl-1 pr-0 h-[36px]">
        {/* Menu button (36×36, border-radius 8px) */}
        <HeaderIconBtn aria-label="Menu">
          <HamburgerIcon />
        </HeaderIconBtn>

        {/* Wordmark */}
        <span
          className="ml-1 text-white font-bold select-none"
          style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '16px', lineHeight: '18px' }}
        >
          Joule
        </span>

        {/* Conversation title (non-empty state) */}
        {title !== 'New Conversation' && (
          <span
            className="ml-3 text-white/90 truncate"
            style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '14px', lineHeight: '20px', fontWeight: 400 }}
          >
            {title}
          </span>
        )}
      </div>

      {/* Toolbar: 88px wide, padding 10px 8px 10px 0 */}
      <div className="flex items-center gap-2 pr-2 h-[56px]">
        <HeaderIconBtn aria-label="Fullscreen">
          <Maximize2 size={16} strokeWidth={1.8} color="#FFFFFF" />
        </HeaderIconBtn>
        <HeaderIconBtn aria-label="Close">
          <X size={16} strokeWidth={1.8} color="#FFFFFF" />
        </HeaderIconBtn>
      </div>
    </div>
  )
}

function HeaderIconBtn({
  children,
  'aria-label': ariaLabel,
}: {
  children: ReactNode
  'aria-label': string
}) {
  return (
    <button
      aria-label={ariaLabel}
      className="flex items-center justify-center w-[36px] h-[36px] min-h-[36px] rounded-[8px] text-white/80 hover:bg-white/15 active:bg-white/25 transition-colors"
      style={{ padding: '10px' }}
    >
      {children}
    </button>
  )
}

function HamburgerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="3" width="14" height="1.5" rx="0.75" fill="white" />
      <rect x="1" y="7.25" width="14" height="1.5" rx="0.75" fill="white" />
      <rect x="1" y="11.5" width="14" height="1.5" rx="0.75" fill="white" />
    </svg>
  )
}
