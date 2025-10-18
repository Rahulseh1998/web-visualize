import { useState, useEffect, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Download,
  RefreshCw,
  Share2,
  Copy,
  Home,
  Loader2,
  CheckCircle2,
  ChevronLeft,
  MoreHorizontal,
  Settings,
  AlertCircle,
  Save,
} from 'lucide-react'
import { generateVisualization, type GenerationResult } from '@/lib/api/generation-service'
import { HistoryService } from '@/lib/history'
import MermaidRenderer from '@/components/MermaidRenderer'
import ChartRenderer from '@/components/ChartRenderer'
import html2canvas from 'html2canvas'
import type { VisualizationType, RefinementOptions } from '@/types'

interface StepGenerationProps {
  inputText: string
  selectedType: VisualizationType
  refinementOptions: RefinementOptions
  selectedTags?: string[]
  onRefine: () => void
  onStartOver: () => void
}

export default function StepGeneration({
  inputText,
  selectedType,
  refinementOptions,
  selectedTags = [],
  onRefine,
  onStartOver,
}: StepGenerationProps) {
  const [isGenerating, setIsGenerating] = useState(true)
  const [progress, setProgress] = useState(0)
  const [copySuccess, setCopySuccess] = useState(false)
  const [result, setResult] = useState<GenerationResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const visualizationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const generate = async () => {
      try {
        setIsGenerating(true)
        setError(null)
        setProgress(0)

        // Simulate progress
        const progressInterval = setInterval(() => {
          setProgress((prev) => Math.min(prev + 10, 90))
        }, 300)

        const generatedResult = await generateVisualization(
          inputText,
          selectedType,
          refinementOptions
        )

        clearInterval(progressInterval)
        setProgress(100)
        setResult(generatedResult)

        // Auto-save to history
        try {
          HistoryService.save(inputText, selectedType, refinementOptions, generatedResult, selectedTags)
          setSaved(true)
        } catch (saveError) {
          console.error('Failed to auto-save:', saveError)
          // Don't fail the generation if save fails
        }

        setTimeout(() => setIsGenerating(false), 500)
      } catch (err) {
        console.error('Generation error:', err)
        const errorMessage = err instanceof Error ? err.message : 'Failed to generate visualization'

        // Provide more helpful error messages
        let userFriendlyError = errorMessage
        if (errorMessage.includes('API key')) {
          userFriendlyError = 'No API key configured. Please configure your API key in Settings to continue.'
        } else if (errorMessage.includes('quota') || errorMessage.includes('rate limit')) {
          userFriendlyError = 'API rate limit exceeded. Please try again in a few moments or switch to a different AI provider in Settings.'
        } else if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
          userFriendlyError = 'Network error. Please check your internet connection and try again.'
        } else if (errorMessage.includes('timeout')) {
          userFriendlyError = 'Request timed out. The visualization might be too complex. Try simplifying your text or adjusting refinement options.'
        }

        setError(userFriendlyError)
        setIsGenerating(false)
      }
    }

    generate()
  }, [inputText, selectedType, refinementOptions])

  const handleDownload = async () => {
    if (!visualizationRef.current) return

    try {
      const canvas = await html2canvas(visualizationRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
      })

      const link = document.createElement('a')
      link.download = `visualization-${Date.now()}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (err) {
      console.error('Download error:', err)
    }
  }

  const handleCopy = async () => {
    if (!visualizationRef.current) return

    try {
      const canvas = await html2canvas(visualizationRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
      })

      canvas.toBlob((blob) => {
        if (blob) {
          navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob }),
          ])
          setCopySuccess(true)
          setTimeout(() => setCopySuccess(false), 2000)
        }
      })
    } catch (err) {
      console.error('Copy error:', err)
      // Fallback: copy code if image copy fails
      if (result?.code) {
        navigator.clipboard.writeText(result.code)
        setCopySuccess(true)
        setTimeout(() => setCopySuccess(false), 2000)
      }
    }
  }

  const handleShare = async () => {
    if (!result) return

    try {
      // Create a shareable URL with encoded data
      const shareData = {
        text: inputText,
        type: selectedType,
        options: refinementOptions,
      }
      const encoded = encodeURIComponent(JSON.stringify(shareData))
      const shareUrl = `${window.location.origin}?share=${encoded}`

      await navigator.clipboard.writeText(shareUrl)
      alert('Share link copied to clipboard!')
    } catch (err) {
      console.error('Share error:', err)
      alert('Failed to create share link')
    }
  }

  const handleRegenerate = () => {
    setProgress(0)
    setError(null)
    setResult(null)
    setIsGenerating(true)
    setRetryCount(retryCount + 1)
    // The useEffect will trigger regeneration
    window.location.reload()
  }

  return (
    <div className="space-y-6">
      {/* Generation Progress */}
      {isGenerating ? (
        <Card className="p-12">
          <div className="flex flex-col items-center justify-center space-y-6">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <div className="text-center space-y-2 max-w-md">
              <h3 className="text-2xl font-semibold">Generating Your Visualization</h3>
              <p className="text-sm text-muted-foreground">
                Creating a beautiful {selectedType.name.toLowerCase()} with{' '}
                {refinementOptions.style.toLowerCase()} style...
              </p>
            </div>
            <div className="w-full max-w-md space-y-2">
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-center text-muted-foreground">
                {progress}% complete
              </p>
            </div>
          </div>
        </Card>
      ) : (
        <>
          {/* Header: Back + Success + Quick Actions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={onRefine} size="sm">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <p className="text-sm font-medium">
                  Visualization ready {saved && <span className="text-muted-foreground">• Saved</span>}
                </p>
              </div>
              <div className="w-16" />
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap gap-2 justify-center">
              <Button onClick={handleDownload} size="sm">
                <Download className="mr-2 h-4 w-4" />
                Download PNG
              </Button>
              <Button onClick={handleCopy} variant="outline" size="sm">
                {copySuccess ? (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy
                  </>
                )}
              </Button>
              <Button onClick={handleShare} variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
              <Button onClick={handleRegenerate} variant="outline" size="sm">
                <RefreshCw className="mr-2 h-4 w-4" />
                Regenerate
              </Button>

              {/* More Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <MoreHorizontal className="mr-2 h-4 w-4" />
                    More
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={onRefine}>
                    <Settings className="mr-2 h-4 w-4" />
                    Refine Options
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={onStartOver}>
                    <Home className="mr-2 h-4 w-4" />
                    Create New Visualization
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Error State */}
          {error && (
            <Card className="p-8 border-destructive/50 bg-destructive/5">
              <div className="flex flex-col items-center justify-center space-y-4">
                <AlertCircle className="h-12 w-12 text-destructive" />
                <div className="text-center space-y-2">
                  <h3 className="text-lg font-semibold text-destructive">Generation Failed</h3>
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
                  <Button onClick={handleRegenerate} variant="outline">
                    Try Again
                  </Button>
                  {error.includes('API key') && (
                    <Button onClick={() => window.location.href = '/settings'}>
                      Go to Settings
                    </Button>
                  )}
                  <Button onClick={onRefine} variant="ghost">
                    Adjust Options
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Preview Area */}
          {!error && result && (
            <Card className="p-8">
              <div ref={visualizationRef} className="min-h-[400px] flex items-center justify-center">
                {result.type === 'mermaid' && (
                  <MermaidRenderer code={result.code} className="w-full" />
                )}
                {result.type === 'chart' && result.data && (
                  <ChartRenderer
                    type={selectedType.id as 'piechart' | 'barchart' | 'linechart'}
                    data={result.data}
                    className="w-full"
                  />
                )}
                {result.type === 'image' && (
                  <div className="text-center space-y-2">
                    <span className="text-6xl">{selectedType.icon}</span>
                    <p className="text-lg font-medium text-muted-foreground">
                      Image Generation
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Coming soon with Google Imagen integration
                    </p>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Compact Visualization Info - Moved to Bottom */}
          <div className="flex items-center justify-between px-4 py-3 bg-muted/30 rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{selectedType.icon}</span>
              <h3 className="text-sm font-semibold">{selectedType.name}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Badge className="text-xs py-0 h-6 bg-blue-500 hover:bg-blue-600 text-white border-0">
                {refinementOptions.style}
              </Badge>
              <Badge className="text-xs py-0 h-6 bg-purple-500 hover:bg-purple-600 text-white border-0">
                {refinementOptions.colorScheme}
              </Badge>
              <Badge className="text-xs py-0 h-6 bg-green-500 hover:bg-green-600 text-white border-0">
                {refinementOptions.layout}
              </Badge>
              <Badge className="text-xs py-0 h-6 bg-orange-500 hover:bg-orange-600 text-white border-0">
                Level {refinementOptions.detailLevel}
              </Badge>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
