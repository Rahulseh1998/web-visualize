import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import MermaidRenderer from '@/components/MermaidRenderer'
import CategoryCard from '@/components/CategoryCard'
import { Eye, Code, Copy, CheckCircle2, Download } from 'lucide-react'
import html2canvas from 'html2canvas'
import { VisualizationIcon } from '@/lib/visualization-icons'
import {
  visualizationExamples,
  getExamplesByCategory,
  getAllCategories,
  type VisualizationExample,
} from '@/lib/visualization-examples'

interface ExamplesGalleryDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedCategory?: string
  onSelectExample?: (example: VisualizationExample) => void
}

export default function ExamplesGalleryDialog({
  open,
  onOpenChange,
  selectedCategory,
  onSelectExample,
}: ExamplesGalleryDialogProps) {
  const [activeTab, setActiveTab] = useState(selectedCategory || 'all')
  const [previewExample, setPreviewExample] = useState<VisualizationExample | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [showAllCategories, setShowAllCategories] = useState(false)

  // Update activeTab when selectedCategory or open state changes
  useEffect(() => {
    if (open && selectedCategory) {
      setActiveTab(selectedCategory)
    } else if (open && !selectedCategory) {
      setActiveTab('all')
    }
  }, [open, selectedCategory])

  const categories = getAllCategories()

  // Define primary (most useful) categories
  const primaryCategories = ['flowchart', 'mindmap', 'sequence', 'gantt', 'class', 'statediagram', 'piechart']
  const secondaryCategories = categories.filter(cat => !primaryCategories.includes(cat))

  const displayedCategories = showAllCategories
    ? categories
    : primaryCategories.filter(cat => categories.includes(cat))

  const displayExamples =
    activeTab === 'all'
      ? visualizationExamples
      : getExamplesByCategory(activeTab)

  const handleCopyImage = async (exampleId: string) => {
    try {
      // Find the specific card's mermaid container
      const card = document.querySelector(`[data-example-id="${exampleId}"]`)
      const container = card?.querySelector('.mermaid-container')

      if (!container) return

      const canvas = await html2canvas(container as HTMLElement, {
        backgroundColor: '#ffffff',
        scale: 2,
      })

      canvas.toBlob((blob) => {
        if (blob) {
          navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob }),
          ])
          setCopiedId(exampleId)
          setTimeout(() => setCopiedId(null), 2000)
        }
      })
    } catch (err) {
      console.error('Copy error:', err)
    }
  }

  // Category icons are now handled by VisualizationIcon component

  const getCategoryName = (category: string) => {
    const names: Record<string, string> = {
      // Mermaid Diagram Types
      flowchart: 'Flowcharts',
      mindmap: 'Mind Maps',
      gantt: 'Gantt Charts',
      sequence: 'Sequence Diagrams',
      class: 'Class Diagrams',
      erddiagram: 'ER Diagrams',
      statediagram: 'State Diagrams',
      journey: 'User Journeys',
      gitgraph: 'Git Graphs',
      quadrantchart: 'Quadrant Charts',
      requirement: 'Requirements',
      architecture: 'Architecture',
      c4diagram: 'C4 Diagrams',
      timeline: 'Timelines',
      process: 'Process Flows',
      piechart: 'Pie Charts',
    }
    return names[category] || category
  }

  const renderVisualization = (example: VisualizationExample, isPreview: boolean = false) => {
    return <MermaidRenderer code={example.code} className="h-full" showControls={!isPreview} />
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <DialogTitle className="text-lg font-semibold">Examples Gallery</DialogTitle>
          <DialogDescription className="text-sm">
            Browse and explore real-world visualization examples
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
          <div className="flex-shrink-0 px-6 pt-4 pb-2 border-b bg-muted/30">
            <div className="flex flex-wrap gap-2 pb-2">
              <button
                onClick={() => setActiveTab('all')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm whitespace-nowrap transition-all ${
                  activeTab === 'all'
                    ? 'bg-primary text-primary-foreground font-medium shadow-sm'
                    : 'hover:bg-muted'
                }`}
              >
                All
              </button>
              {displayedCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm whitespace-nowrap transition-all ${
                    activeTab === category
                      ? 'bg-primary text-primary-foreground font-medium shadow-sm'
                      : 'hover:bg-muted'
                  }`}
                >
                  <VisualizationIcon typeId={category} size={14} />
                  {getCategoryName(category)}
                </button>
              ))}
              {secondaryCategories.length > 0 && (
                <button
                  onClick={() => setShowAllCategories(!showAllCategories)}
                  className="flex items-center text-white bg-gray-700 gap-1.5 px-3 py-1.5 rounded-md text-sm whitespace-nowrap transition-all hover:bg-gray-800 text-muted-foreground"
                >
                  {showAllCategories ? '− Show Less' : `+ ${secondaryCategories.length} More`}
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            <TabsContent value="all" className="mt-0 h-full">
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 pb-4">
                {categories.map((category) => {
                  const categoryExamples = getExamplesByCategory(category)
                  return (
                    <CategoryCard
                      key={category}
                      category={category}
                      name={getCategoryName(category)}
                      count={categoryExamples.length}
                      onClick={() => setActiveTab(category)}
                    />
                  )
                })}
              </div>
            </TabsContent>

            <TabsContent value={activeTab} className={`mt-0 ${activeTab === 'all' ? 'hidden' : ''}`}>
              <div className="grid gap-4 md:grid-cols-2 pb-4">
                {displayExamples.map((example) => (
                  <Card
                    key={example.id}
                    data-example-id={example.id}
                    className="group overflow-hidden hover:shadow-md transition-all hover:border-primary/50"
                  >
                    {/* Preview - Fixed Height */}
                    <div
                      className="bg-muted/30 h-[480px] w-full flex items-center justify-center overflow-hidden cursor-pointer p-4"
                      onClick={() => setPreviewExample(example)}
                    >
                      <div className="w-full h-full overflow-hidden">
                        {renderVisualization(example, true)}
                      </div>
                    </div>

                    <div className="p-4 space-y-3">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-base line-clamp-1">{example.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {example.description}
                          </p>
                        </div>
                        <Badge variant="secondary" className="text-xs px-2 py-0.5 h-6 flex-shrink-0">
                          <VisualizationIcon typeId={example.category} size={12} />
                        </Badge>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-9 px-3"
                          onClick={() => handleCopyImage(example.id)}
                        >
                          {copiedId === example.id ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                        {onSelectExample && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 h-9 text-sm"
                            onClick={() => {
                              onSelectExample(example)
                              onOpenChange(false)
                            }}
                          >
                            Use
                          </Button>
                        )}
                        <Button
                          size="sm"
                          className="flex-1 h-9 text-sm"
                          onClick={() => setPreviewExample(example)}
                        >
                          <Eye className="h-4 w-4 mr-1.5" />
                          View
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {displayExamples.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No examples found in this category
                </div>
              )}
            </TabsContent>
          </div>
        </Tabs>

        {/* Preview Dialog */}
        {previewExample && (
          <Dialog open={!!previewExample} onOpenChange={() => setPreviewExample(null)}>
            <DialogContent className="max-w-4xl h-[90vh] p-0 flex flex-col gap-0">
              <DialogHeader className="p-6 pb-4 flex-shrink-0">
                <DialogTitle>{previewExample.name}</DialogTitle>
              </DialogHeader>

              <div className="flex-1 min-h-0 px-6 flex flex-col gap-4">
                <div className="flex-1 min-h-0">
                  {renderVisualization(previewExample, false)}
                </div>
                <Card className="p-4 bg-muted/30 flex-shrink-0 max-h-32 overflow-y-auto">
                  <h4 className="text-sm font-semibold mb-2">About this visualization</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {previewExample.detailedDescription || previewExample.description}
                  </p>
                </Card>
              </div>

              {onSelectExample && (
                <div className="flex justify-end gap-2 p-6 pt-4 flex-shrink-0">
                  <Button variant="outline" onClick={() => setPreviewExample(null)}>
                    Close
                  </Button>
                  <Button
                    onClick={() => {
                      onSelectExample(previewExample)
                      setPreviewExample(null)
                      onOpenChange(false)
                    }}
                  >
                    Use This Example
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}
      </DialogContent>
    </Dialog>
  )
}
