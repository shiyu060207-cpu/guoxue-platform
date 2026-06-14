"use client"

import Link from "next/link"
import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { cn } from "@/lib/utils"
import { BookOpen, MessageSquare, Quote, User, LogIn, Menu, X } from "lucide-react"

const navItems = [
  { href: "/books", label: "书库", icon: BookOpen },
  { href: "/ai", label: "AI问答", icon: MessageSquare },
  { href: "/quotes", label: "金句", icon: Quote },
]

export function Header() {
  const { user, loading } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-ink-100/80 bg-parchment-50/95 backdrop-blur-md supports-[backdrop-filter]:bg-parchment-50/80">
      <div className="mx-auto flex h-14 md:h-16 max-w-5xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900 text-parchment-50 group-hover:bg-vermillion-600 transition-colors duration-300">
            <BookOpen className="h-4 w-4" />
          </div>
          <span className="font-serif text-lg font-bold tracking-wide text-ink-900">
            国学通
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm text-ink-600 hover:text-ink-900 hover:bg-ink-100/60 transition-all duration-200"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Auth */}
        <div className="hidden md:flex items-center gap-2">
          {loading ? null : user ? (
            <Link
              href="/profile"
              className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm text-ink-600 hover:text-ink-900 hover:bg-ink-100/60 transition-all duration-200"
            >
              <User className="h-4 w-4" />
              我的
            </Link>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-800 transition-all duration-200"
            >
              <LogIn className="h-4 w-4" />
              登录
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden rounded-lg p-2 text-ink-600 hover:text-ink-900 hover:bg-ink-100/60 transition-all"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile nav */}
      <div className={cn("md:hidden border-t border-ink-100/60 overflow-hidden transition-all duration-300", mobileOpen ? "max-h-72" : "max-h-0")}>
        <nav className="flex flex-col px-4 py-2 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-600 hover:text-ink-900 hover:bg-ink-100/60 transition-all"
                onClick={() => setMobileOpen(false)}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })}
          <div className="ink-divider my-1" />
          {user ? (
            <Link href="/profile" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-600 hover:text-ink-900 hover:bg-ink-100/60 transition-all" onClick={() => setMobileOpen(false)}>
              <User className="h-4 w-4" /> 我的
            </Link>
          ) : (
            <Link href="/login" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-900 font-medium hover:bg-ink-100/60 transition-all" onClick={() => setMobileOpen(false)}>
              <LogIn className="h-4 w-4" /> 登录
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
