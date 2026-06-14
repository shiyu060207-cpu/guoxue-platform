"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { BookOpen, MessageSquare, Quote, User, Home } from "lucide-react"

const items = [
  { href: "/", label: "首页", icon: Home },
  { href: "/books", label: "书库", icon: BookOpen },
  { href: "/ai", label: "AI问答", icon: MessageSquare },
  { href: "/quotes", label: "金句", icon: Quote },
  { href: "/profile", label: "我的", icon: User },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-ink-100/80 bg-parchment-50/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-lg items-center justify-around px-2">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/"))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] transition-all duration-200 relative",
                isActive ? "text-ink-900" : "text-ink-400 hover:text-ink-600"
              )}
            >
              {isActive && (
                <span className="absolute -top-px left-1/2 -translate-x-1/2 h-0.5 w-6 rounded-full bg-ink-900" />
              )}
              <Icon className={cn("h-5 w-5 transition-all", isActive && "scale-110")} />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
