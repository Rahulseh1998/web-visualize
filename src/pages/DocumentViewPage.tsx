import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import MDEditor from '@uiw/react-md-editor'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Edit2, Download, FileText } from 'lucide-react'
import { DocumentService, type Document } from '@/lib/documents'
import { TagService } from '@/lib/tags'

export default function DocumentViewPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [document, setDocument] = useState<Document | null>(null)

  useEffect(() => {
    if (id) {
      const doc = DocumentService.getById(id)
      if (doc) {
        setDocument(doc)
      } else {
        navigate('/documents')
      }
    }
  }, [id, navigate])

  if (!document) {
    return (
      <div className="container max-w-4xl mx-auto py-16 px-4 text-center">
        <p className="text-muted-foreground">Loading document...</p>
      </div>
    )
  }

  const docTags = TagService.getByIds(document.tags || [])

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <Button variant="ghost" size="sm" onClick={() => navigate('/documents')}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>

              <div className="flex items-center gap-2 flex-1 min-w-0">
                <FileText className="h-5 w-5 text-muted-foreground shrink-0" />
                <h1 className="text-xl font-semibold truncate">{document.title}</h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => DocumentService.exportAsMarkdown(document.id)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button size="sm" onClick={() => navigate(`/documents/${document.id}`)}>
                <Edit2 className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </div>
          </div>

          {/* Metadata */}
          <div className="flex items-center gap-4 mt-3 pt-3 border-t text-sm text-muted-foreground">
            <span>{document.wordCount} words</span>
            <span>•</span>
            <span>Created {new Date(document.createdAt).toLocaleDateString()}</span>
            <span>•</span>
            <span>Updated {new Date(document.updatedAt).toLocaleDateString()}</span>
          </div>

          {/* Tags */}
          {docTags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {docTags.map((tag) => (
                <Badge
                  key={tag.id}
                  variant="secondary"
                  style={{
                    backgroundColor: `${tag.color}20`,
                    color: tag.color,
                    borderColor: tag.color,
                  }}
                >
                  {tag.name}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 bg-muted/30">
        <div className="container max-w-4xl mx-auto px-4 py-8">
          <div className="bg-background rounded-lg border p-8 shadow-sm">
            <div data-color-mode="light">
              <MDEditor.Markdown source={document.content || '*Empty document*'} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
