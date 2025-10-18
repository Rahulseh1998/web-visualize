import { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'
import { Button } from '@/components/ui/button'
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'

interface MermaidRendererProps {
  code: string
  className?: string
}

// Sanitize Mermaid code to fix common AI generation issues
function sanitizeMermaidCode(code: string): string {
  let sanitized = code

  // Fix subgraph names - wrap in quotes if they contain spaces or special chars
  sanitized = sanitized.replace(/subgraph\s+([^[\n{]+)/g, (match, name) => {
    const trimmedName = name.trim()
    // If name has spaces or special chars and isn't already quoted
    if ((trimmedName.includes(' ') || /[()!?:,]/.test(trimmedName)) && !trimmedName.startsWith('"')) {
      return `subgraph "${trimmedName}"`
    }
    return match
  })

  // Fix node labels with parentheses - escape or remove problematic chars
  // Square brackets [] - remove parentheses inside
  sanitized = sanitized.replace(/\[([^\]]+)\]/g, (_match, content) => {
    // Remove parentheses from labels as Mermaid doesn't like them in square brackets
    const cleaned = content.replace(/[()]/g, '')
    return `[${cleaned}]`
  })

  // Round brackets () - remove parentheses inside
  sanitized = sanitized.replace(/\(([^)]+)\)/g, (match, content) => {
    // Check if this is a node definition (has emoji or text before it)
    if (/[A-Z]\(/.test(sanitized.substring(sanitized.indexOf(match) - 2, sanitized.indexOf(match) + 1))) {
      const cleaned = content.replace(/[()]/g, '')
      return `(${cleaned})`
    }
    return match
  })

  return sanitized
}

export default function MermaidRenderer({ code, className = '' }: MermaidRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'default',
      securityLevel: 'loose',
      fontFamily: 'inherit',
      // Better default sizing
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true,
      },
    })
  }, [])

  useEffect(() => {
    if (!code || !containerRef.current) return

    const renderDiagram = async () => {
      try {
        setError(null)
        const id = `mermaid-${Date.now()}`

        // Sanitize the code before rendering
        const sanitizedCode = sanitizeMermaidCode(code)

        // Log the code for debugging
        console.log('Original Mermaid code:', code)
        console.log('Sanitized Mermaid code:', sanitizedCode)

        // Render the diagram
        const { svg } = await mermaid.render(id, sanitizedCode)
        console.log('Mermaid rendered successfully')

        if (containerRef.current) {
          // Set the SVG content
          containerRef.current.innerHTML = svg

          // Apply responsive sizing to SVG
          const svgElement = containerRef.current.querySelector('svg')
          if (svgElement) {
            // Get original dimensions before removing attributes
            const originalWidth = svgElement.getAttribute('width')
            const originalHeight = svgElement.getAttribute('height')
            const viewBox = svgElement.getAttribute('viewBox')

            // If no viewBox exists, create one from original dimensions
            if (!viewBox && originalWidth && originalHeight) {
              svgElement.setAttribute('viewBox', `0 0 ${originalWidth} ${originalHeight}`)
            }

            // Make SVG fill the container
            svgElement.style.width = '100%'
            svgElement.style.minHeight = '400px'
            svgElement.style.height = 'auto'
            svgElement.style.display = 'block'
            svgElement.style.margin = '0 auto'

            // Remove fixed dimensions
            svgElement.removeAttribute('width')
            svgElement.removeAttribute('height')
          }

          setError(null)
        }
      } catch (err: any) {
        console.error('Mermaid rendering error:', err)
        setError('Failed to render diagram. Please try regenerating.')
      }
    }

    renderDiagram()
  }, [code])

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.2, 3))
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.2, 0.5))
  const handleFitToScreen = () => setZoom(1)

  return (
    <div className="space-y-4">
      {error && (
        <div className={`p-4 bg-destructive/10 rounded-lg text-center`}>
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Zoom Controls */}
      <div className="flex justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleZoomOut}
          disabled={zoom <= 0.5}
        >
          <ZoomOut className="h-4 w-4 mr-1" />
          Zoom Out
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleFitToScreen}
        >
          <Maximize2 className="h-4 w-4 mr-1" />
          Fit ({Math.round(zoom * 100)}%)
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleZoomIn}
          disabled={zoom >= 3}
        >
          <ZoomIn className="h-4 w-4 mr-1" />
          Zoom In
        </Button>
      </div>

      {/* Diagram Container with Zoom */}
      <div className="overflow-auto border rounded-lg bg-white dark:bg-slate-950 p-4">
        <div
          ref={containerRef}
          className={`mermaid-container transition-transform duration-200 w-full ${className}`}
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            minHeight: '400px',
          }}
        />
      </div>
    </div>
  )
}
