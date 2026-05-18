import type { ReactNode } from 'react'
import { Plus, ChevronRight, Settings, MoreHorizontal } from 'lucide-react'
import type { Conversation } from '../types'

interface SidebarProps {
  conversations: Conversation[]
  activeId: string
  onSelect: (id: string) => void
}

export function Sidebar({ conversations, activeId, onSelect }: SidebarProps) {
  const activeConversations = conversations.filter((c) => c.id !== 'new')

  return (
    <aside
      className="flex flex-col h-full bg-[#F7F7F7] border-r border-[#D9D9D9] select-none"
      style={{ width: '178px', minWidth: '178px' }}
    >
      {/* New Conversation item — same row style as list items but always at top */}
      <div className="px-2 pt-2">
        <button
          onClick={() => onSelect('new')}
          className={`w-full flex items-center gap-2 px-2 py-[7px] rounded-[8px] text-left transition-colors group ${
            activeId === 'new'
              ? 'bg-[rgba(93,54,255,0.10)] text-[#5D36FF]'
              : 'text-[#1D2D3E] hover:bg-[rgba(93,54,255,0.06)] hover:text-[#5D36FF]'
          }`}
        >
          <Plus
            size={14}
            strokeWidth={2}
            className="shrink-0"
            color={activeId === 'new' ? '#5D36FF' : '#556B81'}
          />
          <span
            className="flex-1 truncate"
            style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '14px', lineHeight: '20px', fontWeight: 400 }}
          >
            New Conversation
          </span>
        </button>
      </div>

      {/* Divider */}
      <div className="mx-3 mt-2 mb-0 border-t border-[#D9D9D9]" />

      {/* Active section */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-2 pt-1">
        <div className="flex items-center justify-between px-2 py-[5px]">
          <span
            className="text-[#556B81] uppercase tracking-wide"
            style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '11px', lineHeight: '12px', fontWeight: 700 }}
          >
            Active
          </span>
          <span
            className="text-[#556B81]"
            style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '11px', lineHeight: '12px' }}
          >
            {activeConversations.length}/10
          </span>
        </div>

        <div className="space-y-0.5">
          {activeConversations.map((conv) => (
            <ConversationItem
              key={conv.id}
              conversation={conv}
              isActive={activeId === conv.id}
              onClick={() => onSelect(conv.id)}
            />
          ))}
        </div>

        {/* Expired section */}
        <button className="w-full flex items-center justify-between px-2 py-[7px] mt-1 rounded-[8px] hover:bg-[rgba(93,54,255,0.06)] group transition-colors">
          <span
            className="text-[#556B81] uppercase tracking-wide"
            style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '11px', lineHeight: '12px', fontWeight: 700 }}
          >
            Expired
          </span>
          <ChevronRight size={12} strokeWidth={2} color="#556B81" />
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-[#D9D9D9] px-2 py-2 space-y-0.5">
        <FooterItem icon={<Settings size={18} strokeWidth={1.6} color="#1D2D3E" />} label="Settings" />
        <FooterItem icon={<SparkleIcon />} label="AI Notice" />
      </div>
    </aside>
  )
}

function ConversationItem({
  conversation,
  isActive,
  onClick,
}: {
  conversation: Conversation
  isActive: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`group w-full flex items-center gap-1.5 px-2 py-[7px] rounded-[8px] text-left transition-colors ${
        isActive
          ? 'bg-[rgba(93,54,255,0.10)] text-[#5D36FF]'
          : 'text-[#1D2D3E] hover:bg-[rgba(93,54,255,0.06)] hover:text-[#5D36FF]'
      }`}
    >
      <span
        className="flex-1 truncate"
        title={conversation.title}
        style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '14px', lineHeight: '20px', fontWeight: 400 }}
      >
        {conversation.title}
      </span>
      <button
        aria-label="More options"
        onClick={(e) => e.stopPropagation()}
        className={`shrink-0 p-0.5 rounded transition-colors ${
          isActive
            ? 'text-[#5D36FF] hover:bg-[rgba(93,54,255,0.15)]'
            : 'text-transparent group-hover:text-[#556B81] hover:bg-[rgba(0,0,0,0.06)]'
        }`}
      >
        <MoreHorizontal size={14} strokeWidth={1.8} />
      </button>
    </button>
  )
}

function FooterItem({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <button
      className="w-full flex items-center gap-2.5 px-2 py-2 rounded-[8px] text-[#1D2D3E] hover:bg-[rgba(93,54,255,0.06)] hover:text-[#5D36FF] transition-colors"
    >
      <span className="shrink-0">{icon}</span>
      <span style={{ fontFamily: '"72", Inter, sans-serif', fontSize: '14px', lineHeight: '20px', fontWeight: 700 }}>
        {label}
      </span>
    </button>
  )
}

/** 4-pointed sparkle icon matching the AI Notice icon in the screenshot */
function SparkleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main large 4-point star */}
      <path
        d="M9 1 L10.3 7.7 L17 9 L10.3 10.3 L9 17 L7.7 10.3 L1 9 L7.7 7.7 Z"
        fill="#1D2D3E"
      />
      {/* Small top-right 4-point star */}
      <path
        d="M15 2.5 L15.6 4.9 L18 5.5 L15.6 6.1 L15 8.5 L14.4 6.1 L12 5.5 L14.4 4.9 Z"
        fill="#1D2D3E"
        opacity="0.5"
        transform="scale(0.55) translate(16, 0)"
      />
    </svg>
  )
}
