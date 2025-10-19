import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Sparkles } from 'lucide-react'
import WizardStepper from '@/components/WizardStepper'
import StepAnalysis from '@/components/steps/StepAnalysis'
import StepRefinement from '@/components/steps/StepRefinement'
import StepGeneration from '@/components/steps/StepGeneration'
import type { VisualizationType, RefinementOptions } from '@/types'

interface VisualizeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  inputText?: string
  initialText?: string
  onComplete?: (visualizationId: string) => void
}

export default function VisualizeDialog({
  open,
  onOpenChange,
  inputText = '',
  initialText = '',
  onComplete,
}: VisualizeDialogProps) {
  // Use initialText if provided, otherwise use inputText
  const text = initialText || inputText
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedType, setSelectedType] = useState<VisualizationType | null>(null)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [refinementOptions, setRefinementOptions] = useState<RefinementOptions>({
    style: 'Professional',
    colorScheme: 'Professional',
    layout: 'Horizontal',
    detailLevel: 3,
    customInstructions: '',
  })

  // Reset to step 1 when dialog opens
  useEffect(() => {
    if (open) {
      setCurrentStep(1)
      setSelectedType(null)
    }
  }, [open])

  const handleTypeSelection = (type: VisualizationType) => {
    setSelectedType(type)
    setCurrentStep(2)
  }

  const handleQuickGenerate = (type: VisualizationType) => {
    setSelectedType(type)
    setCurrentStep(3) // Skip step 2, go directly to generation
  }

  const handleRefinementComplete = (options: RefinementOptions) => {
    setRefinementOptions(options)
    setCurrentStep(3)
  }

  const handleBackToStep = (step: number) => {
    setCurrentStep(step)
  }

  const handleStartOver = () => {
    setCurrentStep(1)
    setSelectedType(null)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Create Visualization
          </DialogTitle>
        </DialogHeader>

        <div className="mt-2 space-y-6">
          <WizardStepper
            currentStep={currentStep}
            onStepClick={handleBackToStep}
          />

          <div className="mt-8">
            {currentStep === 1 && (
              <StepAnalysis
                inputText={text}
                onTypeSelect={handleTypeSelection}
                onQuickGenerate={handleQuickGenerate}
              />
            )}

            {currentStep === 2 && selectedType && (
              <StepRefinement
                selectedType={selectedType}
                initialOptions={refinementOptions}
                selectedTags={selectedTags}
                onTagsChange={setSelectedTags}
                onComplete={handleRefinementComplete}
                onBack={() => handleBackToStep(1)}
              />
            )}

            {currentStep === 3 && selectedType && (
              <StepGeneration
                inputText={text}
                selectedType={selectedType}
                refinementOptions={refinementOptions}
                selectedTags={selectedTags}
                onRefine={() => handleBackToStep(2)}
                onStartOver={handleStartOver}
                onComplete={onComplete}
              />
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
