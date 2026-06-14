import Link from "next/link"
import { BookOpen, MessageSquare, Quote, ArrowRight, Sparkles, ChevronRight } from "lucide-react"

// Mock data for demo - will be replaced with Supabase queries
const dailyQuote = {
  id: "1",
  book_id: null,
  chapter_id: null,
  content: "学而时习之，不亦说乎？有朋自远方来，不亦乐乎？人不知而不愠，不亦君子乎？",
  translation: "学习后经常温习，不也很愉快吗？有朋友从远方来，不也很快乐吗？别人不了解我，我也不恼怒，不也是君子吗？",
  explanation: "孔子教导人们要乐于学习、乐于交友、修养自身。",
  source_display: "《论语·学而》",
  background_color: "#92400e",
  is_daily: true,
  daily_date: new Date().toISOString().split("T")[0],
  popularity: 9999,
}

const categories = [
  { name: "经部", slug: "jing", desc: "儒家经典", count: 5, icon: "经" },
  { name: "史部", slug: "shi", desc: "历史典籍", count: 3, icon: "史" },
  { name: "子部", slug: "zi", desc: "诸子百家", count: 4, icon: "子" },
  { name: "集部", slug: "ji", desc: "文学总集", count: 2, icon: "集" },
]

const hotBooks = [
  { id: "1", title: "论语", author: "孔子弟子", dynasty: "春秋", total_chapters: 20, popularity: 9999, description: "儒家最重要的经典之一，记载孔子及其弟子的言行。" },
  { id: "2", title: "道德经", author: "老子", dynasty: "春秋", total_chapters: 81, popularity: 8888, description: "道家哲学经典，阐述道与德的深刻内涵。" },
  { id: "3", title: "孟子", author: "孟子", dynasty: "战国", total_chapters: 14, popularity: 7777, description: "儒家重要经典，记载孟子及其弟子的思想和政治活动。" },
  { id: "4", title: "庄子", author: "庄周", dynasty: "战国", total_chapters: 33, popularity: 6666, description: "道家经典，以寓言故事阐述哲学思想。" },
]

export default function HomePage() {
  return (
    <div className="space-y-10 pb-8">
      {/* ===== Hero Section ===== */}
      <section className="ink-splash relative overflow-hidden rounded-2xl bg-gradient-to-br from-ink-900 via-ink-800 to-ink-700 p-8 md:p-12 text-parchment-50">
        {/* Decorative elements */}
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-ink-600/20 blur-3xl" />
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-vermillion-500/10 blur-2xl" />
        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-[10rem] font-serif text-parchment-50/[0.04] select-none leading-none">
          儒
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-parchment-50/10 px-3.5 py-1 text-xs text-parchment-200 backdrop-blur-sm mb-4">
            <Sparkles className="h-3 w-3" />
            国学智慧 · AI 驱动
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold leading-tight tracking-wide">
            让国学经典
            <br />
            <span className="text-vermillion-300">触手可及</span>
          </h1>
          <p className="mt-3 text-parchment-300/80 text-sm md:text-base max-w-lg leading-relaxed">
            AI 驱动的国学学习平台，以现代视角解读千年智慧，助你轻松读懂经典
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 rounded-xl bg-parchment-50 px-5 py-2.5 text-sm font-medium text-ink-900 hover:bg-parchment-100 transition-all duration-200 shadow-lg shadow-ink-900/20"
            >
              <BookOpen className="h-4 w-4" />
              进入书库
            </Link>
            <Link
              href="/ai"
              className="inline-flex items-center gap-2 rounded-xl border border-parchment-50/20 px-5 py-2.5 text-sm font-medium text-parchment-100 hover:bg-parchment-50/10 transition-all duration-200 backdrop-blur-sm"
            >
              <MessageSquare className="h-4 w-4" />
              AI 问答
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Daily Quote ===== */}
      <section className="animate-fade-up">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-serif font-bold text-ink-900 flex items-center gap-2">
            <span className="flex h-5 w-1 rounded-full bg-vermillion-500" />
            每日金句
          </h2>
          <Link href="/quotes" className="inline-flex items-center gap-0.5 text-xs text-ink-500 hover:text-ink-900 transition-colors font-medium">
            更多 <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="group relative overflow-hidden rounded-xl border border-parchment-200 bg-parchment-50 p-6 md:p-8 card-hover">
          {/* Decorative top line */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-ink-300 via-ink-500 to-ink-300 opacity-60" />

          <div className="flex items-center gap-2 mb-4">
            <div className="h-2 w-12 rounded-full opacity-60" style={{ backgroundColor: dailyQuote.background_color }} />
            <span className="text-[10px] text-ink-400 tracking-wider uppercase">{dailyQuote.daily_date}</span>
          </div>

          <blockquote className="text-xl md:text-2xl font-serif font-semibold text-ink-900 leading-relaxed tracking-wide">
            &ldquo;{dailyQuote.content}&rdquo;
          </blockquote>

          <p className="mt-3 text-sm text-ink-500">
            —— {dailyQuote.source_display}
          </p>

          <div className="ink-divider my-4" />

          <p className="text-sm text-ink-600 leading-relaxed">
            {dailyQuote.translation}
          </p>

          <div className="mt-4">
            <Link
              href="/quotes/"
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-700 hover:text-vermillion-600 transition-colors"
            >
              查看详解 <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Category Quick Entry ===== */}
      <section className="animate-fade-up-delay-1">
        <h2 className="text-base font-serif font-bold text-ink-900 mb-4 flex items-center gap-2">
          <span className="flex h-5 w-1 rounded-full bg-vermillion-500" />
          分类浏览
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/books?category=${cat.slug}`}
              className="group relative rounded-xl border border-parchment-200 bg-parchment-50 p-5 text-center card-hover"
            >
              <div className="text-2xl font-serif font-bold text-ink-700 mb-1.5 group-hover:text-vermillion-600 transition-colors duration-200">
                {cat.icon}
              </div>
              <div className="text-sm font-medium text-ink-800">{cat.name}</div>
              <div className="text-xs text-ink-400 mt-0.5">{cat.desc}</div>
              <div className="mt-2 inline-flex items-center rounded-full bg-ink-100/60 px-2 py-0.5 text-[10px] text-ink-500">
                {cat.count} 部典籍
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== Hot Books ===== */}
      <section className="animate-fade-up-delay-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-serif font-bold text-ink-900 flex items-center gap-2">
            <span className="flex h-5 w-1 rounded-full bg-vermillion-500" />
            热门典籍
          </h2>
          <Link href="/books" className="inline-flex items-center gap-0.5 text-xs text-ink-500 hover:text-ink-900 transition-colors font-medium">
            全部 <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {hotBooks.map((book, i) => (
            <Link
              key={book.id}
              href={`/books/${book.id}`}
              className="group flex gap-4 rounded-xl border border-parchment-200 bg-parchment-50 p-5 card-hover"
            >
              {/* Cover placeholder - enhanced book spine look */}
              <div className="relative flex h-28 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-b from-ink-200 to-ink-300 shadow-inner">
                <div className="absolute left-0 top-0 h-full w-1 bg-ink-400/30" />
                <BookOpen className="h-7 w-7 text-ink-500/60" />
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-ink-400/20 to-transparent" />
              </div>

              <div className="flex flex-col justify-between min-w-0 flex-1">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-serif font-bold text-ink-900 group-hover:text-vermillion-600 transition-colors duration-200">
                      {book.title}
                    </h3>
                    <span className="rounded-full bg-ink-100/80 px-2 py-0.5 text-[10px] text-ink-500">
                      {book.dynasty}
                    </span>
                  </div>
                  <p className="text-xs text-ink-400">{book.author}</p>
                  <p className="mt-1.5 text-sm text-ink-600 line-clamp-2 leading-relaxed">
                    {book.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-ink-400 mt-2">
                  <span>共 {book.total_chapters} 章</span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-1 w-1 rounded-full bg-vermillion-400" />
                    热度 {book.popularity}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== AI Prompt Entry ===== */}
      <section className="animate-fade-up-delay-3 relative overflow-hidden rounded-xl border border-parchment-200 bg-gradient-to-br from-parchment-100 to-parchment-50 p-6 md:p-8">
        <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-ink-900/[0.03] blur-2xl" />

        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-serif font-bold text-ink-900 flex items-center gap-2 text-lg">
              <MessageSquare className="h-5 w-5 text-ink-500" />
              问 AI 国学助手
            </h2>
            <p className="text-sm text-ink-500 leading-relaxed">
              不懂的古文、想了解的历史背景，随时提问
            </p>
          </div>
          <Link
            href="/ai"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-medium text-parchment-50 hover:bg-ink-800 transition-all duration-200 shadow-sm"
          >
            开始对话
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
