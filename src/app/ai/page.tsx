'use client'

import { useState, useRef, useEffect } from 'react'
import { useAIChat, type ChatMessage } from '@/hooks/use-ai-chat'
import {
  MessageSquare,
  Send,
  Bot,
  User,
  Trash2,
  Copy,
  StopCircle,
  RefreshCw,
  AlertCircle,
  Sparkles,
  ChevronDown,
} from 'lucide-react'

const suggestedQuestions = [
  '什么是"仁"？孔子如何解释？',
  '将"道可道，非常道"翻译成白话',
  '《论语》的成书背景是什么？',
  '如何入门学习《周易》？',
]

function TypingDots() {
  return (
    <div className="flex gap-1.5 py-1">
      <span className="h-2 w-2 rounded-full bg-ink-400 thinking-dot" />
      <span className="h-2 w-2 rounded-full bg-ink-400 thinking-dot" />
      <span className="h-2 w-2 rounded-full bg-ink-400 thinking-dot" />
    </div>
  )
}

function MarkdownContent({ content }: { content: string }) {
  const segments = content.split('\n')
  return (
    <div className="space-y-1.5">
      {segments.map((segment, i) => {
        if (segment.startsWith('**') && segment.endsWith('**')) {
          return (
            <p key={i} className="font-bold text-ink-900">
              {segment.slice(2, -2)}
            </p>
          )
        }
        if (segment.startsWith('## ')) {
          return (
            <p key={i} className="text-base font-bold text-ink-700">
              {segment.slice(3)}
            </p>
          )
        }
        if (segment.startsWith('- ')) {
          return (
            <p key={i} className="pl-3 text-ink-600">
              • {segment.slice(2)}
            </p>
          )
        }
        if (segment.match(/^\d+\. /)) {
          return (
            <p key={i} className="pl-3 text-ink-600">
              {segment}
            </p>
          )
        }
        if (segment === '') {
          return <div key={i} className="h-1" />
        }
        return (
          <p key={i} className="text-ink-600 leading-relaxed">
            {segment}
          </p>
        )
      })}
    </div>
  )
}

function ChatMessageItem({ message }: { message: ChatMessage }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = message.content
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const isUser = message.role === 'user'
  const hasError = !!message.error

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''} message-enter`}>
      {/* Avatar */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center ${
          isUser
            ? 'rounded-lg bg-ink-900 text-parchment-50'
            : hasError
              ? 'rounded-lg bg-vermillion-100 text-vermillion-600'
              : 'rounded-lg bg-ink-100 text-ink-600'
        }`}
      >
        {isUser ? (
          <User className="h-4 w-4" />
        ) : hasError ? (
          <AlertCircle className="h-4 w-4" />
        ) : (
          <Bot className="h-4 w-4" />
        )}
      </div>

      {/* Bubble */}
      <div className={`max-w-[80%] md:max-w-[70%] space-y-1 ${isUser ? 'items-end' : 'items-start'}`}>
        <p className={`text-[10px] font-medium tracking-wide ${isUser ? 'text-right text-ink-400' : 'text-ink-400'}`}>
          {isUser ? '你' : 'AI 国学助手'}
        </p>

        <div
          className={`relative rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            isUser
              ? 'bg-ink-900 text-parchment-50 rounded-tr-sm'
              : hasError
                ? 'bg-vermillion-50 border border-vermillion-200 text-vermillion-700 rounded-tl-sm'
                : 'bg-parchment-100 border border-parchment-200 text-ink-800 rounded-tl-sm'
          }`}
        >
          {message.isStreaming && !message.content ? (
            <div className="flex items-center gap-2">
              <TypingDots />
              <span className="text-xs text-ink-400 animate-pulse">思考中</span>
            </div>
          ) : isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : hasError ? (
            <div className="flex items-start gap-2">
              <p className="text-sm">{message.error}</p>
            </div>
          ) : (
            <MarkdownContent content={message.content} />
          )}
        </div>

        {/* Actions */}
        {!isUser && !message.isStreaming && message.content && !hasError && (
          <div className={`flex items-center gap-2 px-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-[10px] text-ink-400 hover:text-ink-700 transition-colors"
            >
              <Copy className="h-3 w-3" />
              {copied ? '已复制' : '复制'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function AIPage() {
  const { messages, isLoading, sendMessage, stopStreaming, retryLast, clearMessages } = useAIChat()
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim() || isLoading) return
    sendMessage(input.trim())
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col pb-4" style={{ height: 'calc(100vh - 120px)' }}>
      {/* Chat Header */}
      <div className="flex items-center justify-between pb-3 border-b border-parchment-200">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-100">
            <Bot className="h-5 w-5 text-ink-600" />
          </div>
          <div>
            <h1 className="text-base font-serif font-bold text-ink-900">AI 国学助手</h1>
            <p className="text-[11px] text-ink-400">由人工智能驱动，为你解读经典</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <button
              onClick={clearMessages}
              className="rounded-lg p-2 text-ink-400 hover:text-vermillion-600 hover:bg-vermillion-50 transition-all"
              title="清空对话"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-5 chat-scroll">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            {/* Empty state */}
            <div className="mb-6">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-100">
                <MessageSquare className="h-8 w-8 text-ink-400" />
              </div>
              <h2 className="text-lg font-serif font-bold text-ink-900 mb-1">
                有什么想了解的国学问题？
              </h2>
              <p className="text-sm text-ink-400 max-w-sm mx-auto leading-relaxed">
                无论是古文翻译、名句解读，还是典籍背景知识，都可以问我
              </p>
            </div>

            {/* Capabilities */}
            <div className="mb-6 w-full max-w-sm bg-parchment-50 rounded-xl border border-parchment-200 p-4">
              <p className="text-xs font-medium text-ink-500 mb-2.5 tracking-wide">我可以帮你</p>
              <div className="space-y-2">
                {[
                  { label: '翻译古文', desc: '把文言文变成白话文' },
                  { label: '解释名句', desc: '解读经典语录的含义' },
                  { label: '了解背景', desc: '查询典籍和历史知识' },
                  { label: '学习方法', desc: '获得国学入门建议' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5">
                    <span className="flex h-1.5 w-1.5 shrink-0 rounded-full bg-ink-300" />
                    <div className="text-left">
                      <span className="text-xs font-medium text-ink-700">{item.label}</span>
                      <span className="text-xs text-ink-400 ml-1.5">— {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested questions */}
            <div className="w-full max-w-sm">
              <p className="text-xs font-medium text-ink-500 mb-2.5 tracking-wide">推荐问题</p>
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => {
                      setInput(q)
                      inputRef.current?.focus()
                    }}
                    className="rounded-lg border border-parchment-200 bg-parchment-50 px-3.5 py-2 text-xs text-ink-600 hover:text-ink-900 hover:border-ink-300 hover:bg-parchment-100 transition-all duration-200"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <ChatMessageItem key={msg.id} message={msg} />
            ))}

            {/* Retry button for last error */}
            {messages.length > 0 &&
              messages[messages.length - 1]?.error && (
                <div className="flex justify-center">
                  <button
                    onClick={retryLast}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-200 bg-parchment-50 px-4 py-2 text-xs text-ink-600 hover:bg-parchment-100 hover:border-ink-300 transition-all"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    重新提问
                  </button>
                </div>
              )}

            {/* Scroll to bottom button */}
            {messages.length > 2 && (
              <div className="flex justify-center pt-2">
                <button
                  onClick={scrollToBottom}
                  className="rounded-full border border-parchment-200 bg-parchment-50 p-1.5 text-ink-400 hover:text-ink-600 hover:bg-parchment-100 shadow-sm transition-all"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="pt-3 border-t border-parchment-200">
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入你的国学问题..."
              disabled={isLoading}
              className="w-full rounded-xl border border-parchment-200 bg-parchment-50 px-4 py-3 text-sm outline-none text-ink-800 placeholder:text-ink-400 transition-all focus:border-ink-300 focus:ring-1 focus:ring-ink-300/40 focus:bg-parchment-50 disabled:opacity-50"
            />
          </div>

          {isLoading ? (
            <button
              onClick={stopStreaming}
              className="flex items-center gap-1.5 rounded-xl bg-vermillion-500 px-4 py-3 text-sm font-medium text-white hover:bg-vermillion-600 transition-all shadow-sm"
            >
              <StopCircle className="h-4 w-4" />
              <span className="hidden sm:inline">停止</span>
            </button>
          ) : (
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="flex items-center gap-1.5 rounded-xl bg-ink-900 px-4 py-3 text-sm font-medium text-parchment-50 hover:bg-ink-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">发送</span>
            </button>
          )}
        </div>
        <p className="mt-1.5 text-center text-[10px] text-ink-300 tracking-wide">
          AI 回答仅供参考，如有疑问请查证经典原文
        </p>
      </div>
    </div>
  )
}
