"use client"

import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"
import { ArrowLeft, MessageSquare } from "lucide-react"

export default function HistoryPage() {
  const { user } = useAuth()
  return (
    <div className="space-y-5">
      <Link href="/profile" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900 transition-colors">
        <ArrowLeft className="h-4 w-4" />返回个人中心
      </Link>
      <h1 className="text-xl font-serif font-bold text-ink-900 flex items-center gap-2">
        <span className="flex h-5 w-1 rounded-full bg-vermillion-500" />
        对话历史
      </h1>
      {!user ? (
        <div className="flex flex-col items-center justify-center py-16 text-ink-400">
          <MessageSquare className="h-10 w-10 mb-3" />
          <p className="text-sm">请先登录</p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-ink-400">
          <MessageSquare className="h-10 w-10 mb-3 text-ink-300" />
          <p className="text-sm text-ink-500 mb-1">还没有对话记录</p>
          <Link href="/ai" className="text-sm text-ink-700 hover:text-ink-900 font-medium transition-colors">去提问</Link>
        </div>
      )}
    </div>
  )
}
