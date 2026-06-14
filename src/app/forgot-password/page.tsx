"use client"

import { useState } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { BookOpen, ArrowLeft } from "lucide-react"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback`,
    })
    if (!error) setSent(true)
    setLoading(false)
  }

  return (
    <div className="mx-auto max-w-sm pt-8 md:pt-20">
      <div className="text-center mb-8">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-900">
          <BookOpen className="h-7 w-7 text-parchment-50" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-ink-900">重置密码</h1>
        <p className="mt-1 text-sm text-ink-400">输入注册邮箱，接收重置链接</p>
      </div>

      {sent ? (
        <div className="text-center space-y-4">
          <div className="rounded-xl bg-parchment-50 border border-parchment-200 p-6">
            <p className="text-sm text-ink-600">重置链接已发送到您的邮箱，请查收。</p>
          </div>
          <Link href="/login" className="inline-flex items-center gap-1 text-sm text-ink-600 hover:text-ink-900 transition-colors">
            <ArrowLeft className="h-4 w-4" /> 返回登录
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">邮箱</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="请输入注册邮箱"
              required
              className="w-full rounded-xl border border-parchment-200 bg-parchment-50 px-4 py-2.5 text-sm outline-none text-ink-800 placeholder:text-ink-400 transition-all focus:border-ink-300 focus:ring-1 focus:ring-ink-300/40"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-medium text-parchment-50 hover:bg-ink-800 disabled:opacity-50 transition-all duration-200 shadow-sm"
          >
            {loading ? "发送中..." : "发送重置链接"}
          </button>
          <div className="text-center">
            <Link href="/login" className="text-sm text-ink-500 hover:text-ink-900 transition-colors">
              返回登录
            </Link>
          </div>
        </form>
      )}
    </div>
  )
}
