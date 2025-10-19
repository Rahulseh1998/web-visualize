import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { DocumentService, type Document } from '@/lib/documents'
import { TagService } from '@/lib/tags'
import {
  MoreVertical,
  Trash2,
  Edit2,
  Eye,
  Download,
  Copy,
  FileText,
  Plus,
  Tags,
  Filter,
  X,
  Calendar,
} from 'lucide-react'
import TagSelector from '@/components/TagSelector'
import TagManager from '@/components/TagManager'

export default function DocumentsPage() {
  const navigate = useNavigate()
  const [documents, setDocuments] = useState<Document[]>([])
  const [filteredDocuments, setFilteredDocuments] = useState<Document[]>([])
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [itemToDelete, setItemToDelete] = useState<string | null>(null)
  const [filterTags, setFilterTags] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'month'>('all')
  const [tagManagerOpen, setTagManagerOpen] = useState(false)

  useEffect(() => {
    loadDocuments()
  }, [])

  useEffect(() => {
    // Apply filters (tags, search, and date)
    let filtered = documents

    // Filter by date
    if (dateFilter !== 'all') {
      const now = Date.now()
      const oneDayMs = 24 * 60 * 60 * 1000
      let cutoffDate: number

      switch (dateFilter) {
        case 'today':
          const today = new Date()
          today.setHours(0, 0, 0, 0)
          cutoffDate = today.getTime()
          break
        case 'week':
          cutoffDate = now - 7 * oneDayMs
          break
        case 'month':
          cutoffDate = now - 30 * oneDayMs
          break
        default:
          cutoffDate = 0
      }

      filtered = filtered.filter((doc) => doc.updatedAt >= cutoffDate)
    }

    // Filter by tags
    if (filterTags.length > 0) {
      filtered = filtered.filter((doc) => filterTags.some((tagId) => doc.tags?.includes(tagId)))
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (doc) =>
          doc.title.toLowerCase().includes(query) || doc.content.toLowerCase().includes(query)
      )
    }

    setFilteredDocuments(filtered)
  }, [documents, filterTags, searchQuery, dateFilter])

  const loadDocuments = () => {
    const docs = DocumentService.getAll()
    setDocuments(docs)
    setFilteredDocuments(docs)
  }

  const handleDelete = (id: string) => {
    setItemToDelete(id)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (itemToDelete) {
      DocumentService.delete(itemToDelete)
      loadDocuments()
    }
    setDeleteDialogOpen(false)
    setItemToDelete(null)
  }

  const handleDuplicate = (id: string) => {
    DocumentService.duplicate(id)
    loadDocuments()
  }

  const handleExport = (id: string) => {
    DocumentService.exportAsMarkdown(id)
  }

  const handleCopy = async (doc: Document) => {
    try {
      await navigator.clipboard.writeText(doc.content)
      alert('Document content copied to clipboard!')
    } catch (error) {
      console.error('Copy failed:', error)
    }
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getPreviewText = (content: string, maxLength: number = 150) => {
    const text = content.replace(/[#*`_~\[\]()]/g, '').trim()
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text
  }

  if (documents.length === 0) {
    return (
      <div className="container max-w-6xl mx-auto py-16 px-4">
        <div className="text-center space-y-4">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-bold">No Documents Yet</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Create your first markdown document to get started. You can write notes, documentation, or
            any text you want to visualize later.
          </p>
          <Button onClick={() => navigate('/documents/new')} className="mt-4">
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Document
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container max-w-7xl mx-auto py-8 px-4">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Documents</h1>
            <p className="text-muted-foreground mt-1">
              {filteredDocuments.length} of {documents.length}{' '}
              {documents.length === 1 ? 'document' : 'documents'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button onClick={() => setTagManagerOpen(true)} variant="outline" size="sm">
              <Tags className="h-4 w-4 mr-2" />
              Manage Tags
            </Button>
            <div className="text-sm text-muted-foreground">
              Storage: {DocumentService.getFormattedStorageSize()}
            </div>
            <Button onClick={() => navigate('/documents/new')}>
              <Plus className="h-4 w-4 mr-2" />
              New Document
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="space-y-3">
          <div className="flex gap-3 items-center">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Input
                placeholder="Search by title or content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Filter className="h-4 w-4" />
              </div>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Date Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  {dateFilter === 'all' && 'All Time'}
                  {dateFilter === 'today' && 'Today'}
                  {dateFilter === 'week' && 'This Week'}
                  {dateFilter === 'month' && 'This Month'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setDateFilter('all')}>All Time</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDateFilter('today')}>Today</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDateFilter('week')}>This Week</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDateFilter('month')}>This Month</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Tag Filter */}
          <TagSelector
            selectedTags={filterTags}
            onChange={setFilterTags}
            mode="filter"
          />
        </div>

        {/* Documents Grid */}
        {filteredDocuments.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No documents match your filters</p>
            <Button variant="ghost" onClick={() => { setSearchQuery(''); setFilterTags([]); setDateFilter('all'); }} className="mt-4">
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDocuments.map((doc) => {
              const docTags = TagService.getByIds(doc.tags || [])

              return (
                <Card
                  key={doc.id}
                  className="p-4 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(`/documents/${doc.id}`)}
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 flex-1 min-w-0">
                        <FileText className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <h3 className="font-semibold truncate">{doc.title}</h3>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); navigate(`/documents/${doc.id}`); }}>
                            <Edit2 className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); navigate(`/documents/${doc.id}/view`); }}>
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleCopy(doc); }}>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy Content
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleExport(doc.id); }}>
                            <Download className="h-4 w-4 mr-2" />
                            Export .md
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleDuplicate(doc.id); }}>
                            <Copy className="h-4 w-4 mr-2" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={(e) => { e.stopPropagation(); handleDelete(doc.id); }}
                            className="text-destructive"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    {/* Preview */}
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {getPreviewText(doc.content) || 'Empty document'}
                    </p>

                    {/* Metadata */}
                    <div className="flex flex-wrap gap-2 items-center text-xs text-muted-foreground">
                      <span>{doc.wordCount} words</span>
                      <span>•</span>
                      <span>{formatDate(doc.updatedAt)}</span>
                    </div>

                    {/* Tags */}
                    {docTags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {docTags.map((tag) => (
                          <Badge
                            key={tag.id}
                            variant="secondary"
                            className="text-xs"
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
                </Card>
              )
            })}
          </div>
        )}

        {/* Document Stats */}
        <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground pt-4 border-t">
          <span>Total Documents: {documents.length}</span>
          <span>•</span>
          <span>Total Words: {documents.reduce((sum, doc) => sum + doc.wordCount, 0).toLocaleString()}</span>
          <span>•</span>
          <span>Storage: {DocumentService.getFormattedStorageSize()}</span>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Document</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this document? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Tag Manager Dialog */}
      <TagManager open={tagManagerOpen} onOpenChange={setTagManagerOpen} />
    </div>
  )
}
