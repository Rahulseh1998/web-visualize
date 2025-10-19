import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { VisualizationIcon } from '@/lib/visualization-icons'
import VisualizationPreview from '@/components/VisualizationPreview'

interface CategoryCardProps {
  category: string
  name: string
  count: number
  onClick: () => void
}

const categoryColors: Record<string, { bg: string; border: string; text: string }> = {
  flowchart: { bg: 'from-blue-50 to-cyan-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-blue-600' },
  mindmap: { bg: 'from-purple-50 to-pink-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-purple-600' },
  gantt: { bg: 'from-orange-50 to-amber-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-orange-600' },
  sequence: { bg: 'from-teal-50 to-cyan-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-teal-600' },
  class: { bg: 'from-indigo-50 to-blue-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-indigo-600' },
  erddiagram: { bg: 'from-emerald-50 to-teal-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-emerald-600' },
  statediagram: { bg: 'from-violet-50 to-purple-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-violet-600' },
  journey: { bg: 'from-rose-50 to-pink-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-rose-600' },
  gitgraph: { bg: 'from-lime-50 to-green-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-lime-600' },
  quadrantchart: { bg: 'from-fuchsia-50 to-pink-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-fuchsia-600' },
  requirement: { bg: 'from-sky-50 to-blue-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-sky-600' },
  architecture: { bg: 'from-slate-50 to-gray-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-slate-600' },
  c4diagram: { bg: 'from-amber-50 to-yellow-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-amber-600' },
  timeline: { bg: 'from-cyan-50 to-blue-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-cyan-600' },
  process: { bg: 'from-green-50 to-emerald-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-green-600' },
  piechart: { bg: 'from-red-50 to-orange-50', border: 'border-gray-300 dark:border-gray-700', text: 'text-red-600' },
}

export default function CategoryCard({ category, name, count, onClick }: CategoryCardProps) {
  const colors = categoryColors[category] || { bg: 'from-gray-50 to-slate-50', border: 'border-gray-200', text: 'text-gray-600' }

  return (
    <Card
      className={`group overflow-hidden cursor-pointer hover:shadow-md transition-all border ${colors.border} hover:border-primary/50`}
      onClick={onClick}
    >
      {/* Preview Section */}
      <div className={`bg-gradient-to-br ${colors.bg} relative`}>
        <VisualizationPreview type={category} className="h-36" />
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="text-xs font-medium">
            {count}
          </Badge>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-3 bg-white dark:bg-gray-950">
        <div className="flex items-center gap-2.5">
          <div className={`flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br ${colors.bg} flex items-center justify-center border ${colors.border}`}>
            <VisualizationIcon typeId={category} className={colors.text} size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm">{name}</h3>
            <p className="text-xs text-muted-foreground">
              {count} {count === 1 ? 'example' : 'examples'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
