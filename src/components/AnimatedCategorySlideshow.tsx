import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import VisualizationPreview from '@/components/VisualizationPreview'

const allCategories = [
  { id: 'flowchart', color: 'from-blue-50 to-cyan-50' },
  { id: 'mindmap', color: 'from-purple-50 to-pink-50' },
  { id: 'gantt', color: 'from-orange-50 to-amber-50' },
  { id: 'sequence', color: 'from-teal-50 to-cyan-50' },
  { id: 'class', color: 'from-indigo-50 to-blue-50' },
  { id: 'erddiagram', color: 'from-emerald-50 to-teal-50' },
  { id: 'statediagram', color: 'from-violet-50 to-purple-50' },
  { id: 'journey', color: 'from-rose-50 to-pink-50' },
  { id: 'gitgraph', color: 'from-lime-50 to-green-50' },
  { id: 'quadrantchart', color: 'from-fuchsia-50 to-pink-50' },
  { id: 'requirement', color: 'from-sky-50 to-blue-50' },
  { id: 'architecture', color: 'from-slate-50 to-gray-50' },
  { id: 'piechart', color: 'from-red-50 to-orange-50' },
]

// Fisher-Yates shuffle algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export default function AnimatedCategorySlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Randomize categories on component mount
  const categories = useMemo(() => shuffleArray(allCategories), [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % categories.length)
    }, 1200) // Change every 1.2 seconds

    return () => clearInterval(interval)
  }, [categories.length])

  const currentCategory = categories[currentIndex]

  return (
    <div className="relative w-full h-32 overflow-hidden rounded-lg">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className={`absolute inset-0 bg-gradient-to-br ${currentCategory.color} rounded-lg`}
        >
          <VisualizationPreview type={currentCategory.id} className="h-full" />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
