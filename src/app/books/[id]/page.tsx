"use client"

import { useParams, notFound } from "next/navigation"
import Link from "next/link"
import { useState } from "react"
import { BookOpen, ChevronRight, ArrowLeft, MessageSquare, Send, Bot, User } from "lucide-react"

const bookCovers: Record<string, string> = {
  "论语":"/images/books/bg_001.svg","孟子":"/images/books/bg_002.svg","道德经":"/images/books/bg_003.svg","庄子":"/images/books/bg_004.svg","大学":"/images/books/bg_005.svg","中庸":"/images/books/bg_001.svg","诗经":"/images/books/bg_002.svg","史记":"/images/books/bg_003.svg","资治通鉴":"/images/books/bg_004.svg","唐诗三百首":"/images/books/bg_005.svg","宋词三百首":"/images/books/bg_001.svg",
}
function getBookCover(title: string): string { return bookCovers[title] || "/images/books/bg_001.svg" }

const mockBooks: Record<string, { id: string; title: string; author: string; dynasty: string; description: string; total_chapters: number; popularity: number; category_name: string }> = {
  "1": { id: "1", title: "论语", author: "孔子弟子及再传弟子", dynasty: "春秋", description: "《论语》是儒家学派的经典著作之一，由孔子的弟子及其再传弟子编撰而成。它以语录体和对话文体为主，记录了孔子及其弟子的言行，集中体现了孔子的政治主张、伦理思想、道德观念及教育原则等。与《大学》《中庸》《孟子》并称四书。", total_chapters: 20, popularity: 9999, category_name: "经" },
  "2": { id: "2", title: "孟子", author: "孟子", dynasty: "战国", description: "《孟子》是儒家经典著作，记载了孟子及其弟子的政治、教育、哲学、伦理等思想观点和政治活动。全书共七篇十四卷，以对话体为主，文风气势磅礴，论证严密。", total_chapters: 14, popularity: 7777, category_name: "经" },
  "3": { id: "3", title: "道德经", author: "老子", dynasty: "春秋", description: "《道德经》是道家哲学思想的重要来源，以道为核心概念，论述了宇宙、人生、政治等诸多领域。全文共八十一章，五千余言。", total_chapters: 81, popularity: 8888, category_name: "子" },
  "4": { id: "4", title: "庄子", author: "庄周", dynasty: "战国", description: "《庄子》是道家经典之一，又名《南华真经》。庄周及其后学所著，以寓言故事阐述哲学思想，想象瑰丽奇特，文笔汪洋恣肆。", total_chapters: 33, popularity: 6666, category_name: "子" },
  "5": { id: "5", title: "大学", author: "曾子", dynasty: "春秋", description: "《大学》原为《礼记》中的一篇，提出三纲领和八条目，是儒家政治哲学的重要经典。", total_chapters: 6, popularity: 5555, category_name: "经" },
  "6": { id: "6", title: "中庸", author: "子思", dynasty: "战国", description: "《中庸》原为《礼记》中的一篇，阐述中庸之道，强调中和诚明的哲学思想。", total_chapters: 33, popularity: 4444, category_name: "经" },
  "7": { id: "7", title: "诗经", author: "佚名", dynasty: "周代", description: "《诗经》是中国最早的诗歌总集，收录西周初年至春秋中叶的诗歌共305篇。", total_chapters: 305, popularity: 8888, category_name: "经" },
  "8": { id: "8", title: "史记", author: "司马迁", dynasty: "西汉", description: "《史记》是中国第一部纪传体通史，记载了从黄帝到汉武帝约3000年的历史，共130篇。", total_chapters: 130, popularity: 7777, category_name: "史" },
  "9": { id: "9", title: "资治通鉴", author: "司马光", dynasty: "北宋", description: "《资治通鉴》是中国第一部编年体通史，记载了从战国到五代共1362年的历史。", total_chapters: 294, popularity: 5555, category_name: "史" },
  "10": { id: "10", title: "唐诗三百首", author: "蘅塘退士", dynasty: "清", description: "《唐诗三百首》是流传最广的唐诗选本，收录77位诗人的310首诗作。", total_chapters: 8, popularity: 9999, category_name: "集" },
  "11": { id: "11", title: "宋词三百首", author: "朱孝臧", dynasty: "清", description: "《宋词三百首》收录两宋词人代表性作品约300首，涵盖婉约、豪放等不同风格。", total_chapters: 8, popularity: 6666, category_name: "集" },
  "12": { id: "12", title: "周易", author: "伏羲/周文王/孔子", dynasty: "商周", description: "《周易》是中国传统思想文化中自然哲学与伦理实践的根源，被誉为群经之首。包含六十四卦及卦爻辞，阐述了宇宙万物变化发展的规律。", total_chapters: 64, popularity: 8888, category_name: "经" },
}

const chaptersByBook: Record<string, { id: string; title: string; chapter_number: number }[]> = {
  "1": [
    { id: "1-c1", title: "学而篇第一", chapter_number: 1 },
    { id: "1-c2", title: "为政篇第二", chapter_number: 2 },
    { id: "1-c3", title: "八佾篇第三", chapter_number: 3 },
    { id: "1-c4", title: "里仁篇第四", chapter_number: 4 },
    { id: "1-c5", title: "公冶长篇第五", chapter_number: 5 },
    { id: "1-c6", title: "雍也篇第六", chapter_number: 6 },
    { id: "1-c7", title: "述而篇第七", chapter_number: 7 },
    { id: "1-c8", title: "泰伯篇第八", chapter_number: 8 },
    { id: "1-c9", title: "子罕篇第九", chapter_number: 9 },
    { id: "1-c10", title: "乡党篇第十", chapter_number: 10 },
    { id: "1-c11", title: "先进篇第十一", chapter_number: 11 },
    { id: "1-c12", title: "颜渊篇第十二", chapter_number: 12 },
    { id: "1-c13", title: "子路篇第十三", chapter_number: 13 },
    { id: "1-c14", title: "宪问篇第十四", chapter_number: 14 },
    { id: "1-c15", title: "卫灵公篇第十五", chapter_number: 15 },
    { id: "1-c16", title: "季氏篇第十六", chapter_number: 16 },
    { id: "1-c17", title: "阳货篇第十七", chapter_number: 17 },
    { id: "1-c18", title: "微子篇第十八", chapter_number: 18 },
    { id: "1-c19", title: "子张篇第十九", chapter_number: 19 },
    { id: "1-c20", title: "尧曰篇第二十", chapter_number: 20 }
  ],
  "2": [
    { id: "2-c1", title: "梁惠王章句上", chapter_number: 1 },
    { id: "2-c2", title: "梁惠王章句下", chapter_number: 2 },
    { id: "2-c3", title: "公孙丑章句上", chapter_number: 3 },
    { id: "2-c4", title: "公孙丑章句下", chapter_number: 4 },
    { id: "2-c5", title: "滕文公章句上", chapter_number: 5 },
    { id: "2-c6", title: "滕文公章句下", chapter_number: 6 },
    { id: "2-c7", title: "离娄章句上", chapter_number: 7 },
    { id: "2-c8", title: "离娄章句下", chapter_number: 8 },
    { id: "2-c9", title: "万章章句上", chapter_number: 9 },
    { id: "2-c10", title: "万章章句下", chapter_number: 10 },
    { id: "2-c11", title: "告子章句上", chapter_number: 11 },
    { id: "2-c12", title: "告子章句下", chapter_number: 12 },
    { id: "2-c13", title: "尽心章句上", chapter_number: 13 },
    { id: "2-c14", title: "尽心章句下", chapter_number: 14 }
  ],
  "3": [
    { id: "3-c1", title: "第一章", chapter_number: 1 },
    { id: "3-c2", title: "第二章", chapter_number: 2 },
    { id: "3-c3", title: "第三章", chapter_number: 3 },
    { id: "3-c4", title: "第四章", chapter_number: 4 },
    { id: "3-c5", title: "第五章", chapter_number: 5 },
    { id: "3-c6", title: "第六章", chapter_number: 6 },
    { id: "3-c7", title: "第七章", chapter_number: 7 },
    { id: "3-c8", title: "第八章", chapter_number: 8 },
    { id: "3-c9", title: "第九章", chapter_number: 9 },
    { id: "3-c10", title: "第十章", chapter_number: 10 }
  ],
  "4": [
    { id: "4-c1", title: "逍遥游", chapter_number: 1 },
    { id: "4-c2", title: "齐物论", chapter_number: 2 },
    { id: "4-c3", title: "养生主", chapter_number: 3 },
    { id: "4-c4", title: "人间世", chapter_number: 4 },
    { id: "4-c5", title: "德充符", chapter_number: 5 }
  ],
  "5": [
    { id: "5-c1", title: "大学之道", chapter_number: 1 },
    { id: "5-c2", title: "诚意正心", chapter_number: 2 },
    { id: "5-c3", title: "修身齐家", chapter_number: 3 },
    { id: "5-c4", title: "齐家治国", chapter_number: 4 },
    { id: "5-c5", title: "治国平天下", chapter_number: 5 },
    { id: "5-c6", title: "絜矩之道", chapter_number: 6 }
  ],
  "6": [
    { id: "6-c1", title: "天命之谓性", chapter_number: 1 },
    { id: "6-c2", title: "君子中庸", chapter_number: 2 },
    { id: "6-c3", title: "中庸其至", chapter_number: 3 },
    { id: "6-c4", title: "道之不行", chapter_number: 4 },
    { id: "6-c5", title: "道其不行", chapter_number: 5 }
  ],
  "7": [
    { id: "7-c1", title: "关雎", chapter_number: 1 },
    { id: "7-c2", title: "卷耳", chapter_number: 2 },
    { id: "7-c3", title: "桃夭", chapter_number: 3 },
    { id: "7-c4", title: "芣苢", chapter_number: 4 },
    { id: "7-c5", title: "汉广", chapter_number: 5 },
    { id: "7-c6", title: "鹊巢", chapter_number: 6 },
    { id: "7-c7", title: "草虫", chapter_number: 7 },
    { id: "7-c8", title: "甘棠", chapter_number: 8 },
    { id: "7-c9", title: "行露", chapter_number: 9 },
    { id: "7-c10", title: "小星", chapter_number: 10 },
    { id: "7-c11", title: "江有汜", chapter_number: 11 },
    { id: "7-c12", title: "野有死麕", chapter_number: 12 },
    { id: "7-c13", title: "柏舟", chapter_number: 13 },
    { id: "7-c14", title: "绿衣", chapter_number: 14 },
    { id: "7-c15", title: "燕燕", chapter_number: 15 },
    { id: "7-c16", title: "日月", chapter_number: 16 },
    { id: "7-c17", title: "终风", chapter_number: 17 },
    { id: "7-c18", title: "击鼓", chapter_number: 18 },
    { id: "7-c19", title: "凯风", chapter_number: 19 },
    { id: "7-c20", title: "雄雉", chapter_number: 20 }
  ],
  "8": [
    { id: "8-c1", title: "五帝本纪", chapter_number: 1 },
    { id: "8-c2", title: "夏本纪", chapter_number: 2 },
    { id: "8-c3", title: "殷本纪", chapter_number: 3 },
    { id: "8-c4", title: "周本纪", chapter_number: 4 },
    { id: "8-c5", title: "秦本纪", chapter_number: 5 }
  ],
  "9": [
    { id: "9-c1", title: "周纪一", chapter_number: 1 },
    { id: "9-c2", title: "周纪二", chapter_number: 2 },
    { id: "9-c3", title: "秦纪一", chapter_number: 3 },
    { id: "9-c4", title: "秦纪二", chapter_number: 4 },
    { id: "9-c5", title: "汉纪一", chapter_number: 5 }
  ],
  "10": [
    { id: "10-c1", title: "五言古诗", chapter_number: 1 },
    { id: "10-c2", title: "七言古诗", chapter_number: 2 },
    { id: "10-c3", title: "五言律诗", chapter_number: 3 },
    { id: "10-c4", title: "七言律诗", chapter_number: 4 },
    { id: "10-c5", title: "五言绝句", chapter_number: 5 },
    { id: "10-c6", title: "七言绝句", chapter_number: 6 },
    { id: "10-c7", title: "乐府", chapter_number: 7 },
    { id: "10-c8", title: "其他", chapter_number: 8 }
  ],
  "11": [
    { id: "11-c1", title: "婉约派", chapter_number: 1 },
    { id: "11-c2", title: "豪放派", chapter_number: 2 },
    { id: "11-c3", title: "花间派", chapter_number: 3 },
    { id: "11-c4", title: "格律派", chapter_number: 4 },
    { id: "11-c5", title: "其他", chapter_number: 5 }
  ],
  "12": [
    { id: "12-c1", title: "乾卦第一", chapter_number: 1 },
    { id: "12-c2", title: "坤卦第二", chapter_number: 2 },
    { id: "12-c3", title: "屯卦第三", chapter_number: 3 },
    { id: "12-c4", title: "蒙卦第四", chapter_number: 4 },
    { id: "12-c5", title: "需卦第五", chapter_number: 5 },
    { id: "12-c6", title: "讼卦第六", chapter_number: 6 },
    { id: "12-c7", title: "师卦第七", chapter_number: 7 },
    { id: "12-c8", title: "比卦第八", chapter_number: 8 },
    { id: "12-c9", title: "小畜卦第九", chapter_number: 9 },
    { id: "12-c10", title: "履卦第十", chapter_number: 10 },
    { id: "12-c11", title: "泰卦第十一", chapter_number: 11 },
    { id: "12-c12", title: "否卦第十二", chapter_number: 12 },
    { id: "12-c13", title: "同人卦第十三", chapter_number: 13 },
    { id: "12-c14", title: "大有卦第十四", chapter_number: 14 },
    { id: "12-c15", title: "谦卦第十五", chapter_number: 15 },
    { id: "12-c16", title: "豫卦第十六", chapter_number: 16 },
    { id: "12-c17", title: "随卦第十七", chapter_number: 17 },
    { id: "12-c18", title: "蛊卦第十八", chapter_number: 18 },
    { id: "12-c19", title: "临卦第十九", chapter_number: 19 },
    { id: "12-c20", title: "观卦第二十", chapter_number: 20 }
  ]
};

export default function BookDetailPage() {
  const params = useParams()
  const bookId = params.id as string
  const book = mockBooks[bookId as keyof typeof mockBooks]
  const chapters = chaptersByBook[bookId as keyof typeof chaptersByBook] ?? []
  const [aiInput, setAiInput] = useState("")
  const [aiMessages, setAiMessages] = useState<{ role: string; content: string }[]>([])

  if (!book) {
    notFound()
  }

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link href="/books" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        返回书库
      </Link>

      {/* Desktop: left content + right AI sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Book info + chapters */}
        <div className="lg:col-span-2 space-y-5">
          {/* Book header */}
          <div className="flex gap-6">
            <div className="hidden md:flex relative h-44 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-ink-200 to-ink-300 shadow-inner">
              <div className="absolute left-0 top-0 h-full w-1.5 bg-ink-400/30" />
              <BookOpen className="relative h-10 w-10 text-ink-500/60" />
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-ink-400/20 to-transparent" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="rounded-md bg-ink-100/80 px-2.5 py-0.5 text-xs font-medium text-ink-600">
                  {book.category_name}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-ink-900">{book.title}</h1>
              <p className="mt-1 text-sm text-ink-500">{book.author} · {book.dynasty}</p>
              <p className="mt-3 text-sm text-ink-600 leading-relaxed">{book.description}</p>
              <div className="mt-4 flex items-center gap-4 text-xs text-ink-400">
                <span className="flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" />共 {book.total_chapters} 章
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-vermillion-400" />
                  热度 {book.popularity}
                </span>
              </div>
            </div>
          </div>

          {/* Read button */}
          <Link
            href={`/books/${book.id}/read`}
            className="flex items-center justify-center gap-2 rounded-xl bg-ink-900 px-6 py-3 text-parchment-50 font-medium hover:bg-ink-800 transition-all duration-200 shadow-sm"
          >
            <BookOpen className="h-5 w-5" />
            开始阅读
          </Link>

          {/* Chapter list */}
          <section>
            <h2 className="text-base font-serif font-bold text-ink-900 mb-3 flex items-center gap-2">
              <span className="flex h-4 w-1 rounded-full bg-vermillion-500" />
              目录
            </h2>
            <div className="divide-y divide-parchment-100 rounded-xl border border-parchment-200 bg-parchment-50 overflow-hidden">
              {chapters.length <= 20 ? (
                chapters.map((ch) => (
                  <Link
                    key={ch.id}
                    href={`/books/${book.id}/read/${ch.chapter_number}`}
                    className="flex items-center justify-between px-4 py-3 text-sm text-ink-600 hover:bg-ink-100/40 hover:text-ink-900 transition-all duration-200"
                  >
                    <span className="font-medium">{ch.title}</span>
                    <ChevronRight className="h-4 w-4 text-ink-300" />
                  </Link>
                ))
              ) : (
                <>
                  {chapters.slice(0, 20).map((ch) => (
                    <Link
                      key={ch.id}
                      href={`/books/${book.id}/read/${ch.chapter_number}`}
                      className="flex items-center justify-between px-4 py-3 text-sm text-ink-600 hover:bg-ink-100/40 hover:text-ink-900 transition-all duration-200"
                    >
                      <span className="font-medium">{ch.title}</span>
                      <ChevronRight className="h-4 w-4 text-ink-300" />
                    </Link>
                  ))}
                  {chapters.length > 20 && (
                    <Link
                      href={`/books/${book.id}/read/1`}
                      className="flex items-center justify-center px-4 py-3 text-xs text-ink-400 hover:bg-ink-100/40 hover:text-ink-600 transition-all"
                    >
                      共 {chapters.length} 章，从第一章开始阅读 →
                    </Link>
                  )}
                </>
              )}
            </div>
          </section>
        </div>

        {/* Right: AI chat sidebar (desktop only) */}
        <div className="hidden lg:block">
          <div className="sticky top-20 rounded-xl border border-parchment-200 bg-parchment-50 overflow-hidden flex flex-col" style={{ maxHeight: "calc(100vh - 120px)" }}>
            {/* Chat header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-parchment-200 bg-parchment-100/50">
              <Bot className="h-4 w-4 text-ink-500" />
              <span className="text-sm font-medium text-ink-800">AI 问书</span>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scroll">
              {aiMessages.length === 0 && (
                <div className="text-center py-8">
                  <MessageSquare className="h-8 w-8 text-ink-300 mx-auto mb-2" />
                  <p className="text-xs text-ink-400">询问关于{book.title}的问题</p>
                </div>
              )}
              {aiMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} message-enter`}>
                  <div className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-ink-900 text-parchment-50"
                      : "bg-ink-100/60 text-ink-700"
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-parchment-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder={`问一个关于${book.title}的问题...`}
                  className="flex-1 rounded-lg border border-parchment-200 bg-parchment-50 px-3 py-2 text-xs outline-none text-ink-800 placeholder:text-ink-400 focus:border-ink-300 transition-all"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && aiInput.trim()) {
                      setAiMessages([...aiMessages, { role: "user", content: aiInput }, { role: "assistant", content: `关于"—${book.title}—"的"${aiInput}"问题，这是一段示例回答。实际部署时连接 AI API。` }])
                      setAiInput("")
                    }
                  }}
                />
                <button
                  onClick={() => {
                    if (aiInput.trim()) {
                      setAiMessages([...aiMessages, { role: "user", content: aiInput }, { role: "assistant", content: `关于"—${book.title}—"的"${aiInput}"问题，这是一段示例回答。实际部署时连接 AI API。` }])
                      setAiInput("")
                    }
                  }}
                  className="rounded-lg bg-ink-900 p-2 text-parchment-50 hover:bg-ink-800 transition-all"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
