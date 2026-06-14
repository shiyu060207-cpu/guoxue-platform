'use client'

import { useState, useCallback, useRef } from 'react'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  sources?: { book: string; chapter?: string | null }[] | null
  feedback?: 'helpful' | 'not_helpful' | null
  created_at?: string
  isStreaming?: boolean
  error?: string
}

export function useAIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [streamingId, setStreamingId] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return

    // Abort any existing request
    if (abortRef.current) {
      abortRef.current.abort()
    }

    const userMessage: ChatMessage = {
      id: 'user-' + Date.now(),
      role: 'user',
      content: content.trim(),
      created_at: new Date().toISOString(),
    }

    const assistantId = 'assistant-' + (Date.now() + 1)
    const assistantMessage: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      isStreaming: true,
      created_at: new Date().toISOString(),
    }

    setMessages(prev => [...prev, userMessage, assistantMessage])
    setIsLoading(true)
    setStreamingId(assistantId)

    const abortController = new AbortController()
    abortRef.current = abortController

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: content.trim() },
          ],
        }),
        signal: abortController.signal,
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `请求失败 (${response.status})`)
      }

      if (!response.body) {
        throw new Error('服务器未返回数据')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        
        // Process SSE chunks
        const lines = buffer.split('\n')
        buffer = lines.pop() || '' // Keep incomplete line in buffer

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim()
            if (data === '[DONE]') continue
            
            try {
              const parsed = JSON.parse(data)
              const delta = parsed.choices?.[0]?.delta?.content
              if (delta) {
                setMessages(prev =>
                  prev.map(msg =>
                    msg.id === assistantId
                      ? { ...msg, content: msg.content + delta }
                      : msg
                  )
                )
              }
            } catch {
              // Skip malformed JSON chunks
            }
          }
        }
      }

      // Mark streaming as complete
      setMessages(prev =>
        prev.map(msg =>
          msg.id === assistantId
            ? { ...msg, isStreaming: false, content: msg.content || '（未获取到回答）' }
            : msg
        )
      )
    } catch (error: any) {
      if (error.name === 'AbortError') {
        // User aborted - keep partial content
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantId
              ? { ...msg, isStreaming: false, error: undefined }
              : msg
          )
        )
      } else {
        // Real error
        const errorMsg = error.message || '网络异常，请检查连接后重试'
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantId
              ? {
                  ...msg,
                  isStreaming: false,
                  content: msg.content || '',
                  error: errorMsg,
                }
              : msg
          )
        )
      }
    } finally {
      setIsLoading(false)
      setStreamingId(null)
      abortRef.current = null
    }
  }, [messages, isLoading])

  const stopStreaming = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort()
    }
  }, [])

  const clearMessages = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort()
    }
    setMessages([])
    setIsLoading(false)
    setStreamingId(null)
  }, [])

  const retryLast = useCallback(() => {
    // Find the last user message and resend
    const lastUserMsg = [...messages].reverse().find(m => m.role === 'user')
    if (lastUserMsg) {
      // Remove the last assistant message
      setMessages(prev => {
        const lastAssistantIdx = [...prev].reverse().findIndex(m => m.role === 'assistant')
        if (lastAssistantIdx >= 0) {
          return prev.slice(0, prev.length - 1 - lastAssistantIdx)
        }
        return prev
      })
      // Will resend via effect - but for simplicity, just call sendMessage
      setTimeout(() => sendMessage(lastUserMsg.content), 100)
    }
  }, [messages, sendMessage])

  return {
    messages,
    isLoading,
    streamingId,
    sendMessage,
    stopStreaming,
    clearMessages,
    retryLast,
  }
}
