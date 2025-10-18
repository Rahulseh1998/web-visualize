import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  { id: 1, name: 'Analysis', description: 'AI suggests visualization types' },
  { id: 2, name: 'Refinement', description: 'Customize style and options' },
  { id: 3, name: 'Generation', description: 'Preview and export' },
]

interface WizardStepperProps {
  currentStep: number
  onStepClick?: (step: number) => void
}

export default function WizardStepper({ currentStep, onStepClick }: WizardStepperProps) {
  const canNavigateToStep = (stepId: number) => {
    // Can only navigate to completed steps or current step
    return stepId < currentStep
  }

  return (
    <nav aria-label="Progress">
      <ol className="flex items-center justify-center gap-2 md:gap-8">
        {steps.map((step, stepIdx) => (
          <li
            key={step.id}
            className={cn(
              'flex items-center',
              stepIdx !== steps.length - 1 ? 'flex-1' : ''
            )}
          >
            <div className="flex flex-col items-center gap-2 flex-1">
              <div className="flex items-center w-full">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => canNavigateToStep(step.id) && onStepClick?.(step.id)}
                    disabled={!canNavigateToStep(step.id)}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all',
                      currentStep > step.id
                        ? 'border-primary bg-primary text-primary-foreground cursor-pointer hover:opacity-80'
                        : currentStep === step.id
                        ? 'border-primary bg-background text-primary'
                        : 'border-muted bg-background text-muted-foreground cursor-not-allowed',
                      canNavigateToStep(step.id) && 'hover:scale-105'
                    )}
                  >
                    {currentStep > step.id ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <span className="text-sm font-semibold">{step.id}</span>
                    )}
                  </button>

                  <div className="hidden md:block text-left">
                    <p
                      className={cn(
                        'text-sm font-medium',
                        currentStep >= step.id
                          ? 'text-foreground'
                          : 'text-muted-foreground'
                      )}
                    >
                      {step.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>

                {stepIdx !== steps.length - 1 && (
                  <div
                    className={cn(
                      'mx-4 h-0.5 flex-1 transition-colors',
                      currentStep > step.id ? 'bg-primary' : 'bg-muted'
                    )}
                  />
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  )
}
