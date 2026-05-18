export type ConversationType = 'empty' | 'chat'

export interface Conversation {
  id: string
  title: string
  type: ConversationType
}

// ── Card types ───────────────────────────────────────────────────

export interface DocumentListCard {
  type: 'documentList'
  documents: Array<{ title: string; source: string; date: string; url?: string }>
  promptText: string
}

export interface DocumentUploadPromptCard {
  type: 'documentUploadPrompt'
  message: string
}

export interface ChartImageCard {
  type: 'chartImage'
  caption: string
  base64: string
  sources: Array<{ title: string; url: string }>
}

export interface NavButton {
  label: string
  action: string
}

export interface NavButtonSetCard {
  type: 'navButtons'
  introText: string
  buttons: NavButton[]
}

export interface RecommendationButtonCard {
  type: 'recommendation'
  label: string
  fullText: string
}

export interface TextBlockCard {
  type: 'textBlock'
  heading: string
  body: string
  sources?: Array<{ title: string; url: string }>
}

export type CardData =
  | DocumentListCard
  | DocumentUploadPromptCard
  | ChartImageCard
  | NavButtonSetCard
  | RecommendationButtonCard
  | TextBlockCard

// ── Message types ────────────────────────────────────────────────

export interface UserMessage {
  id: string
  role: 'user'
  content: string
}

export interface AssistantMessage {
  id: string
  role: 'assistant'
  intro?: string
  cards: CardData[]
  closing?: string
}

export type Message = UserMessage | AssistantMessage
