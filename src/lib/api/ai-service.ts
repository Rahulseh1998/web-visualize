import { GoogleGenerativeAI } from '@google/generative-ai'
import Anthropic from '@anthropic-ai/sdk'
import { getApiKey, getAvailableAIProvider } from './config'
import type { VisualizationType } from '@/types'

export interface AnalysisResult {
  suggestions: VisualizationType[]
  provider: 'gemini' | 'claude'
}

const ANALYSIS_PROMPT = `Analyze the following text and suggest the best visualization types.
For each suggestion, provide:
1. Type ID (one of: flowchart, mindmap, gantt, sequence, class, erddiagram, statediagram, journey, gitgraph, piechart, barchart, linechart, quadrantchart, requirement, architecture, c4diagram)
2. Name (display name)
3. Description (why this visualization fits)
4. Confidence score (0-100)

Return ONLY a valid JSON array with 3-5 suggestions, ordered by confidence (highest first).
Format: [{"id": "flowchart", "name": "Flowchart", "description": "...", "confidence": 95}]

Text to analyze:
`

// Icon type IDs are now mapped in visualization-icons.tsx
// This mapping is kept for backward compatibility but returns the type ID itself
const visualizationIcons: Record<string, string> = {
  flowchart: 'flowchart',
  mindmap: 'mindmap',
  gantt: 'gantt',
  sequence: 'sequence',
  class: 'class',
  erddiagram: 'erddiagram',
  statediagram: 'statediagram',
  journey: 'journey',
  gitgraph: 'gitgraph',
  quadrantchart: 'quadrantchart',
  requirement: 'requirement',
  architecture: 'architecture',
  c4diagram: 'c4diagram',
  timeline: 'timeline',
  process: 'process',
  piechart: 'piechart',
  barchart: 'barchart',
  linechart: 'linechart',
  infographic: 'infographic',
}

async function analyzeWithGemini(text: string): Promise<VisualizationType[]> {
  const apiKey = getApiKey('gemini')
  if (!apiKey) throw new Error('Gemini API key not found')

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

  const result = await model.generateContent(ANALYSIS_PROMPT + text)
  const response = await result.response
  const responseText = response.text()

  // Extract JSON from response
  const jsonMatch = responseText.match(/\[[\s\S]*\]/)
  if (!jsonMatch) {
    throw new Error('Failed to parse AI response')
  }

  const suggestions = JSON.parse(jsonMatch[0])

  return suggestions.map((s: any) => ({
    ...s,
    icon: visualizationIcons[s.id] || s.id,
  }))
}

async function analyzeWithClaude(text: string): Promise<VisualizationType[]> {
  const apiKey = getApiKey('claude')
  if (!apiKey) throw new Error('Claude API key not found')

  const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true })

  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: ANALYSIS_PROMPT + text,
      },
    ],
  })

  const responseText = message.content[0].type === 'text' ? message.content[0].text : ''

  // Extract JSON from response
  const jsonMatch = responseText.match(/\[[\s\S]*\]/)
  if (!jsonMatch) {
    throw new Error('Failed to parse AI response')
  }

  const suggestions = JSON.parse(jsonMatch[0])

  return suggestions.map((s: any) => ({
    ...s,
    icon: visualizationIcons[s.id] || s.id,
  }))
}

export async function analyzeText(text: string): Promise<AnalysisResult> {
  const provider = getAvailableAIProvider()

  if (!provider) {
    throw new Error('No AI API key configured. Please add your API key in Settings.')
  }

  let suggestions: VisualizationType[]

  if (provider === 'gemini') {
    suggestions = await analyzeWithGemini(text)
  } else {
    suggestions = await analyzeWithClaude(text)
  }

  return {
    suggestions,
    provider,
  }
}
