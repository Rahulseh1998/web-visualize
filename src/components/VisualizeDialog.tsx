import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import WizardStepper from '@/components/WizardStepper'
import StepAnalysis from '@/components/steps/StepAnalysis'
import StepRefinement from '@/components/steps/StepRefinement'
import StepGeneration from '@/components/steps/StepGeneration'
import type { VisualizationType, RefinementOptions } from '@/types'

interface VisualizeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  inputText: string
}

export default function VisualizeDialog({
  open,
  onOpenChange,
  inputText,
}: VisualizeDialogProps) {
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
          <DialogTitle className="text-2xl">Create Visualization</DialogTitle>
          <DialogDescription>
            Follow the steps to create your AI-powered visualization
          </DialogDescription>
        </DialogHeader>

        <div className="mt-6 space-y-6">
          <WizardStepper
            currentStep={currentStep}
            onStepClick={handleBackToStep}
          />

          <div className="mt-8">
            {currentStep === 1 && (
              <StepAnalysis
                inputText={inputText}
                onTypeSelect={handleTypeSelection}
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
                inputText={inputText}
                selectedType={selectedType}
                refinementOptions={refinementOptions}
                selectedTags={selectedTags}
                onRefine={() => handleBackToStep(2)}
                onStartOver={handleStartOver}
              />
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
