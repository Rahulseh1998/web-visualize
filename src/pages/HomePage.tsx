import { useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Sparkles, ArrowRight, Lightbulb } from 'lucide-react'
import VisualizeDialog from '@/components/VisualizeDialog'

const examplePrompts = [
  "Explain the process of photosynthesis in plants and how it converts sunlight into energy.",
  "Describe the customer journey from awareness to purchase in an e-commerce business.",
  "Outline the steps involved in developing a mobile application from concept to launch.",
  "Explain the water cycle and how it maintains Earth's ecosystem balance.",
]

export default function HomePage() {
  const [text, setText] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleVisualize = () => {
    if (text.trim()) {
      setIsDialogOpen(true)
    }
  }

  const handleExampleClick = (example: string) => {
    setText(example)
  }

  return (
    <div className="container max-w-5xl mx-auto py-12 px-4">
      {/* Hero Section */}
      <div className="text-center mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
          <Sparkles className="h-4 w-4" />
          <span>AI-Powered Visualization</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Transform Text Into
          <span className="text-primary"> Visual Stories</span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Paste any text or paragraph and let AI generate beautiful visualizations,
          diagrams, and infographics in seconds.
        </p>
      </div>

      {/* Main Input Area */}
      <div className="space-y-6">
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium">
              <span>Enter your text</span>
              <span className="text-muted-foreground">
                ({text.length} characters)
              </span>
            </div>

            <Textarea
              placeholder="Paste or type your text here... (e.g., a process description, concept explanation, or story)"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[200px] resize-none"
            />

            <Button
              onClick={handleVisualize}
              disabled={!text.trim()}
              size="lg"
              className="w-full"
            >
              Visualize
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </Card>

        {/* Example Prompts */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Lightbulb className="h-4 w-4" />
            <span>Try these examples:</span>
          </div>

          <div className="grid gap-3">
            {examplePrompts.map((example, index) => (
              <Card
                key={index}
                className="p-4 cursor-pointer hover:border-primary transition-colors"
                onClick={() => handleExampleClick(example)}
              >
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {example}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card className="p-6 text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="font-semibold">AI-Powered Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Intelligent suggestions for the best visualization type
            </p>
          </Card>

          <Card className="p-6 text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42"
                />
              </svg>
            </div>
            <h3 className="font-semibold">Customizable Styles</h3>
            <p className="text-sm text-muted-foreground">
              Choose from multiple styles, colors, and layouts
            </p>
          </Card>

          <Card className="p-6 text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
              </svg>
            </div>
            <h3 className="font-semibold">Export & Share</h3>
            <p className="text-sm text-muted-foreground">
              Download as PNG/SVG or share with a link
            </p>
          </Card>
        </div>
      </div>

      {/* Visualize Dialog */}
      <VisualizeDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        inputText={text}
      />
    </div>
  )
}
