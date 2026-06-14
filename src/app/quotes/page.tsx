"use client"

import { useState } from "react"
import Link from "next/link"
import { QuoteCard } from "@/components/quotes/quote-card"
import { ArrowRight, Heart } from "lucide-react"

const quoteCategories = [
  { name: "全部", slug: "all" },
  { name: "修身", slug: "self_cultivation" },
  { name: "治学", slug: "scholarship" },
  { name: "处世", slug: "wisdom" },
  { name: "治国", slug: "governance" },
]

const mockQuotes = [
  { id: "1", book_id: null, chapter_id: null, content: "学而时习之，不亦说乎？", translation: "学习后经常温习，不也很愉快吗？", explanation: "强调学习与温习的乐趣。", source_display: "《论语·学而》", background_color: "#78350f", is_daily: false, daily_date: null, popularity: 9999 },
  { id: "2", book_id: null, chapter_id: null, content: "己所不欲，勿施于人", translation: "自己不愿意的，不要强加给别人。", explanation: "这是孔子“仁”的核心思想之一，强调推己及人的道德准则。", source_display: "《论语·卫灵公》", background_color: "#1e40af", is_daily: false, daily_date: null, popularity: 8888 },
  { id: "3", book_id: null, chapter_id: null, content: "道可道，非常道", translation: "可以用语言表达的“道”，就不是永恒不变的“道”。", explanation: "老子对“道”的界定——终极真理超越语言。", source_display: "《道德经》第一章", background_color: "#166534", is_daily: false, daily_date: null, popularity: 7777 },
  { id: "4", book_id: null, chapter_id: null, content: "天行健，君子以自强不息", translation: "天道运行刚健有力，君子应当效法天道，自强不息。", explanation: "鼓励人们积极进取，不断自我提升。", source_display: "《周易·乾卦》", background_color: "#6d28d9", is_daily: false, daily_date: null, popularity: 9999 },
  { id: "5", book_id: null, chapter_id: null, content: "上善若水，水善利万物而不争", translation: "最高的善就像水一样，水善于滋润万物而不与万物相争。", explanation: "老子以水喻道，推崇不争之德。", source_display: "《道德经》第八章", background_color: "#0891b2", is_daily: false, daily_date: null, popularity: 8888 },
  { id: "6", book_id: null, chapter_id: null, content: "温故而知新，可以为师矣", translation: "温习旧知识从而获得新体会，这样的人就可以当老师了。", explanation: "强调在复习中创新、在继承中发展的学习理念。", source_display: "《论语·为政》", background_color: "#b45309", is_daily: false, daily_date: null, popularity: 6666 },
  { id: "7", book_id: null, chapter_id: null, content: "千里之行，始于足下", translation: "千里的远行，从脚下第一步开始。", explanation: "比喻伟大的事业都是从第一步开始的，强调实践和积累。", source_display: "《道德经》第六十四章", background_color: "#be185d", is_daily: false, daily_date: null, popularity: 9999 },
  { id: "8", book_id: null, chapter_id: null, content: "老吾老以及人之老，幼吾幼以及人之幼", translation: "尊敬自己的长辈，从而推广到尊敬别人的长辈；爱护自己的孩子，从而推广到爱护别人的孩子。", explanation: "孟子推己及人的仁政思想，由家庭推及社会。", source_display: "《孟子·梁惠王上》", background_color: "#1d4ed8", is_daily: false, daily_date: null, popularity: 7777 },
]

export default function QuotesPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const categories = quoteCategories

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-serif font-bold text-ink-900">金句大全</h1>
          <p className="text-sm text-ink-400 mt-0.5">先贤智慧，字字珠玑</p>
        </div>
        <span className="rounded-full bg-ink-100/80 px-3 py-1 text-xs text-ink-500">
          共 {mockQuotes.length} 条
        </span>
      </div>

      {/* Categories */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setActiveCategory(cat.slug)}
            className={`shrink-0 rounded-lg px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
              activeCategory === cat.slug
                ? "bg-ink-900 text-parchment-50 shadow-sm"
                : "bg-ink-100/60 text-ink-600 hover:bg-ink-200/60 hover:text-ink-900"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Quote grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {mockQuotes.map((quote) => (
          <QuoteCard key={quote.id} quote={quote} />
        ))}
      </div>
    </div>
  )
}

