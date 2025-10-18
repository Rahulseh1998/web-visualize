import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Loader2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { analyzeText } from '@/lib/api/ai-service'
import type { VisualizationType } from '@/types'

interface StepAnalysisProps {
  inputText: string
  onTypeSelect: (type: VisualizationType) => void
}

export default function StepAnalysis({ inputText, onTypeSelect }: StepAnalysisProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(true)
  const [suggestions, setSuggestions] = useState<VisualizationType[]>([])
  const [error, setError] = useState<string | null>(null)
  const [provider, setProvider] = useState<'gemini' | 'claude' | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  const performAnalysis = async () => {
    try {
      setIsAnalyzing(true)
      setError(null)

      const result = await analyzeText(inputText)
      setSuggestions(result.suggestions)
      setProvider(result.provider)
      setIsAnalyzing(false)
    } catch (err) {
      console.error('Analysis error:', err)
      const errorMessage = err instanceof Error ? err.message : 'Failed to analyze text'

      // Provide more helpful error messages
      let userFriendlyError = errorMessage
      if (errorMessage.includes('API key')) {
        userFriendlyError = 'No API key configured. Please configure your Gemini or Claude API key in Settings.'
      } else if (errorMessage.includes('quota') || errorMessage.includes('rate limit')) {
        userFriendlyError = 'API rate limit exceeded. Please try again in a few moments.'
      } else if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
        userFriendlyError = 'Network error. Please check your internet connection and try again.'
      }

      setError(userFriendlyError)
      setIsAnalyzing(false)
    }
  }

  useEffect(() => {
    performAnalysis()
  }, [inputText])

  const handleRetry = () => {
    setRetryCount(retryCount + 1)
    performAnalysis()
  }

  return (
    <div className="space-y-6">
      {/* Display submitted text */}
      <Card className="p-6">
        <h3 className="text-sm font-medium text-muted-foreground mb-2">
          Your Text
        </h3>
        <p className="text-sm whitespace-pre-wrap">{inputText}</p>
      </Card>

      {/* Error state */}
      {error && (
        <Card className="p-8 border-destructive/50 bg-destructive/5">
          <div className="flex flex-col items-center justify-center space-y-4">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold text-destructive">Analysis Failed</h3>
              <p className="text-sm text-muted-foreground max-w-md">
                {error}
              </p>
              {retryCount > 0 && (
                <p className="text-xs text-muted-foreground">
                  Retry attempt: {retryCount}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              <Button onClick={handleRetry} variant="outline">
                Try Again
              </Button>
              {error.includes('API key') && (
                <Button onClick={() => window.location.href = '/settings'}>
                  Configure API Keys
                </Button>
              )}
            </div>
          </div>
        </Card>
      )}

      {/* Analysis state */}
      {isAnalyzing && !error && (
        <Card className="p-12">
          <div className="flex flex-col items-center justify-center space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold">Analyzing your text...</h3>
              <p className="text-sm text-muted-foreground">
                AI is determining the best visualization types
              </p>
            </div>
            <Progress value={66} className="w-64" />
          </div>
        </Card>
      )}

      {/* Results state */}
      {!isAnalyzing && !error && suggestions.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-1">
                Recommended Visualizations
              </h3>
              <p className="text-sm text-muted-foreground">
                Select the visualization type that best fits your content
              </p>
            </div>
            {provider && (
              <Badge variant="outline" className="text-xs">
                Powered by {provider === 'gemini' ? 'Google Gemini' : 'Claude'}
              </Badge>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {suggestions.map((suggestion) => (
              <Card
                key={suggestion.id}
                className="p-6 cursor-pointer hover:border-primary transition-all hover:shadow-md"
                onClick={() => onTypeSelect(suggestion)}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{suggestion.icon}</span>
                      <div>
                        <h4 className="font-semibold">{suggestion.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {suggestion.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Confidence</span>
                      <Badge variant={suggestion.confidence >= 90 ? 'default' : 'secondary'}>
                        {suggestion.confidence}%
                      </Badge>
                    </div>
                    <Progress value={suggestion.confidence} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
