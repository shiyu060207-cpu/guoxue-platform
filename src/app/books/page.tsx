"use client"

import { useState } from "react"
import { BookCard } from "@/components/books/book-card"
import { CategoryTabs } from "@/components/books/category-tabs"
import { Search, X } from "lucide-react"

const mockBooks = [
  { id: "1", category_id: "jing", title: "论语", author: "孔子弟子及再传弟子", dynasty: "春秋", description: "儒家最重要的经典之一，记载孔子及其弟子的言行语录。", cover_url: null, total_chapters: 20, popularity: 9999, published: true, created_at: "" },
  { id: "2", category_id: "jing", title: "孟子", author: "孟子", dynasty: "战国", description: "儒家重要经典，记载孟子及其弟子的思想和政治活动。", cover_url: null, total_chapters: 14, popularity: 7777, published: true, created_at: "" },
  { id: "3", category_id: "zi", title: "道德经", author: "老子", dynasty: "春秋", description: "道家哲学经典，阐述道与德的深刻内涵，共八十一章。", cover_url: null, total_chapters: 81, popularity: 8888, published: true, created_at: "" },
  { id: "4", category_id: "zi", title: "庄子", author: "庄周", dynasty: "战国", description: "道家经典，以寓言故事阐述哲学思想，想象丰富瑰丽。", cover_url: null, total_chapters: 33, popularity: 6666, published: true, created_at: "" },
  { id: "5", category_id: "jing", title: "大学", author: "曾子", dynasty: "春秋", description: "原为《礼记》中的一篇，论述修身齐家治国平天下。", cover_url: null, total_chapters: 6, popularity: 5555, published: true, created_at: "" },
  { id: "6", category_id: "jing", title: "中庸", author: "子思", dynasty: "战国", description: "儒家经典，阐述中庸之道，强调中和、诚明的哲学思想。", cover_url: null, total_chapters: 33, popularity: 4444, published: true, created_at: "" },
  { id: "7", category_id: "jing", title: "诗经", author: "佚名", dynasty: "周代", description: "中国最早的诗歌总集，收录西周初年至春秋中叶的诗歌。", cover_url: null, total_chapters: 305, popularity: 8888, published: true, created_at: "" },
  { id: "8", category_id: "shi", title: "史记", author: "司马迁", dynasty: "西汉", description: "中国第一部纪传体通史，记载从黄帝到汉武帝的历史。", cover_url: null, total_chapters: 130, popularity: 7777, published: true, created_at: "" },
  { id: "9", category_id: "shi", title: "资治通鉴", author: "司马光", dynasty: "北宋", description: "中国第一部编年体通史，记载从战国到五代的历史。", cover_url: null, total_chapters: 294, popularity: 5555, published: true, created_at: "" },
  { id: "10", category_id: "ji", title: "唐诗三百首", author: "蘅塘退士", dynasty: "清", description: "流传最广的唐诗选本，收录77位诗人的310首诗作。", cover_url: null, total_chapters: 8, popularity: 9999, published: true, created_at: "" },
  { id: "11", category_id: "ji", title: "宋词三百首", author: "朱孝臧", dynasty: "清", description: "经典的宋词选本，收录两宋词人代表作约300首。", cover_url: null, total_chapters: 8, popularity: 6666, published: true, created_at: "" },
  { id: "12", category_id: "jing", title: "周易", author: "伏羲/周文王/孔子", dynasty: "商周", description: "《周易》是中国传统思想文化中自然哲学与伦理实践的根源，被誉为群经之首。包含六十四卦及卦爻辞，阐述宇宙万物变化发展的规律。", cover_url: null, total_chapters: 64, popularity: 8888, published: true, created_at: "" },

]

const categoryMap: Record<string, string> = {
  jing: "经",
  shi: "史",
  zi: "子",
  ji: "集",
}

export default function BooksPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearch, setShowSearch] = useState(false)

  const filteredBooks = mockBooks.filter((book) => {
    const matchCategory = activeCategory === "all" || book.category_id === activeCategory
    const matchSearch = !searchQuery || book.title.includes(searchQuery) || (book.author && book.author.includes(searchQuery))
    return matchCategory && matchSearch
  })

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-serif font-bold text-ink-900">国学书库</h1>
          <p className="text-sm text-ink-400 mt-0.5">共 {mockBooks.length} 部典籍</p>
        </div>
        <button
          onClick={() => { setShowSearch(!showSearch); if (showSearch) setSearchQuery("") }}
          className="rounded-lg p-2 text-ink-400 hover:text-ink-900 hover:bg-ink-100/60 transition-all"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>

      {/* Search bar */}
      {showSearch && (
        <div className="relative animate-fade-up">
          <input
            type="text"
            placeholder="搜索书名或作者..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-parchment-200 bg-parchment-50 px-4 py-3 pr-10 text-sm outline-none text-ink-800 placeholder:text-ink-400 focus:border-ink-300 focus:ring-1 focus:ring-ink-300/40 transition-all"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {/* Categories */}
      <CategoryTabs active={activeCategory} onChange={setActiveCategory} />

      {/* Book grid */}
      <div className="grid gap-3 md:grid-cols-2">
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-ink-400">
          <Search className="h-10 w-10 mb-3" />
          <p className="text-sm">没有找到匹配的典籍</p>
        </div>
      )}
    </div>
  )
}
