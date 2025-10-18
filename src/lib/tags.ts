export interface Tag {
  id: string
  name: string
  color: string
  createdAt: number
}

const STORAGE_KEY = 'visualize_ai_tags'

// Predefined color palette for tags
export const TAG_COLORS = [
  { name: 'Red', value: '#ef4444', bg: 'bg-red-500', text: 'text-white' },
  { name: 'Orange', value: '#f97316', bg: 'bg-orange-500', text: 'text-white' },
  { name: 'Amber', value: '#f59e0b', bg: 'bg-amber-500', text: 'text-white' },
  { name: 'Yellow', value: '#eab308', bg: 'bg-yellow-500', text: 'text-white' },
  { name: 'Lime', value: '#84cc16', bg: 'bg-lime-500', text: 'text-white' },
  { name: 'Green', value: '#22c55e', bg: 'bg-green-500', text: 'text-white' },
  { name: 'Emerald', value: '#10b981', bg: 'bg-emerald-500', text: 'text-white' },
  { name: 'Teal', value: '#14b8a6', bg: 'bg-teal-500', text: 'text-white' },
  { name: 'Cyan', value: '#06b6d4', bg: 'bg-cyan-500', text: 'text-white' },
  { name: 'Sky', value: '#0ea5e9', bg: 'bg-sky-500', text: 'text-white' },
  { name: 'Blue', value: '#3b82f6', bg: 'bg-blue-500', text: 'text-white' },
  { name: 'Indigo', value: '#6366f1', bg: 'bg-indigo-500', text: 'text-white' },
  { name: 'Violet', value: '#8b5cf6', bg: 'bg-violet-500', text: 'text-white' },
  { name: 'Purple', value: '#a855f7', bg: 'bg-purple-500', text: 'text-white' },
  { name: 'Fuchsia', value: '#d946ef', bg: 'bg-fuchsia-500', text: 'text-white' },
  { name: 'Pink', value: '#ec4899', bg: 'bg-pink-500', text: 'text-white' },
  { name: 'Rose', value: '#f43f5e', bg: 'bg-rose-500', text: 'text-white' },
  { name: 'Slate', value: '#64748b', bg: 'bg-slate-500', text: 'text-white' },
  { name: 'Gray', value: '#6b7280', bg: 'bg-gray-500', text: 'text-white' },
  { name: 'Zinc', value: '#71717a', bg: 'bg-zinc-500', text: 'text-white' },
]

export class TagService {
  /**
   * Get all tags
   */
  static getAll(): Tag[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (!data) return []

      const tags: Tag[] = JSON.parse(data)
      return tags.sort((a, b) => a.name.localeCompare(b.name))
    } catch (error) {
      console.error('Failed to load tags:', error)
      return []
    }
  }

  /**
   * Get a single tag by ID
   */
  static getById(id: string): Tag | null {
    const all = this.getAll()
    return all.find((tag) => tag.id === id) || null
  }

  /**
   * Get multiple tags by IDs
   */
  static getByIds(ids: string[]): Tag[] {
    const all = this.getAll()
    return all.filter((tag) => ids.includes(tag.id))
  }

  /**
   * Create a new tag
   */
  static create(name: string, color: string): Tag {
    const tags = this.getAll()

    // Check for duplicate name
    if (tags.some((tag) => tag.name.toLowerCase() === name.toLowerCase())) {
      throw new Error('A tag with this name already exists')
    }

    const newTag: Tag = {
      id: `tag_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      color,
      createdAt: Date.now(),
    }

    tags.push(newTag)

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tags))
      return newTag
    } catch (error) {
      console.error('Failed to create tag:', error)
      throw new Error('Failed to create tag')
    }
  }

  /**
   * Update an existing tag
   */
  static update(id: string, updates: Partial<Pick<Tag, 'name' | 'color'>>): Tag | null {
    const tags = this.getAll()
    const index = tags.findIndex((tag) => tag.id === id)

    if (index === -1) return null

    // Check for duplicate name if name is being updated
    if (updates.name) {
      const nameExists = tags.some(
        (tag) => tag.id !== id && tag.name.toLowerCase() === updates.name!.toLowerCase()
      )
      if (nameExists) {
        throw new Error('A tag with this name already exists')
      }
    }

    const updated = {
      ...tags[index],
      ...updates,
    }

    tags[index] = updated

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tags))
      return updated
    } catch (error) {
      console.error('Failed to update tag:', error)
      return null
    }
  }

  /**
   * Delete a tag
   */
  static delete(id: string): boolean {
    const tags = this.getAll()
    const filtered = tags.filter((tag) => tag.id !== id)

    if (filtered.length === tags.length) {
      return false // Nothing was deleted
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
      return true
    } catch (error) {
      console.error('Failed to delete tag:', error)
      return false
    }
  }

  /**
   * Get color info by hex value
   */
  static getColorInfo(hexValue: string) {
    return TAG_COLORS.find((c) => c.value === hexValue) || TAG_COLORS[0]
  }
}
