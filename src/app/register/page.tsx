"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { BookOpen } from "lucide-react"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    if (password.length < 6) {
      setError("密码至少需要 6 个字符")
      setLoading(false)
      return
    }

    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    router.push("/login?registered=true")
  }

  return (
    <div className="mx-auto max-w-sm pt-8 md:pt-20">
      <div className="text-center mb-8">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-900">
          <BookOpen className="h-7 w-7 text-parchment-50" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-ink-900">注册国学通</h1>
        <p className="mt-1 text-sm text-ink-400">开启国学之旅</p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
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
            placeholder="至少 6 个字符"
            required
            minLength={6}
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
          {loading ? "注册中..." : "注册"}
        </button>

        <p className="text-center text-sm text-ink-500 pt-1">
          已有账号？{" "}
          <Link href="/login" className="text-ink-700 hover:text-ink-900 font-medium transition-colors">
            登录
          </Link>
        </p>
      </form>
    </div>
  )
}
