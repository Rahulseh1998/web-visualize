import type { VisualizationType, RefinementOptions } from '@/types'

export interface SavedVisualization {
  id: string
  name: string
  text: string
  visualizationType: VisualizationType
  options: RefinementOptions
  result: {
    type: 'mermaid' | 'chart' | 'image'
    code: string
    data?: any
  }
  tags: string[] // Array of tag IDs
  createdAt: number
  updatedAt: number
}

const STORAGE_KEY = 'visualize_ai_history'
const MAX_HISTORY_ITEMS = 100

export class HistoryService {
  /**
   * Get all saved visualizations
   */
  static getAll(): SavedVisualization[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (!data) return []

      const history: SavedVisualization[] = JSON.parse(data)
      // Sort by most recent first
      return history.sort((a, b) => b.updatedAt - a.updatedAt)
    } catch (error) {
      console.error('Failed to load history:', error)
      return []
    }
  }

  /**
   * Get a single visualization by ID
   */
  static getById(id: string): SavedVisualization | null {
    const all = this.getAll()
    return all.find((item) => item.id === id) || null
  }

  /**
   * Save a new visualization
   */
  static save(
    text: string,
    visualizationType: VisualizationType,
    options: RefinementOptions,
    result: SavedVisualization['result'],
    tags: string[] = []
  ): SavedVisualization {
    const id = `viz_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const timestamp = Date.now()

    // Generate a default name based on visualization type
    const name = `${visualizationType.name} - ${new Date(timestamp).toLocaleDateString()}`

    const newItem: SavedVisualization = {
      id,
      name,
      text,
      visualizationType,
      options,
      result,
      tags,
      createdAt: timestamp,
      updatedAt: timestamp,
    }

    const history = this.getAll()
    history.unshift(newItem)

    // Keep only the latest MAX_HISTORY_ITEMS
    const trimmedHistory = history.slice(0, MAX_HISTORY_ITEMS)

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory))
      return newItem
    } catch (error) {
      console.error('Failed to save to history:', error)
      throw new Error('Failed to save visualization to history')
    }
  }

  /**
   * Update an existing visualization
   */
  static update(
    id: string,
    updates: Partial<Pick<SavedVisualization, 'name' | 'text' | 'options' | 'result' | 'tags'>>
  ): SavedVisualization | null {
    const history = this.getAll()
    const index = history.findIndex((item) => item.id === id)

    if (index === -1) return null

    const updated = {
      ...history[index],
      ...updates,
      updatedAt: Date.now(),
    }

    history[index] = updated

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
      return updated
    } catch (error) {
      console.error('Failed to update history item:', error)
      return null
    }
  }

  /**
   * Rename a visualization
   */
  static rename(id: string, newName: string): boolean {
    const result = this.update(id, { name: newName })
    return result !== null
  }

  /**
   * Delete a visualization
   */
  static delete(id: string): boolean {
    const history = this.getAll()
    const filtered = history.filter((item) => item.id !== id)

    if (filtered.length === history.length) {
      // Nothing was deleted
      return false
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
      return true
    } catch (error) {
      console.error('Failed to delete history item:', error)
      return false
    }
  }

  /**
   * Delete all history
   */
  static clear(): boolean {
    try {
      localStorage.removeItem(STORAGE_KEY)
      return true
    } catch (error) {
      console.error('Failed to clear history:', error)
      return false
    }
  }

  /**
   * Get storage size in bytes
   */
  static getStorageSize(): number {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? new Blob([data]).size : 0
  }

  /**
   * Get storage size in human-readable format
   */
  static getStorageSizeFormatted(): string {
    const bytes = this.getStorageSize()
    if (bytes === 0) return '0 Bytes'

    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }
}
