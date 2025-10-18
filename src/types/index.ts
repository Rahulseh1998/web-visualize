export type VisualizationType = {
  id: string
  name: string
  icon: string
  description: string
  confidence: number
}

export type RefinementOptions = {
  style: 'Professional' | 'Minimal' | 'Playful' | 'Technical'
  colorScheme: 'Vibrant' | 'Pastel' | 'Monochrome' | 'Professional'
  layout: 'Horizontal' | 'Vertical' | 'Circular'
  detailLevel: number
  customInstructions: string
}
