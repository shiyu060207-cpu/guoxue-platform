"use client"

import { cn } from "@/lib/utils"

interface Category {
  name: string
  slug: string
}

const categories: Category[] = [
  { name: "全部", slug: "all" },
  { name: "经", slug: "jing" },
  { name: "史", slug: "shi" },
  { name: "子", slug: "zi" },
  { name: "集", slug: "ji" },
]

interface CategoryTabsProps {
  active: string
  onChange: (slug: string) => void
}

export function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onChange(cat.slug)}
          className={cn(
            "shrink-0 rounded-lg px-4 py-1.5 text-sm font-medium transition-all duration-200",
            active === cat.slug
              ? "bg-ink-900 text-parchment-50 shadow-sm"
              : "bg-ink-100/60 text-ink-600 hover:bg-ink-200/60 hover:text-ink-900"
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}
