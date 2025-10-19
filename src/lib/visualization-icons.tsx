import {
  GitBranch,
  Brain,
  Calendar,
  ArrowRightLeft,
  Box,
  Database,
  CircleDot,
  Map,
  GitCommit,
  Grid2X2,
  ClipboardList,
  Building2,
  Package,
  Clock,
  Workflow,
  PieChart,
  Image,
  type LucideIcon,
} from 'lucide-react'

// Map of visualization type IDs to Lucide icons
export const visualizationIconMap: Record<string, LucideIcon> = {
  // Mermaid Diagram Types
  flowchart: GitBranch,        // Branching/flow paths
  mindmap: Brain,              // Mind/thinking
  gantt: Calendar,             // Timeline/schedule
  sequence: ArrowRightLeft,    // Bidirectional flow
  class: Box,                  // Structured boxes
  erddiagram: Database,        // Database relationships
  statediagram: CircleDot,     // State transitions
  journey: Map,                // User journey/path
  gitgraph: GitCommit,         // Git commits/branches
  quadrantchart: Grid2X2,      // 2x2 grid
  requirement: ClipboardList,  // Requirements checklist
  architecture: Building2,     // System architecture
  c4diagram: Package,          // Component packages
  timeline: Clock,             // Time-based
  process: Workflow,           // Process flow
  piechart: PieChart,          // Pie chart

  // Other
  infographic: Image,          // Visual infographic
}

// Helper function to get icon component by type ID
export function getVisualizationIcon(typeId: string): LucideIcon {
  return visualizationIconMap[typeId] || Box
}

// Helper component to render visualization icon
interface VisualizationIconProps {
  typeId: string
  className?: string
  size?: number
}

export function VisualizationIcon({ typeId, className, size = 24 }: VisualizationIconProps) {
  const IconComponent = getVisualizationIcon(typeId)
  return <IconComponent className={className} size={size} />
}
