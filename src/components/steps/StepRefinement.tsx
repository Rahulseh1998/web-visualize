import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, Sparkles, ChevronDown, ChevronUp } from 'lucide-react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { VisualizationIcon } from '@/lib/visualization-icons'
import type { VisualizationType, RefinementOptions } from '@/types'

interface StepRefinementProps {
  selectedType: VisualizationType
  initialOptions: RefinementOptions
  selectedTags?: string[]
  onTagsChange?: (tags: string[]) => void
  onComplete: (options: RefinementOptions) => void
  onBack: () => void
}

const styleOptions = ['Professional', 'Minimal', 'Playful', 'Technical'] as const
const colorSchemeOptions = ['Vibrant', 'Pastel', 'Monochrome', 'Professional'] as const
const layoutOptions = ['Horizontal', 'Vertical', 'Circular'] as const

export default function StepRefinement({
  selectedType,
  initialOptions,
  selectedTags,
  onTagsChange,
  onComplete,
  onBack,
}: StepRefinementProps) {
  const [options, setOptions] = useState<RefinementOptions>(initialOptions)
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false)
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false)

  const handleGenerate = () => {
    onComplete(options)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>

      {/* Selected Type Display */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
              <VisualizationIcon typeId={selectedType.icon} className="text-primary" size={22}/>
            </div>
            <h3 className="text-md font-semibold">{selectedType.name}</h3>
          </div>
          <Badge variant="secondary">Selected</Badge>
        </div>
        <div className="flex items-start justify-between gap-2">
          <p className={`text-xs text-muted-foreground flex-1 leading-relaxed ${isDescriptionExpanded ? '' : 'line-clamp-1'}`}>
            {selectedType.description}
          </p>
          <button
            onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
            className="text-primary hover:bg-primary/10 rounded p-1 flex-shrink-0 transition-colors"
          >
            {isDescriptionExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </Card>

      {/* Refinement Options */}
      <Card className="p-6">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-1">Customize Your Visualization</h3>
            <p className="text-sm text-muted-foreground">
              AI will use professional defaults, or customize advanced options below
            </p>
          </div>

          {/* Collapsible Advanced Configuration */}
          <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="outline" className="w-full justify-between">
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Advanced Configuration
                </span>
                {isAdvancedOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </CollapsibleTrigger>

            <CollapsibleContent className="space-y-6 mt-6">
          {/* Style Selection */}
          <div className="space-y-3">
            <Label>Style</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {styleOptions.map((style) => (
                <Card
                  key={style}
                  className={`p-4 cursor-pointer transition-all ${
                    options.style === style
                      ? 'border-primary bg-primary/5'
                      : 'hover:border-primary/50'
                  }`}
                  onClick={() => setOptions({ ...options, style })}
                >
                  <div className="text-center">
                    <p className="font-medium text-sm">{style}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Color Scheme Selection */}
          <div className="space-y-3">
            <Label>Color Scheme</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {colorSchemeOptions.map((scheme) => (
                <Card
                  key={scheme}
                  className={`p-4 cursor-pointer transition-all ${
                    options.colorScheme === scheme
                      ? 'border-primary bg-primary/5'
                      : 'hover:border-primary/50'
                  }`}
                  onClick={() => setOptions({ ...options, colorScheme: scheme })}
                >
                  <div className="text-center">
                    <p className="font-medium text-sm">{scheme}</p>
                    <div className="flex gap-1 mt-2 justify-center">
                      {scheme === 'Vibrant' && (
                        <>
                          <div className="w-4 h-4 rounded-full bg-red-500" />
                          <div className="w-4 h-4 rounded-full bg-blue-500" />
                          <div className="w-4 h-4 rounded-full bg-green-500" />
                        </>
                      )}
                      {scheme === 'Pastel' && (
                        <>
                          <div className="w-4 h-4 rounded-full bg-pink-200" />
                          <div className="w-4 h-4 rounded-full bg-blue-200" />
                          <div className="w-4 h-4 rounded-full bg-purple-200" />
                        </>
                      )}
                      {scheme === 'Monochrome' && (
                        <>
                          <div className="w-4 h-4 rounded-full bg-gray-300" />
                          <div className="w-4 h-4 rounded-full bg-gray-500" />
                          <div className="w-4 h-4 rounded-full bg-gray-700" />
                        </>
                      )}
                      {scheme === 'Professional' && (
                        <>
                          <div className="w-4 h-4 rounded-full bg-blue-600" />
                          <div className="w-4 h-4 rounded-full bg-slate-600" />
                          <div className="w-4 h-4 rounded-full bg-indigo-600" />
                        </>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Layout Selection */}
          <div className="space-y-3">
            <Label>Layout</Label>
            <div className="grid grid-cols-3 gap-3">
              {layoutOptions.map((layout) => (
                <Card
                  key={layout}
                  className={`p-4 cursor-pointer transition-all ${
                    options.layout === layout
                      ? 'border-primary bg-primary/5'
                      : 'hover:border-primary/50'
                  }`}
                  onClick={() => setOptions({ ...options, layout })}
                >
                  <div className="text-center">
                    <p className="font-medium text-sm">{layout}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Detail Level */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Detail Level</Label>
              <Badge variant="secondary">{options.detailLevel}/5</Badge>
            </div>
            <Slider
              value={[options.detailLevel]}
              onValueChange={([value]) =>
                setOptions({ ...options, detailLevel: value })
              }
              min={1}
              max={5}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Simple</span>
              <span>Detailed</span>
            </div>
          </div>

          {/* Custom Instructions */}
          <div className="space-y-3">
            <Label>Custom Instructions (Optional)</Label>
            <Textarea
              placeholder="Add any specific requirements or preferences..."
              value={options.customInstructions}
              onChange={(e) =>
                setOptions({ ...options, customInstructions: e.target.value })
              }
              className="min-h-[100px]"
            />
          </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Generate Button */}
          <Button onClick={handleGenerate} size="lg" className="w-full">
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Visualization
          </Button>
        </div>
      </Card>
    </div>
  )
}
