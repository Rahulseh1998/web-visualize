import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import MDEditor from '@uiw/react-md-editor'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  ArrowLeft,
  Save,
  Sparkles,
  Download,
  Eye,
  FileText,
  Loader2,
} from 'lucide-react'
import { DocumentService, type Document } from '@/lib/documents'
import TagSelector from '@/components/TagSelector'
import VisualizeDialog from '@/components/VisualizeDialog'

export default function DocumentEditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [document, setDocument] = useState<Document | null>(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<number | null>(null)
  const [selectedText, setSelectedText] = useState('')
  const [showVisualizeDialog, setShowVisualizeDialog] = useState(false)
  const autoSaveTimerRef = useRef<NodeJS.Timeout>()

  // Load document if editing existing one
  useEffect(() => {
    if (id && id !== 'new') {
      const doc = DocumentService.getById(id)
      if (doc) {
        setDocument(doc)
        setTitle(doc.title)
        setContent(doc.content)
        setSelectedTags(doc.tags || [])
      } else {
        // Document not found, redirect to documents page
        navigate('/documents')
      }
    } else {
      // New document
      setTitle('Untitled Document')
      setContent('')
      setSelectedTags([])
    }
  }, [id, navigate])

  // Auto-save functionality
  useEffect(() => {
    // Clear existing timer
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current)
    }

    // Don't auto-save if content hasn't changed or is empty
    if (!title.trim() && !content.trim()) return

    // Set new timer for auto-save after 2 seconds of inactivity
    autoSaveTimerRef.current = setTimeout(() => {
      handleSave(true)
    }, 2000)

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current)
      }
    }
  }, [title, content, selectedTags])

  const handleSave = async (isAutoSave = false) => {
    if (!isAutoSave) {
      setIsSaving(true)
    }

    try {
      if (document && id !== 'new') {
        // Update existing document
        DocumentService.update(document.id, {
          title: title.trim() || 'Untitled Document',
          content,
          tags: selectedTags,
        })
      } else {
        // Create new document
        const newDoc = DocumentService.create(
          title.trim() || 'Untitled Document',
          content,
          selectedTags
        )
        setDocument(newDoc)
        // Update URL to reflect the new document ID
        navigate(`/documents/${newDoc.id}`, { replace: true })
      }

      setLastSaved(Date.now())

      if (!isAutoSave) {
        // Show saved message briefly
        setTimeout(() => setIsSaving(false), 500)
      }
    } catch (error) {
      console.error('Save failed:', error)
      setIsSaving(false)
      alert('Failed to save document. Storage might be full.')
    }
  }

  const handleExport = () => {
    if (document) {
      DocumentService.exportAsMarkdown(document.id)
    } else {
      // Create temporary document for export
      const blob = new Blob([content], { type: 'text/markdown' })
      const url = URL.createObjectURL(blob)
      const link = window.document.createElement('a')
      link.href = url
      link.download = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.md`
      window.document.body.appendChild(link)
      link.click()
      window.document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }
  }

  const handleVisualizeSelection = () => {
    // Get selected text from the editor
    const selection = window.getSelection()?.toString()
    if (selection && selection.trim()) {
      setSelectedText(selection.trim())
      setShowVisualizeDialog(true)
    } else {
      alert('Please select some text to visualize')
    }
  }

  const handleVisualizeComplete = (visualizationId: string) => {
    // Save reference to the visualization in the document
    if (document && selectedText) {
      DocumentService.addVisualization(document.id, selectedText, visualizationId)
    }
    setShowVisualizeDialog(false)
    setSelectedText('')
  }

  const formatLastSaved = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)

    if (seconds < 10) return 'just now'
    if (seconds < 60) return `${seconds} seconds ago`
    if (minutes === 1) return '1 minute ago'
    if (minutes < 60) return `${minutes} minutes ago`

    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const wordCount = content.trim().split(/\s+/).filter(word => word.length > 0).length

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Left side */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <Button variant="ghost" size="sm" onClick={() => navigate('/documents')}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>

              <div className="flex items-center gap-2 flex-1 min-w-0">
                <FileText className="h-5 w-5 text-muted-foreground shrink-0" />
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Document title..."
                  className="border-none shadow-none text-lg font-semibold focus-visible:ring-0 px-2 max-w-md"
                />
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {lastSaved && (
                <span className="text-xs text-muted-foreground">
                  Saved {formatLastSaved(lastSaved)}
                </span>
              )}

              <Button variant="outline" size="sm" onClick={handleVisualizeSelection}>
                <Sparkles className="h-4 w-4 mr-2" />
                Visualize Selection
              </Button>

              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>

              <Button variant="outline" size="sm" onClick={() => navigate(`/documents/${id}/view`)}>
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>

              <Button onClick={() => handleSave(false)} disabled={isSaving} size="sm">
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Second row: Tags and metadata */}
          <div className="flex items-center gap-4 mt-3 pt-3 border-t">
            <div className="flex-1">
              <TagSelector
                selectedTags={selectedTags}
                onChange={setSelectedTags}
                mode="assign"
              />
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{wordCount} words</span>
              {document && (
                <>
                  <span>•</span>
                  <span>
                    Created {new Date(document.createdAt).toLocaleDateString()}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full" data-color-mode="light">
          <MDEditor
            value={content}
            onChange={(val) => setContent(val || '')}
            height="100%"
            preview="live"
            hideToolbar={false}
            enableScroll={true}
            visibleDragbar={true}
            highlightEnable={true}
            textareaProps={{
              placeholder: 'Start writing your markdown document here...\n\nYou can select any text and click "Visualize Selection" to create diagrams, charts, or other visualizations.',
            }}
          />
        </div>
      </div>

      {/* Visualize Dialog */}
      {showVisualizeDialog && (
        <VisualizeDialog
          open={showVisualizeDialog}
          onOpenChange={(open) => {
            setShowVisualizeDialog(open)
            if (!open) setSelectedText('')
          }}
          initialText={selectedText}
          onComplete={handleVisualizeComplete}
        />
      )}
    </div>
  )
}
