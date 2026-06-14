"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Heart, Share2, BookOpen } from "lucide-react"

const mockQuotes: Record<string, any> = {
  "1": { id: "1", content: "学而时习之，不亦说乎？", translation: "学习后经常温习，不也很愉快吗？", explanation: "这是《论语》开篇第一句，孔子以反问的语气表达了对学习的热爱。“学”是获取知识，“习”是温习和实践，二者结合才能真有所得。这句话体现了孔子“学而不厌”的教育理念，也启示我们学习应当是一件快乐的事情。", source_display: "《论语·学而》", background_color: "#78350f", book: "论语", chapter: "学而篇" },
}

export default function QuoteDetailPage() {
  const params = useParams()
  const quote = mockQuotes[params.id as string]

  if (!quote) {
    return <div className="py-20 text-center text-ink-400">金句不存在</div>
  }

  return (
    <div className="space-y-6">
      <Link href="/quotes" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        返回金句大全
      </Link>

      <div className="rounded-2xl border border-parchment-200 bg-parchment-50 p-6 md:p-8">
        {/* Accent bar */}
        <div
          className="h-1 w-16 rounded-full mb-5 opacity-70"
          style={{ backgroundColor: quote.background_color }}
        />

        <blockquote className="text-2xl md:text-3xl font-serif font-bold text-ink-900 leading-relaxed tracking-wide">
          &ldquo;{quote.content}&rdquo;
        </blockquote>
        <p className="mt-3 text-sm text-ink-500">—— {quote.source_display}</p>

        <div className="ink-divider my-6" />

        <div className="space-y-5">
          <div>
            <h3 className="text-xs font-semibold text-ink-500 tracking-wider uppercase mb-2">白话翻译</h3>
            <p className="text-ink-700 leading-relaxed">{quote.translation}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-ink-500 tracking-wider uppercase mb-2">详细解读</h3>
            <p className="text-ink-600 leading-relaxed">{quote.explanation}</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-ink-400">
            <BookOpen className="h-3.5 w-3.5" />
            出自：{quote.book} · {quote.chapter}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 pt-4 border-t border-parchment-200">
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-200 bg-parchment-50 px-4 py-2 text-xs text-ink-600 hover:text-ink-900 hover:border-ink-300 transition-all">
            <Heart className="h-3.5 w-3.5" />
            收藏
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-200 bg-parchment-50 px-4 py-2 text-xs text-ink-600 hover:text-ink-900 hover:border-ink-300 transition-all">
            <Share2 className="h-3.5 w-3.5" />
            分享
          </button>
        </div>
      </div>
    </div>
  )
}
