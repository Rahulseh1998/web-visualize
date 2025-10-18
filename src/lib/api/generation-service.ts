import { GoogleGenerativeAI } from '@google/generative-ai'
import Anthropic from '@anthropic-ai/sdk'
import { getApiKey, getAvailableAIProvider } from './config'
import type { VisualizationType, RefinementOptions } from '@/types'

export interface GenerationResult {
  type: 'mermaid' | 'chart' | 'image'
  code: string
  data?: any
}

const DIAGRAM_TYPES = ['flowchart', 'mindmap', 'timeline', 'sequence', 'process']
const CHART_TYPES = ['piechart', 'barchart', 'linechart']

function buildGenerationPrompt(
  text: string,
  visualizationType: VisualizationType,
  options: RefinementOptions
): string {
  const isDiagram = DIAGRAM_TYPES.includes(visualizationType.id)
  const isChart = CHART_TYPES.includes(visualizationType.id)

  if (isDiagram) {
    return `Generate a Mermaid diagram code for the following text.
Type: ${visualizationType.name}
Style: ${options.style}
Detail Level: ${options.detailLevel}/5
Layout: ${options.layout}
${options.customInstructions ? `Additional instructions: ${options.customInstructions}` : ''}

Return ONLY the Mermaid code, nothing else. No markdown code blocks, no explanations.

Text to visualize:
${text}

Mermaid code:`
  }

  if (isChart) {
    return `Generate Chart.js configuration data for the following text.
Type: ${visualizationType.name}
Color Scheme: ${options.colorScheme}
Detail Level: ${options.detailLevel}/5
${options.customInstructions ? `Additional instructions: ${options.customInstructions}` : ''}

Extract numerical data and categories from the text.
Return ONLY a valid JSON object with this structure:
{
  "labels": ["Category1", "Category2", ...],
  "datasets": [{
    "label": "Dataset Name",
    "data": [10, 20, 30, ...],
    "backgroundColor": ["#color1", "#color2", ...]
  }]
}

Text to analyze:
${text}

JSON:`
  }

  return ''
}

async function generateWithGemini(prompt: string): Promise<string> {
  const apiKey = getApiKey('gemini')
  if (!apiKey) throw new Error('Gemini API key not found')

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

  const result = await model.generateContent(prompt)
  const response = await result.response
  return response.text().trim()
}

async function generateWithClaude(prompt: string): Promise<string> {
  const apiKey = getApiKey('claude')
  if (!apiKey) throw new Error('Claude API key not found')

  const anthropic = new Anthropic({ apiKey, dangerouslyAllowBrowser: true })

  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  })

  return message.content[0].type === 'text' ? message.content[0].text.trim() : ''
}

export async function generateVisualization(
  text: string,
  visualizationType: VisualizationType,
  options: RefinementOptions
): Promise<GenerationResult> {
  const provider = getAvailableAIProvider()
  if (!provider) {
    throw new Error('No AI API key configured')
  }

  const prompt = buildGenerationPrompt(text, visualizationType, options)
  let response: string

  if (provider === 'gemini') {
    response = await generateWithGemini(prompt)
  } else {
    response = await generateWithClaude(prompt)
  }

  // Clean up response (remove markdown code blocks if present)
  response = response.replace(/```mermaid\n?/g, '').replace(/```json\n?/g, '').replace(/```\n?/g, '')

  const isDiagram = DIAGRAM_TYPES.includes(visualizationType.id)
  const isChart = CHART_TYPES.includes(visualizationType.id)

  if (isDiagram) {
    return {
      type: 'mermaid',
      code: response,
    }
  }

  if (isChart) {
    // Parse JSON response
    const jsonMatch = response.match(/\{[\s\S]*\}/)
    const chartData = jsonMatch ? JSON.parse(jsonMatch[0]) : null

    return {
      type: 'chart',
      code: visualizationType.id,
      data: chartData,
    }
  }

  // For infographic, we'd use image generation (Phase 2 extension)
  return {
    type: 'image',
    code: '',
  }
}
