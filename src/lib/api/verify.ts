import { GoogleGenerativeAI } from '@google/generative-ai'
import Anthropic from '@anthropic-ai/sdk'

export async function verifyGeminiKey(apiKey: string): Promise<{ valid: boolean; error?: string }> {
  try {
    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

    // Simple test request
    const result = await model.generateContent('Hello')
    await result.response

    return { valid: true }
  } catch (err: any) {
    console.error('Gemini verification error:', err)
    return {
      valid: false,
      error: err.message || 'Invalid API key',
    }
  }
}

export async function verifyClaudeKey(apiKey: string): Promise<{ valid: boolean; error?: string }> {
  try {
    const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true })

    // Simple test request
    await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 10,
      messages: [
        {
          role: 'user',
          content: 'Hello',
        },
      ],
    })

    return { valid: true }
  } catch (err: any) {
    console.error('Claude verification error:', err)
    return {
      valid: false,
      error: err.message || 'Invalid API key',
    }
  }
}
