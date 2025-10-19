/**
 * DocumentService - Manages markdown document storage and retrieval
 * Uses localStorage for client-side persistence
 */

export interface Document {
  id: string
  title: string
  content: string // raw markdown content
  tags: string[] // tag IDs
  createdAt: number
  updatedAt: number
  wordCount: number
  lastVisualized?: {
    text: string
    visualizationId: string
    timestamp: number
  }
}

const STORAGE_KEY = 'visualize_ai_documents'
const MAX_DOCUMENTS = 100

export class DocumentService {
  /**
   * Get all documents from localStorage
   */
  static getAll(): Document[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (!data) return []

      const documents = JSON.parse(data)
      // Sort by most recently updated first
      return documents.sort((a: Document, b: Document) => b.updatedAt - a.updatedAt)
    } catch (error) {
      console.error('Error loading documents:', error)
      return []
    }
  }

  /**
   * Get a single document by ID
   */
  static getById(id: string): Document | null {
    const documents = this.getAll()
    return documents.find(doc => doc.id === id) || null
  }

  /**
   * Create a new document
   */
  static create(title: string, content: string = '', tags: string[] = []): Document {
    const documents = this.getAll()

    const newDocument: Document = {
      id: this.generateId(),
      title: title || 'Untitled Document',
      content,
      tags,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      wordCount: this.countWords(content),
    }

    documents.unshift(newDocument)

    // Limit to MAX_DOCUMENTS
    if (documents.length > MAX_DOCUMENTS) {
      documents.splice(MAX_DOCUMENTS)
    }

    this.saveAll(documents)
    return newDocument
  }

  /**
   * Update an existing document
   */
  static update(id: string, updates: Partial<Omit<Document, 'id' | 'createdAt'>>): Document | null {
    const documents = this.getAll()
    const index = documents.findIndex(doc => doc.id === id)

    if (index === -1) return null

    documents[index] = {
      ...documents[index],
      ...updates,
      updatedAt: Date.now(),
      wordCount: updates.content !== undefined ? this.countWords(updates.content) : documents[index].wordCount,
    }

    this.saveAll(documents)
    return documents[index]
  }

  /**
   * Rename a document
   */
  static rename(id: string, newTitle: string): Document | null {
    return this.update(id, { title: newTitle })
  }

  /**
   * Delete a document
   */
  static delete(id: string): boolean {
    const documents = this.getAll()
    const filtered = documents.filter(doc => doc.id !== id)

    if (filtered.length === documents.length) return false

    this.saveAll(filtered)
    return true
  }

  /**
   * Get documents by tag
   */
  static getByTag(tagId: string): Document[] {
    return this.getAll().filter(doc => doc.tags.includes(tagId))
  }

  /**
   * Get documents by multiple tags (AND logic)
   */
  static getByTags(tagIds: string[]): Document[] {
    if (tagIds.length === 0) return this.getAll()

    return this.getAll().filter(doc =>
      tagIds.every(tagId => doc.tags.includes(tagId))
    )
  }

  /**
   * Search documents by title or content
   */
  static search(query: string): Document[] {
    if (!query.trim()) return this.getAll()

    const lowerQuery = query.toLowerCase()
    return this.getAll().filter(doc =>
      doc.title.toLowerCase().includes(lowerQuery) ||
      doc.content.toLowerCase().includes(lowerQuery)
    )
  }

  /**
   * Add visualization reference to document
   */
  static addVisualization(
    documentId: string,
    text: string,
    visualizationId: string
  ): Document | null {
    return this.update(documentId, {
      lastVisualized: {
        text,
        visualizationId,
        timestamp: Date.now(),
      }
    })
  }

  /**
   * Clear all documents (with confirmation)
   */
  static clear(): void {
    localStorage.removeItem(STORAGE_KEY)
  }

  /**
   * Get storage size in bytes
   */
  static getStorageSize(): number {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? new Blob([data]).size : 0
    } catch {
      return 0
    }
  }

  /**
   * Export document as markdown file
   */
  static exportAsMarkdown(id: string): void {
    const doc = this.getById(id)
    if (!doc) return

    const blob = new Blob([doc.content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${doc.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  /**
   * Import markdown content
   */
  static async importFromFile(file: File): Promise<Document> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        const content = e.target?.result as string
        const title = file.name.replace(/\.md$/i, '')
        const doc = this.create(title, content)
        resolve(doc)
      }

      reader.onerror = () => reject(new Error('Failed to read file'))
      reader.readAsText(file)
    })
  }

  /**
   * Duplicate a document
   */
  static duplicate(id: string): Document | null {
    const original = this.getById(id)
    if (!original) return null

    return this.create(
      `${original.title} (Copy)`,
      original.content,
      original.tags
    )
  }

  // Private helper methods

  private static saveAll(documents: Document[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(documents))
    } catch (error) {
      console.error('Error saving documents:', error)
      throw new Error('Failed to save document. Storage might be full.')
    }
  }

  private static generateId(): string {
    return `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private static countWords(text: string): number {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length
  }

  /**
   * Get formatted storage size
   */
  static getFormattedStorageSize(): string {
    const bytes = this.getStorageSize()
    if (bytes === 0) return '0 B'

    const k = 1024
    const sizes = ['B', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))

    return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`
  }

  /**
   * Get document statistics
   */
  static getStats() {
    const documents = this.getAll()
    const totalWords = documents.reduce((sum, doc) => sum + doc.wordCount, 0)

    return {
      totalDocuments: documents.length,
      totalWords,
      storageSize: this.getFormattedStorageSize(),
    }
  }
}
