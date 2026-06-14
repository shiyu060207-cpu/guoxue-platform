import Link from "next/link"
import type { Quote } from "@/types/database"

interface QuoteCardProps {
  quote: Quote
  showActions?: boolean
}

export function QuoteCard({ quote, showActions = true }: QuoteCardProps) {
  return (
    <Link
      href={`/quotes/${quote.id}`}
      className="group relative block rounded-xl border border-parchment-200 bg-parchment-50 p-5 card-hover overflow-hidden"
    >
      {/* Decorative accent bar */}
      <div
        className="absolute left-0 top-0 h-full w-0.5 opacity-60"
        style={{ backgroundColor: quote.background_color }}
      />

      <div className="pl-3">
        <blockquote className="text-lg font-serif font-semibold text-ink-900 leading-relaxed tracking-wide">
          &ldquo;{quote.content}&rdquo;
        </blockquote>
        <p className="mt-2 text-sm text-ink-400">
          —— {quote.source_display ?? "出处不详"}
        </p>
        {quote.translation && (
          <>
            <div className="ink-divider my-3" />
            <p className="text-sm text-ink-600 line-clamp-2 leading-relaxed">
              {quote.translation}
            </p>
          </>
        )}
      </div>
    </Link>
  )
}
