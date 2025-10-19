import { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'
import { Button } from '@/components/ui/button'
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'

interface MermaidRendererProps {
  code: string
  className?: string
  showControls?: boolean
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

// Generate a unique ID for each instance
let instanceCounter = 0

export default function MermaidRenderer({ code, className = '', showControls = true }: MermaidRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const instanceId = useRef(++instanceCounter)

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'base',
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
        const id = `mermaid-${instanceId.current}-${Date.now()}`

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

            // Always make SVG fit the container - it will scale based on zoom transform
            svgElement.style.width = '100%'
            svgElement.style.height = '100%'
            svgElement.style.display = 'block'
            svgElement.style.margin = '0 auto'
            svgElement.setAttribute('preserveAspectRatio', 'xMidYMid meet')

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
  }, [code, showControls])

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.2, 3))
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.2, 0.5))
  const handleFitToScreen = () => setZoom(1)

  return (
    <div className={`flex flex-col ${showControls ? 'h-full space-y-4' : 'h-full'}`}>
      {error && (
        <div className={`p-4 bg-destructive/10 rounded-lg text-center`}>
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Zoom Controls - Only show if showControls is true */}
      {showControls && (
        <div className="flex justify-center gap-2 flex-shrink-0">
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
      )}

      {/* Diagram Container with Zoom */}
      <div className={`${showControls ? 'flex-1 min-h-0 overflow-auto border rounded-lg bg-white dark:bg-slate-950 p-4' : 'flex-1 min-h-0 overflow-hidden'}`}>
        <div
          ref={containerRef}
          className={`mermaid-container transition-transform duration-200 ${className}`}
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            width: '100%',
            height: '100%',
          }}
        />
      </div>
    </div>
  )
}
