"use client"

import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"
import { User, BookOpen, MessageSquare, Heart, Settings, LogOut, LogIn, ChevronRight, Sparkles } from "lucide-react"

export default function ProfilePage() {
  const { user, loading, signOut } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink-300 border-t-ink-900" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-100">
          <User className="h-8 w-8 text-ink-400" />
        </div>
        <p className="text-ink-600 mb-1 font-medium">登录后查看个人中心</p>
        <p className="text-sm text-ink-400 mb-6">收藏金句、对话记录，尽在掌握</p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-medium text-parchment-50 hover:bg-ink-800 transition-all shadow-sm"
        >
          <LogIn className="h-4 w-4" />
          登录
        </Link>
      </div>
    )
  }

  const menuItems = [
    { href: "/profile/favorites", label: "我的收藏", icon: Heart, desc: "收藏的金句" },
    { href: "/profile/history", label: "对话历史", icon: MessageSquare, desc: "AI问答记录" },
  ]

  return (
    <div className="space-y-6">
      {/* User info card */}
      <div className="rounded-xl border border-parchment-200 bg-parchment-50 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-100 text-ink-700 text-xl font-serif font-bold">
            {user.email?.charAt(0).toUpperCase() ?? "U"}
          </div>
          <div>
            <h2 className="font-serif font-bold text-ink-900 text-lg">{user.email}</h2>
            <p className="text-sm text-ink-400 flex items-center gap-1.5 mt-0.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              已登录
            </p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="divide-y divide-parchment-100 rounded-xl border border-parchment-200 bg-parchment-50 overflow-hidden">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between px-4 py-4 hover:bg-ink-100/30 transition-all duration-200 group"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-100/60">
                  <Icon className="h-4.5 w-4.5 text-ink-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink-800 group-hover:text-ink-900">{item.label}</p>
                  <p className="text-xs text-ink-400">{item.desc}</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-ink-300 group-hover:text-ink-500 transition-colors" />
            </Link>
          )
        })}
      </div>

      {/* Logout */}
      <button
        onClick={signOut}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-vermillion-200 bg-vermillion-50 px-4 py-2.5 text-sm text-vermillion-600 hover:bg-vermillion-100 transition-all duration-200"
      >
        <LogOut className="h-4 w-4" />
        退出登录
      </button>
    </div>
  )
}
