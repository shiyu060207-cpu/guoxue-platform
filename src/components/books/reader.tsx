"use client"

import { useState } from "react"
import Link from "next/link"
import type { Chapter, Paragraph } from "@/types/database"
import { ChevronLeft, ChevronRight, BookOpen, Sun, Moon } from "lucide-react"

interface ReaderProps {
  bookId: string
  bookTitle: string
  chapters: Chapter[]
  currentChapter: Chapter
  paragraphs: Paragraph[]
}

export function Reader({ bookId, bookTitle, chapters, currentChapter, paragraphs }: ReaderProps) {
  const [showTranslation, setShowTranslation] = useState(true)
  const [fontSize, setFontSize] = useState(18)
  const [readerMode, setReaderMode] = useState<"parchment" | "dark">("parchment")

  const currentIndex = chapters.findIndex((c) => c.id === currentChapter.id)
  const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : null
  const nextChapter = currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null

  return (
    <div className={readerMode === "dark" ? "bg-ink-900 text-parchment-200" : "bg-parchment-50 text-ink-800"}>
      <div className={`
        mx-auto max-w-3xl min-h-screen
        ${readerMode === "dark" ? "bg-ink-900" : ""}
        transition-colors duration-300
      `}>
        {/* Toolbar */}
        <div className={`
          sticky top-14 md:top-16 z-40 border-b px-4 py-2.5 backdrop-blur-md
          ${readerMode === "dark" ? "bg-ink-900/95 border-ink-700" : "bg-parchment-50/95 border-parchment-200"}
        `}>
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            <Link
              href={`/books/${bookId}`}
              className="flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              返回
            </Link>

            <div className="flex items-center gap-2">
              {/* Font size controls */}
              <div className="flex items-center gap-1.5 rounded-lg border border-parchment-200 px-2 py-1">
                <button
                  onClick={() => setFontSize((s) => Math.max(14, s - 2))}
                  className="text-xs text-ink-500 hover:text-ink-900 px-1 transition-colors"
                >
                  A−
                </button>
                <span className="text-[10px] text-ink-400 w-6 text-center">{fontSize}</span>
                <button
                  onClick={() => setFontSize((s) => Math.min(28, s + 2))}
                  className="text-xs text-ink-500 hover:text-ink-900 px-1 transition-colors"
                >
                  A+
                </button>
              </div>

              {/* Reader mode toggle */}
              <button
                onClick={() => setReaderMode(readerMode === "parchment" ? "dark" : "parchment")}
                className="rounded-lg border border-parchment-200 p-1.5 text-ink-500 hover:text-ink-900 transition-colors"
              >
                {readerMode === "parchment" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>

              {/* Translation toggle */}
              <button
                onClick={() => setShowTranslation(!showTranslation)}
                className={`
                  rounded-lg border px-3 py-1 text-xs font-medium transition-all
                  ${showTranslation
                    ? "bg-ink-900 text-parchment-50 border-ink-900"
                    : "border-parchment-200 text-ink-500 hover:text-ink-900"
                  }
                `}
              >
                白话
              </button>
            </div>
          </div>
        </div>

        {/* Chapter title */}
        <div className="px-4 pt-8 pb-6 text-center">
          <h2 className="font-serif text-xl font-bold tracking-wide">{currentChapter.title}</h2>
          <p className={`mt-1 text-sm ${readerMode === "dark" ? "text-ink-400" : "text-ink-400"}`}>
            {bookTitle} · 第 {currentChapter.chapter_number} 章
          </p>
        </div>

        {/* Content */}
        <div className="px-4 md:px-8 pb-8 space-y-6 reading-content">
          {paragraphs.map((p) => (
            <div key={p.id} className="leading-relaxed" style={{ fontSize: `${fontSize}px` }}>
              <p className="font-serif tracking-wide leading-loose">{p.original_text}</p>
              {showTranslation && p.translation && (
                <p className={`
                  mt-2 text-base border-l-2 pl-4 leading-relaxed
                  ${readerMode === "dark" ? "text-ink-400 border-ink-600" : "text-ink-500 border-ink-300"}
                `}>
                  {p.translation}
                </p>
              )}
              {p.notes && (
                <p className={`mt-1 text-xs ${readerMode === "dark" ? "text-ink-500" : "text-ink-400"}`}>
                  注：{p.notes}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className={`
          sticky bottom-0 md:bottom-0 border-t px-4 py-3
          ${readerMode === "dark" ? "bg-ink-900 border-ink-700" : "bg-parchment-50 border-parchment-200"}
        `}>
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {prevChapter ? (
              <Link
                href={`/books/${bookId}/read/${prevChapter.chapter_number}`}
                className="flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">{prevChapter.title}</span>
                <span className="sm:hidden">上一章</span>
              </Link>
            ) : (
              <div />
            )}

            <span className={`text-xs ${readerMode === "dark" ? "text-ink-500" : "text-ink-400"}`}>
              {currentIndex + 1} / {chapters.length}
            </span>

            {nextChapter ? (
              <Link
                href={`/books/${bookId}/read/${nextChapter.chapter_number}`}
                className="flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900 transition-colors"
              >
                <span className="hidden sm:inline">{nextChapter.title}</span>
                <span className="sm:hidden">下一章</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
