import Link from "next/link"
import { Book } from "@/types/database"
import { BookOpen, ChevronRight } from "lucide-react"

const bookCovers: Record<string, string> = {
  "论语": "/images/books/bg_001.svg",
  "孟子": "/images/books/bg_002.svg",
  "道德经": "/images/books/bg_003.svg",
  "庄子": "/images/books/bg_004.svg",
  "大学": "/images/books/bg_005.svg",
  "中庸": "/images/books/bg_001.svg",
  "诗经": "/images/books/bg_002.svg",
  "史记": "/images/books/bg_003.svg",
  "资治通鉴": "/images/books/bg_004.svg",
  "唐诗三百首": "/images/books/bg_005.svg",
  "宋词三百首": "/images/books/bg_001.svg",
  "周易": "/images/books/bg_005.svg",
}

function getBookCover(title: string): string {
  return bookCovers[title] || "/images/books/bg_001.svg"
}

interface BookCardProps {
  book: Book
}

export function BookCard({ book }: BookCardProps) {
  return (
    <Link
      href={`/books/${book.id}`}
      className="group flex gap-5 rounded-xl border border-parchment-200 bg-parchment-50 p-5 card-hover"
    >
      {/* Cover placeholder */}
      <div className="relative flex h-28 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-b from-ink-200 to-ink-300 shadow-inner">
        <div className="absolute left-0 top-0 h-full w-1 bg-ink-400/30" />
        <BookOpen className="h-7 w-7 text-ink-500/60" />
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-ink-400/20 to-transparent" />
      </div>

      <div className="flex flex-col justify-between min-w-0 flex-1">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="font-serif font-bold text-ink-900 line-clamp-1 group-hover:text-vermillion-600 transition-colors duration-200">
              {book.title}
            </h3>
          </div>
          <p className="text-xs text-ink-400">
            {book.author ? `${book.author}` : "佚名"}
          </p>
          <p className="mt-1.5 text-sm text-ink-600 line-clamp-2 leading-relaxed">
            {book.description ?? "暂无简介"}
          </p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-3 text-[11px] text-ink-400">
            <span>共 {book.total_chapters} 章</span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-1 w-1 rounded-full bg-vermillion-400" />
              热度 {book.popularity}
            </span>
          </div>
          <ChevronRight className="h-4 w-4 text-ink-300 group-hover:text-ink-500 transition-colors" />
        </div>
      </div>
    </Link>
  )
}
