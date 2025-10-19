import { cn } from '@/lib/utils'

interface VisualizationPreviewProps {
  type: string
  className?: string
}

export default function VisualizationPreview({ type, className }: VisualizationPreviewProps) {
  const getPreviewSVG = (visualType: string) => {
    switch (visualType) {
      case 'flowchart':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Flowchart nodes */}
            <rect x="70" y="10" width="60" height="30" rx="15" fill="#3b82f6" opacity="0.6" />
            <rect x="20" y="60" width="60" height="30" rx="4" fill="#8b5cf6" opacity="0.6" />
            <rect x="120" y="60" width="60" height="30" rx="4" fill="#8b5cf6" opacity="0.6" />
            <rect x="70" y="110" width="60" height="30" rx="4" fill="#10b981" opacity="0.6" />
            {/* Connecting lines */}
            <path d="M 100 40 L 50 60" stroke="#64748b" strokeWidth="2" fill="none" />
            <path d="M 100 40 L 150 60" stroke="#64748b" strokeWidth="2" fill="none" />
            <path d="M 50 90 L 100 110" stroke="#64748b" strokeWidth="2" fill="none" />
            <path d="M 150 90 L 100 110" stroke="#64748b" strokeWidth="2" fill="none" />
          </svg>
        )

      case 'mindmap':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Central node */}
            <circle cx="100" cy="75" r="20" fill="#3b82f6" opacity="0.6" />
            {/* Branch nodes */}
            <circle cx="50" cy="40" r="12" fill="#8b5cf6" opacity="0.6" />
            <circle cx="50" cy="110" r="12" fill="#8b5cf6" opacity="0.6" />
            <circle cx="150" cy="40" r="12" fill="#8b5cf6" opacity="0.6" />
            <circle cx="150" cy="110" r="12" fill="#8b5cf6" opacity="0.6" />
            {/* Connecting lines */}
            <path d="M 80 65 L 62 46" stroke="#64748b" strokeWidth="2" fill="none" />
            <path d="M 80 85 L 62 104" stroke="#64748b" strokeWidth="2" fill="none" />
            <path d="M 120 65 L 138 46" stroke="#64748b" strokeWidth="2" fill="none" />
            <path d="M 120 85 L 138 104" stroke="#64748b" strokeWidth="2" fill="none" />
          </svg>
        )

      case 'sequence':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Lifelines */}
            <rect x="30" y="20" width="30" height="20" rx="2" fill="#3b82f6" opacity="0.6" />
            <line x1="45" y1="40" x2="45" y2="130" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />

            <rect x="85" y="20" width="30" height="20" rx="2" fill="#8b5cf6" opacity="0.6" />
            <line x1="100" y1="40" x2="100" y2="130" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />

            <rect x="140" y="20" width="30" height="20" rx="2" fill="#10b981" opacity="0.6" />
            <line x1="155" y1="40" x2="155" y2="130" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />

            {/* Messages */}
            <path d="M 45 60 L 100 60" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M 100 80 L 155 80" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M 155 100 L 45 100" stroke="#64748b" strokeWidth="2" strokeDasharray="4" />

            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
              </marker>
            </defs>
          </svg>
        )

      case 'class':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Class boxes */}
            <g>
              <rect x="20" y="20" width="70" height="50" rx="4" fill="#3b82f6" opacity="0.6" />
              <line x1="20" y1="35" x2="90" y2="35" stroke="#1e40af" strokeWidth="1" />
              <line x1="20" y1="52" x2="90" y2="52" stroke="#1e40af" strokeWidth="1" />
            </g>
            <g>
              <rect x="110" y="20" width="70" height="50" rx="4" fill="#8b5cf6" opacity="0.6" />
              <line x1="110" y1="35" x2="180" y2="35" stroke="#6d28d9" strokeWidth="1" />
              <line x1="110" y1="52" x2="180" y2="52" stroke="#6d28d9" strokeWidth="1" />
            </g>
            <g>
              <rect x="65" y="90" width="70" height="50" rx="4" fill="#10b981" opacity="0.6" />
              <line x1="65" y1="105" x2="135" y2="105" stroke="#059669" strokeWidth="1" />
              <line x1="65" y1="122" x2="135" y2="122" stroke="#059669" strokeWidth="1" />
            </g>
            {/* Relationships */}
            <path d="M 55 70 L 80 90" stroke="#64748b" strokeWidth="2" fill="none" />
            <path d="M 145 70 L 120 90" stroke="#64748b" strokeWidth="2" fill="none" />
          </svg>
        )

      case 'gantt':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Timeline bars */}
            <rect x="30" y="20" width="80" height="15" rx="3" fill="#3b82f6" opacity="0.6" />
            <rect x="50" y="45" width="100" height="15" rx="3" fill="#8b5cf6" opacity="0.6" />
            <rect x="40" y="70" width="90" height="15" rx="3" fill="#10b981" opacity="0.6" />
            <rect x="60" y="95" width="70" height="15" rx="3" fill="#f59e0b" opacity="0.6" />
            <rect x="45" y="120" width="60" height="15" rx="3" fill="#ef4444" opacity="0.6" />

            {/* Grid lines */}
            <line x1="30" y1="10" x2="30" y2="140" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="80" y1="10" x2="80" y2="140" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="130" y1="10" x2="130" y2="140" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="180" y1="10" x2="180" y2="140" stroke="#e2e8f0" strokeWidth="1" />
          </svg>
        )

      case 'piechart':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Pie chart */}
            <circle cx="100" cy="75" r="50" fill="#e2e8f0" opacity="0.3" />
            <path d="M 100 75 L 100 25 A 50 50 0 0 1 135.36 48.22 Z" fill="#3b82f6" opacity="0.7" />
            <path d="M 100 75 L 135.36 48.22 A 50 50 0 0 1 135.36 101.78 Z" fill="#8b5cf6" opacity="0.7" />
            <path d="M 100 75 L 135.36 101.78 A 50 50 0 0 1 64.64 101.78 Z" fill="#10b981" opacity="0.7" />
            <path d="M 100 75 L 64.64 101.78 A 50 50 0 0 1 100 25 Z" fill="#f59e0b" opacity="0.7" />
          </svg>
        )

      case 'barchart':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Axes */}
            <line x1="30" y1="20" x2="30" y2="130" stroke="#64748b" strokeWidth="2" />
            <line x1="30" y1="130" x2="180" y2="130" stroke="#64748b" strokeWidth="2" />

            {/* Bars */}
            <rect x="45" y="60" width="20" height="70" fill="#3b82f6" opacity="0.7" />
            <rect x="75" y="40" width="20" height="90" fill="#8b5cf6" opacity="0.7" />
            <rect x="105" y="80" width="20" height="50" fill="#10b981" opacity="0.7" />
            <rect x="135" y="50" width="20" height="80" fill="#f59e0b" opacity="0.7" />
            <rect x="165" y="70" width="20" height="60" fill="#ef4444" opacity="0.7" />
          </svg>
        )

      case 'linechart':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Axes */}
            <line x1="30" y1="20" x2="30" y2="130" stroke="#64748b" strokeWidth="2" />
            <line x1="30" y1="130" x2="180" y2="130" stroke="#64748b" strokeWidth="2" />

            {/* Grid */}
            <line x1="30" y1="100" x2="180" y2="100" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="30" y1="70" x2="180" y2="70" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="30" y1="40" x2="180" y2="40" stroke="#e2e8f0" strokeWidth="1" />

            {/* Line */}
            <polyline
              points="40,90 70,60 100,75 130,40 160,55"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3"
            />

            {/* Points */}
            <circle cx="40" cy="90" r="4" fill="#3b82f6" />
            <circle cx="70" cy="60" r="4" fill="#3b82f6" />
            <circle cx="100" cy="75" r="4" fill="#3b82f6" />
            <circle cx="130" cy="40" r="4" fill="#3b82f6" />
            <circle cx="160" cy="55" r="4" fill="#3b82f6" />
          </svg>
        )

      case 'erddiagram':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Entity boxes */}
            <rect x="20" y="20" width="60" height="40" rx="4" fill="#3b82f6" opacity="0.6" />
            <line x1="20" y1="35" x2="80" y2="35" stroke="#1e40af" strokeWidth="1" />

            <rect x="120" y="20" width="60" height="40" rx="4" fill="#8b5cf6" opacity="0.6" />
            <line x1="120" y1="35" x2="180" y2="35" stroke="#6d28d9" strokeWidth="1" />

            <rect x="70" y="90" width="60" height="40" rx="4" fill="#10b981" opacity="0.6" />
            <line x1="70" y1="105" x2="130" y2="105" stroke="#059669" strokeWidth="1" />

            {/* Relationship lines */}
            <path d="M 50 60 L 100 90" stroke="#64748b" strokeWidth="2" fill="none" />
            <path d="M 150 60 L 100 90" stroke="#64748b" strokeWidth="2" fill="none" />

            {/* Relationship diamond */}
            <polygon points="100,70 110,75 100,80 90,75" fill="#f59e0b" opacity="0.7" />
          </svg>
        )

      case 'architecture':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Layers */}
            <rect x="30" y="15" width="140" height="25" rx="3" fill="#3b82f6" opacity="0.6" />
            <rect x="30" y="50" width="140" height="25" rx="3" fill="#8b5cf6" opacity="0.6" />
            <rect x="30" y="85" width="140" height="25" rx="3" fill="#10b981" opacity="0.6" />
            <rect x="30" y="120" width="140" height="25" rx="3" fill="#f59e0b" opacity="0.6" />

            {/* Connecting arrows */}
            <path d="M 100 40 L 100 50" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow)" />
            <path d="M 100 75 L 100 85" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow)" />
            <path d="M 100 110 L 100 120" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow)" />

            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
              </marker>
            </defs>
          </svg>
        )

      case 'statediagram':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* States */}
            <circle cx="50" cy="40" r="8" fill="#000" opacity="0.8" />
            <rect x="80" y="20" width="50" height="40" rx="20" fill="#3b82f6" opacity="0.6" />
            <rect x="80" y="80" width="50" height="40" rx="20" fill="#8b5cf6" opacity="0.6" />
            <circle cx="160" cy="60" r="15" fill="#10b981" opacity="0.6" />
            <circle cx="160" cy="60" r="12" fill="#10b981" opacity="0.8" />

            {/* Transitions */}
            <path d="M 58 40 L 80 40" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M 105 60 L 105 80" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M 130 100 L 150 70" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />

            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
              </marker>
            </defs>
          </svg>
        )

      case 'journey':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Journey path */}
            <path
              d="M 20 100 Q 50 60, 80 80 T 140 60 T 180 90"
              stroke="#3b82f6"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
            />

            {/* Journey points */}
            <circle cx="20" cy="100" r="6" fill="#10b981" opacity="0.8" />
            <circle cx="80" cy="80" r="6" fill="#3b82f6" opacity="0.8" />
            <circle cx="140" cy="60" r="6" fill="#8b5cf6" opacity="0.8" />
            <circle cx="180" cy="90" r="6" fill="#f59e0b" opacity="0.8" />

            {/* Emotion indicators */}
            <rect x="15" y="20" width="10" height="70" rx="2" fill="#10b981" opacity="0.3" />
            <rect x="75" y="40" width="10" height="50" rx="2" fill="#3b82f6" opacity="0.3" />
            <rect x="135" y="10" width="10" height="80" rx="2" fill="#8b5cf6" opacity="0.3" />
            <rect x="175" y="50" width="10" height="40" rx="2" fill="#f59e0b" opacity="0.3" />
          </svg>
        )

      case 'gitgraph':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Main branch */}
            <line x1="40" y1="30" x2="40" y2="120" stroke="#3b82f6" strokeWidth="3" />
            <circle cx="40" cy="30" r="5" fill="#3b82f6" />
            <circle cx="40" cy="60" r="5" fill="#3b82f6" />
            <circle cx="40" cy="90" r="5" fill="#3b82f6" />
            <circle cx="40" cy="120" r="5" fill="#3b82f6" />

            {/* Feature branch */}
            <path d="M 40 60 Q 70 60, 100 70" stroke="#10b981" strokeWidth="3" fill="none" />
            <line x1="100" y1="70" x2="100" y2="100" stroke="#10b981" strokeWidth="3" />
            <circle cx="100" cy="70" r="5" fill="#10b981" />
            <circle cx="100" cy="100" r="5" fill="#10b981" />

            {/* Merge back */}
            <path d="M 100 100 Q 70 100, 40 90" stroke="#10b981" strokeWidth="3" fill="none" />

            {/* Another branch */}
            <path d="M 40 90 Q 100 90, 140 100" stroke="#8b5cf6" strokeWidth="3" fill="none" />
            <circle cx="140" cy="100" r="5" fill="#8b5cf6" />
          </svg>
        )

      case 'quadrantchart':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Axes */}
            <line x1="100" y1="20" x2="100" y2="130" stroke="#64748b" strokeWidth="2" />
            <line x1="30" y1="75" x2="170" y2="75" stroke="#64748b" strokeWidth="2" />

            {/* Quadrant backgrounds */}
            <rect x="30" y="20" width="70" height="55" fill="#3b82f6" opacity="0.1" />
            <rect x="100" y="20" width="70" height="55" fill="#10b981" opacity="0.1" />
            <rect x="30" y="75" width="70" height="55" fill="#f59e0b" opacity="0.1" />
            <rect x="100" y="75" width="70" height="55" fill="#ef4444" opacity="0.1" />

            {/* Data points */}
            <circle cx="60" cy="45" r="5" fill="#3b82f6" opacity="0.8" />
            <circle cx="75" cy="50" r="5" fill="#3b82f6" opacity="0.8" />
            <circle cx="130" cy="40" r="5" fill="#10b981" opacity="0.8" />
            <circle cx="145" cy="55" r="5" fill="#10b981" opacity="0.8" />
            <circle cx="50" cy="95" r="5" fill="#f59e0b" opacity="0.8" />
            <circle cx="125" cy="100" r="5" fill="#ef4444" opacity="0.8" />
            <circle cx="140" cy="110" r="5" fill="#ef4444" opacity="0.8" />
          </svg>
        )

      case 'requirement':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Requirement boxes */}
            <rect x="30" y="20" width="140" height="20" rx="3" fill="#3b82f6" opacity="0.6" />
            <rect x="30" y="50" width="140" height="20" rx="3" fill="#8b5cf6" opacity="0.6" />
            <rect x="30" y="80" width="140" height="20" rx="3" fill="#10b981" opacity="0.6" />
            <rect x="30" y="110" width="140" height="20" rx="3" fill="#f59e0b" opacity="0.6" />

            {/* Checkmarks */}
            <polyline points="40,30 44,34 50,26" stroke="#fff" strokeWidth="2" fill="none" />
            <polyline points="40,60 44,64 50,56" stroke="#fff" strokeWidth="2" fill="none" />
            <polyline points="40,90 44,94 50,86" stroke="#fff" strokeWidth="2" fill="none" />

            {/* Dependency lines */}
            <line x1="175" y1="30" x2="185" y2="60" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3" />
            <line x1="175" y1="60" x2="185" y2="90" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3" />
          </svg>
        )

      case 'c4diagram':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* System context */}
            <rect x="70" y="10" width="60" height="50" rx="4" fill="#3b82f6" opacity="0.6" />

            {/* Containers */}
            <rect x="20" y="80" width="50" height="40" rx="3" fill="#8b5cf6" opacity="0.6" />
            <rect x="80" y="80" width="50" height="40" rx="3" fill="#8b5cf6" opacity="0.6" />
            <rect x="140" y="80" width="50" height="40" rx="3" fill="#8b5cf6" opacity="0.6" />

            {/* Relationships */}
            <path d="M 100 60 L 45 80" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M 100 60 L 105 80" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M 100 60 L 165 80" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />

            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
              </marker>
            </defs>
          </svg>
        )

      case 'timeline':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Timeline line */}
            <line x1="30" y1="75" x2="170" y2="75" stroke="#64748b" strokeWidth="3" />

            {/* Timeline points */}
            <circle cx="40" cy="75" r="6" fill="#3b82f6" opacity="0.8" />
            <circle cx="80" cy="75" r="6" fill="#8b5cf6" opacity="0.8" />
            <circle cx="120" cy="75" r="6" fill="#10b981" opacity="0.8" />
            <circle cx="160" cy="75" r="6" fill="#f59e0b" opacity="0.8" />

            {/* Event markers */}
            <rect x="30" y="30" width="20" height="30" rx="2" fill="#3b82f6" opacity="0.3" />
            <rect x="70" y="90" width="20" height="30" rx="2" fill="#8b5cf6" opacity="0.3" />
            <rect x="110" y="30" width="20" height="30" rx="2" fill="#10b981" opacity="0.3" />
            <rect x="150" y="90" width="20" height="30" rx="2" fill="#f59e0b" opacity="0.3" />

            {/* Connecting lines */}
            <line x1="40" y1="60" x2="40" y2="75" stroke="#3b82f6" strokeWidth="2" />
            <line x1="80" y1="75" x2="80" y2="90" stroke="#8b5cf6" strokeWidth="2" />
            <line x1="120" y1="60" x2="120" y2="75" stroke="#10b981" strokeWidth="2" />
            <line x1="160" y1="75" x2="160" y2="90" stroke="#f59e0b" strokeWidth="2" />
          </svg>
        )

      case 'process':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Process flow */}
            <rect x="20" y="40" width="40" height="30" rx="4" fill="#3b82f6" opacity="0.6" />
            <rect x="80" y="40" width="40" height="30" rx="4" fill="#8b5cf6" opacity="0.6" />
            <rect x="140" y="40" width="40" height="30" rx="4" fill="#10b981" opacity="0.6" />

            {/* Subprocess */}
            <rect x="80" y="90" width="40" height="30" rx="4" fill="#f59e0b" opacity="0.6" />

            {/* Flow arrows */}
            <path d="M 60 55 L 80 55" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M 120 55 L 140 55" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M 100 70 L 100 90" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />

            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
              </marker>
            </defs>
          </svg>
        )

      case 'infographic':
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            {/* Icon elements */}
            <circle cx="50" cy="50" r="20" fill="#3b82f6" opacity="0.6" />
            <rect x="90" y="30" width="40" height="40" rx="4" fill="#8b5cf6" opacity="0.6" />
            <polygon points="160,30 180,60 140,60" fill="#10b981" opacity="0.6" />

            {/* Stats bars */}
            <rect x="30" y="90" width="30" height="10" rx="2" fill="#3b82f6" opacity="0.7" />
            <rect x="70" y="100" width="50" height="10" rx="2" fill="#8b5cf6" opacity="0.7" />
            <rect x="130" y="95" width="40" height="10" rx="2" fill="#10b981" opacity="0.7" />

            {/* Decorative elements */}
            <circle cx="50" cy="120" r="4" fill="#f59e0b" />
            <circle cx="110" cy="120" r="4" fill="#ef4444" />
            <circle cx="150" cy="120" r="4" fill="#06b6d4" />
          </svg>
        )

      default:
        return (
          <svg viewBox="0 0 200 150" className="w-full h-full">
            <rect x="50" y="40" width="100" height="70" rx="8" fill="#3b82f6" opacity="0.3" />
            <circle cx="100" cy="75" r="20" fill="#8b5cf6" opacity="0.5" />
          </svg>
        )
    }
  }

  return (
    <div className={cn('bg-gradient-to-br from-orange-50 to-red-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg overflow-hidden', className)}>
      {getPreviewSVG(type)}
    </div>
  )
}
