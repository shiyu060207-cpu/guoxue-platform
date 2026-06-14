// Supabase 数据库类型定义
export interface Profile {
  id: string
  username: string | null
  avatar_url: string | null
  bio: string | null
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
  sort_order: number
}

export interface Book {
  id: string
  category_id: string
  title: string
  author: string | null
  dynasty: string | null
  description: string | null
  cover_url: string | null
  total_chapters: number
  popularity: number
  published: boolean
  created_at: string
}

export interface Chapter {
  id: string
  book_id?: string
  title: string
  chapter_number: number
}

export interface Paragraph {
  id: string
  chapter_id?: string
  original_text: string
  translation: string | null
  notes?: string | null
  paragraph_number: number
}

export interface Quote {
  id: string
  book_id: string | null
  chapter_id: string | null
  content: string
  translation: string | null
  explanation: string | null
  source_display: string | null
  background_color: string
  is_daily: boolean
  daily_date: string | null
  popularity: number
  categories?: QuoteCategory[]
}

export interface QuoteCategory {
  id: string
  name: string
  slug: string
}

export interface Favorite {
  id: string
  user_id: string
  quote_id: string
  created_at: string
  quote?: Quote
}

export interface Conversation {
  id: string
  user_id: string
  title: string | null
  created_at: string
  updated_at: string
  messages?: Message[]
}

export interface Message {
  id: string
  conversation_id: string
  role: "user" | "assistant"
  content: string
  sources: Source[] | null
  feedback: "helpful" | "not_helpful" | null
  created_at: string
}

export interface Source {
  book: string
  chapter: string | null
}