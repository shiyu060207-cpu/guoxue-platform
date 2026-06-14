import { NextRequest } from 'next/server'
import { SYSTEM_PROMPT } from '@/lib/ai/prompt'

// Allow streaming responses up to 60 seconds
export const maxDuration = 60

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json()

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return Response.json(
        { error: '请提供消息内容' },
        { status: 400 }
      )
    }

    const apiKey = process.env.OPENAI_API_KEY
    const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'

    if (!apiKey) {
      return Response.json(
        { error: 'AI 服务未配置，请联系管理员设置 OPENAI_API_KEY' },
        { status: 500 }
      )
    }

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
        temperature: 0.7,
        max_tokens: 2048,
      }),
    })

    if (!response.ok) {
      const errorBody = await response.text()
      console.error('OpenAI API error:', response.status, errorBody)
      
      if (response.status === 401) {
        return Response.json(
          { error: 'API Key 无效，请检查 DeepSeek 配置' },
          { status: 500 }
        )
      }
      if (response.status === 429) {
        return Response.json(
          { error: '请求过于频繁，请稍后再试' },
          { status: 429 }
        )
      }
      
      return Response.json(
        { error: `AI 服务暂时不可用 (${response.status})` },
        { status: 500 }
      )
    }

    // Return the streaming response
    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })

  } catch (error) {
    console.error('Chat API error:', error)
    
    if (error instanceof TypeError && error.message === 'fetch failed') {
      return Response.json(
        { error: '无法连接到 AI 服务，请检查网络连接' },
        { status: 500 }
      )
    }

    return Response.json(
      { error: '服务器内部错误，请稍后重试' },
      { status: 500 }
    )
  }
}
