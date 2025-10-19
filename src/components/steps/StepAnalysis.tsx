import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Loader2, AlertCircle, Eye, Sparkles, Zap, Settings2, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { analyzeText } from '@/lib/api/ai-service'
import ExamplesGalleryDialog from '@/components/ExamplesGalleryDialog'
import VisualizationPreview from '@/components/VisualizationPreview'
import { VisualizationIcon } from '@/lib/visualization-icons'
import AnimatedCategorySlideshow from '@/components/AnimatedCategorySlideshow'
import type { VisualizationType } from '@/types'

interface StepAnalysisProps {
  inputText: string
  onTypeSelect: (type: VisualizationType) => void
  onQuickGenerate?: (type: VisualizationType) => void
}

export default function StepAnalysis({ inputText, onTypeSelect, onQuickGenerate }: StepAnalysisProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(true)
  const [suggestions, setSuggestions] = useState<VisualizationType[]>([])
  const [error, setError] = useState<string | null>(null)
  const [provider, setProvider] = useState<'gemini' | 'claude' | null>(null)
  const [retryCount, setRetryCount] = useState(0)
  const [showExamplesGallery, setShowExamplesGallery] = useState(false)
  const [selectedCategoryForExamples, setSelectedCategoryForExamples] = useState<string | undefined>()
  const [expandedDescriptions, setExpandedDescriptions] = useState<Set<string>>(new Set())
  const [isTextCollapsed, setIsTextCollapsed] = useState(true)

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

  const handleViewExamples = (category?: string) => {
    setSelectedCategoryForExamples(category)
    setShowExamplesGallery(true)
  }

  const toggleDescription = (suggestionId: string) => {
    setExpandedDescriptions(prev => {
      const newSet = new Set(prev)
      if (newSet.has(suggestionId)) {
        newSet.delete(suggestionId)
      } else {
        newSet.add(suggestionId)
      }
      return newSet
    })
  }

  return (
    <div className="space-y-6">
      <ExamplesGalleryDialog
        open={showExamplesGallery}
        onOpenChange={setShowExamplesGallery}
        selectedCategory={selectedCategoryForExamples}
      />
      {/* Display submitted text */}
      {inputText && inputText.trim() && (
        <Card className="p-3 pb-2">
          <div className="flex items-start justify-between gap-2">
            <p className={`text-xs text-muted-foreground flex-1 ${isTextCollapsed ? 'line-clamp-1' : 'whitespace-pre-wrap'}`}>
              <span className="font-bold">Content - </span>
              {inputText}
            </p>
            {inputText.length > 80 && (
              <button
                onClick={() => setIsTextCollapsed(!isTextCollapsed)}
                className="text-primary hover:bg-primary/10 rounded p-1 flex-shrink-0 transition-colors"
              >
                {isTextCollapsed ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronUp className="h-4 w-4" />
                )}
              </button>
            )}
          </div>
        </Card>
      )}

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
        <Card className="p-8">
          <div className="flex flex-col items-center justify-center space-y-6">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold">Analyzing your text...</h3>
              <p className="text-sm text-muted-foreground">
                AI is determining the best visualization types
              </p>
            </div>

            {/* Animated Category Slideshow */}
            <div className="w-full max-w-md">
              <AnimatedCategorySlideshow />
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
              <p className="text-xs text-muted-foreground">
                Quick generate with AI defaults or customize your preferences
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleViewExamples()}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Browse Examples
              </Button>
              {onQuickGenerate && suggestions.length > 0 && (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        size="sm"
                        onClick={() => onQuickGenerate(suggestions[0])}
                      >
                        <Zap className="h-4 w-4 mr-2" />
                        Let AI Decide
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Generate with top recommendation and AI defaults</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {suggestions.map((suggestion) => (
              <Card
                key={suggestion.id}
                className="overflow-hidden hover:border-primary transition-all hover:shadow-md"
              >
                <div className="space-y-4">
                  {/* Preview Thumbnail with Floating Button */}
                  <div className="relative group">
                    <VisualizationPreview type={suggestion.id} className="h-32" />
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="sm"
                            variant="secondary"
                            className="absolute top-2 right-2 h-8 px-3 transition-opacity shadow-md"
                            onClick={() => handleViewExamples(suggestion.id)}
                          >
                            <Eye className="h-4 w-4" />
                            <span className="ml-1.5">Examples</span>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Browse example visualizations</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>

                  <div className="px-6 pb-6 space-y-4">

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <VisualizationIcon typeId={suggestion.icon} className="text-primary" size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold">{suggestion.name}</h4>
                      <div className="flex items-start gap-2">
                        <p className={`text-xs text-muted-foreground flex-1 ${expandedDescriptions.has(suggestion.id) ? '' : 'line-clamp-2'}`}>
                          {suggestion.description}
                        </p>
                        {suggestion.description.length > 100 && (
                          <button
                            onClick={() => toggleDescription(suggestion.id)}
                            className="text-primary hover:bg-primary/10 rounded p-1 flex-shrink-0 transition-colors"
                          >
                            {expandedDescriptions.has(suggestion.id) ? (
                              <ChevronUp className="h-3 w-3" />
                            ) : (
                              <ChevronDown className="h-3 w-3" />
                            )}
                          </button>
                        )}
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
                    <Progress value={suggestion.confidence} className="h-1.5" />
                  </div>

                  {/* Action Buttons */}
                  <TooltipProvider>
                    <div className="flex gap-2 pt-2">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            onClick={() => onTypeSelect(suggestion)}
                          >
                            <Settings2 className="h-4 w-4 mr-1.5" />
                            Customize
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Configure style, colors, and advanced options</p>
                        </TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="sm"
                            className="flex-1"
                            onClick={() => onQuickGenerate?.(suggestion)}
                          >
                            <Zap className="h-4 w-4 mr-1.5" />
                            Quick Generate
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Generate instantly with AI-optimized settings</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </TooltipProvider>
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
