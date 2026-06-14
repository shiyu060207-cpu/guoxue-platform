import type { Metadata } from "next"
import { Noto_Serif_SC } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/header"
import { BottomNav } from "@/components/layout/bottom-nav"

const notoSerif = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "国学通 - AI 国学学习平台",
  description: "面向大学生的 AI 驱动国学学习平台，让经典触手可及",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${notoSerif.className} antialiased bg-ink-50 text-ink-800`}>
        <Header />
        <main className="mx-auto min-h-screen max-w-5xl pb-20 md:pb-10 px-4 pt-4 md:pt-6">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  )
}
