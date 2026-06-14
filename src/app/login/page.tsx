"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { BookOpen } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    router.push("/")
    router.refresh()
  }

  return (
    <div className="mx-auto max-w-sm pt-8 md:pt-20">
      <div className="text-center mb-8">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-900">
          <BookOpen className="h-7 w-7 text-parchment-50" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-ink-900">登录国学通</h1>
        <p className="mt-1 text-sm text-ink-400">欢迎回来，继续探索经典</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">邮箱</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="请输入邮箱"
            required
            className="w-full rounded-xl border border-parchment-200 bg-parchment-50 px-4 py-2.5 text-sm outline-none text-ink-800 placeholder:text-ink-400 transition-all focus:border-ink-300 focus:ring-1 focus:ring-ink-300/40"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">密码</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="请输入密码"
            required
            className="w-full rounded-xl border border-parchment-200 bg-parchment-50 px-4 py-2.5 text-sm outline-none text-ink-800 placeholder:text-ink-400 transition-all focus:border-ink-300 focus:ring-1 focus:ring-ink-300/40"
          />
        </div>

        {error && (
          <div className="rounded-lg bg-vermillion-50 border border-vermillion-200 px-4 py-2.5">
            <p className="text-sm text-vermillion-700">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-medium text-parchment-50 hover:bg-ink-800 disabled:opacity-50 transition-all duration-200 shadow-sm"
        >
          {loading ? "登录中..." : "登录"}
        </button>

        <div className="flex items-center justify-between text-sm pt-1">
          <Link href="/forgot-password" className="text-ink-500 hover:text-ink-900 transition-colors">
            忘记密码？
          </Link>
          <Link href="/register" className="text-ink-700 hover:text-ink-900 font-medium transition-colors">
            没有账号？注册
          </Link>
        </div>
      </form>
    </div>
  )
}
