import { useState, useEffect } from 'react'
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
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
import { HistoryService, type SavedVisualization } from '@/lib/history'
import { TagService } from '@/lib/tags'
import { MoreVertical, Trash2, Edit2, Eye, Download, Copy, Share2, Tags, Filter, X, Calendar } from 'lucide-react'
import MermaidRenderer from '@/components/MermaidRenderer'
import ChartRenderer from '@/components/ChartRenderer'
import TagSelector from '@/components/TagSelector'
import TagManager from '@/components/TagManager'

export default function GalleryPage() {
  const [visualizations, setVisualizations] = useState<SavedVisualization[]>([])
  const [filteredVisualizations, setFilteredVisualizations] = useState<SavedVisualization[]>([])
  const [selectedItem, setSelectedItem] = useState<SavedVisualization | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [itemToDelete, setItemToDelete] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState('')
  const [editingTags, setEditingTags] = useState<string[]>([])
  const [editTagsId, setEditTagsId] = useState<string | null>(null)
  const [editTagsDialogOpen, setEditTagsDialogOpen] = useState(false)
  const [filterTags, setFilterTags] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'month'>('all')
  const [tagManagerOpen, setTagManagerOpen] = useState(false)

  useEffect(() => {
    loadHistory()
  }, [])

  useEffect(() => {
    // Apply filters (tags, search, and date)
    let filtered = visualizations

    // Filter by date
    if (dateFilter !== 'all') {
      const now = Date.now()
      const oneDayMs = 24 * 60 * 60 * 1000
      let cutoffDate: number

      switch (dateFilter) {
        case 'today':
          // Start of today
          const today = new Date()
          today.setHours(0, 0, 0, 0)
          cutoffDate = today.getTime()
          break
        case 'week':
          cutoffDate = now - (7 * oneDayMs)
          break
        case 'month':
          cutoffDate = now - (30 * oneDayMs)
          break
        default:
          cutoffDate = 0
      }

      filtered = filtered.filter((viz) => viz.createdAt >= cutoffDate)
    }

    // Filter by tags
    if (filterTags.length > 0) {
      filtered = filtered.filter((viz) =>
        filterTags.some((tagId) => viz.tags?.includes(tagId))
      )
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter((viz) => {
        // Search in name
        if (viz.name.toLowerCase().includes(query)) return true
        // Search in text content
        if (viz.text.toLowerCase().includes(query)) return true
        // Search in visualization type
        if (viz.visualizationType.name.toLowerCase().includes(query)) return true
        // Search in tag names
        const tagNames = TagService.getByIds(viz.tags || []).map(t => t.name.toLowerCase())
        if (tagNames.some(name => name.includes(query))) return true
        return false
      })
    }

    setFilteredVisualizations(filtered)
  }, [visualizations, filterTags, searchQuery, dateFilter])

  const loadHistory = () => {
    const history = HistoryService.getAll()
    setVisualizations(history)
  }

  const handleDelete = (id: string) => {
    setItemToDelete(id)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (itemToDelete) {
      HistoryService.delete(itemToDelete)
      loadHistory()
      if (selectedItem?.id === itemToDelete) {
        setSelectedItem(null)
        setShowPreview(false)
      }
    }
    setDeleteDialogOpen(false)
    setItemToDelete(null)
  }

  const handleRename = (item: SavedVisualization) => {
    setEditingId(item.id)
    setEditingName(item.name)
  }

  const saveRename = (id: string) => {
    if (editingName.trim()) {
      HistoryService.rename(id, editingName.trim())
      loadHistory()
    }
    setEditingId(null)
    setEditingName('')
  }

  const handleEditTags = (item: SavedVisualization) => {
    setEditTagsId(item.id)
    setEditingTags(item.tags || [])
    setEditTagsDialogOpen(true)
  }

  const saveEditTags = () => {
    if (editTagsId) {
      HistoryService.update(editTagsId, { tags: editingTags })
      loadHistory()
      // Update selected item if it's being previewed
      if (selectedItem?.id === editTagsId) {
        setSelectedItem({ ...selectedItem, tags: editingTags })
      }
    }
    setEditTagsDialogOpen(false)
    setEditTagsId(null)
    setEditingTags([])
  }

  const getColorClasses = (hexValue: string) => {
    const colorInfo = TagService.getColorInfo(hexValue)
    return {
      bg: colorInfo.bg,
      text: colorInfo.text,
    }
  }

  const handlePreview = (item: SavedVisualization) => {
    setSelectedItem(item)
    setShowPreview(true)
  }

  const handleDownload = async (item: SavedVisualization) => {
    // Implementation will be similar to StepGeneration
    const element = document.getElementById(`viz-${item.id}`)
    if (!element) return

    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(element, {
        backgroundColor: '#ffffff',
        scale: 2,
      })

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = `${item.name}.png`
          a.click()
          URL.revokeObjectURL(url)
        }
      })
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  const handleCopy = async (item: SavedVisualization) => {
    try {
      await navigator.clipboard.writeText(item.result.code)
      // Could add a toast notification here
      alert('Code copied to clipboard!')
    } catch (error) {
      console.error('Copy failed:', error)
    }
  }

  const handleShare = (item: SavedVisualization) => {
    // Generate a shareable URL (this will be implemented with URL encoding)
    const shareUrl = `${window.location.origin}?viz=${encodeURIComponent(item.id)}`
    navigator.clipboard.writeText(shareUrl)
    alert('Share link copied to clipboard!')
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

  if (visualizations.length === 0) {
    return (
      <div className="container max-w-6xl mx-auto py-16 px-4">
        <div className="text-center space-y-4">
          <div className="text-6xl mb-4">🖼️</div>
          <h2 className="text-2xl font-bold">No Visualizations Yet</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Your saved visualizations will appear here. Start creating your first visualization from
            the home page!
          </p>
          <Button onClick={() => (window.location.href = '/')} className="mt-4">
            Create Your First Visualization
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
            <h1 className="text-3xl font-bold">Gallery</h1>
            <p className="text-muted-foreground mt-1">
              {filteredVisualizations.length} of {visualizations.length} {visualizations.length === 1 ? 'visualization' : 'visualizations'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button onClick={() => setTagManagerOpen(true)} variant="outline" size="sm">
              <Tags className="h-4 w-4 mr-2" />
              Manage Tags
            </Button>
            <div className="text-sm text-muted-foreground">
              Storage: {HistoryService.getStorageSizeFormatted()}
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="space-y-3">
          <div className="flex gap-3 items-center">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Input
                placeholder="Search by name, content, type, or tags..."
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

            {/* Filters */}
            <div className="flex items-center gap-2">
              {/* Date Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-10">
                    <Calendar className="h-4 w-4 mr-2" />
                    {dateFilter === 'all' && 'All time'}
                    {dateFilter === 'today' && 'Today'}
                    {dateFilter === 'week' && 'Last 7 days'}
                    {dateFilter === 'month' && 'Last 30 days'}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setDateFilter('all')}>
                    All time
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setDateFilter('today')}>
                    Today
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setDateFilter('week')}>
                    Last 7 days
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setDateFilter('month')}>
                    Last 30 days
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Tag Filter */}
              <TagSelector selectedTags={filterTags} onChange={setFilterTags} mode="filter" />

              {/* Clear Filters */}
              {(filterTags.length > 0 || dateFilter !== 'all') && (
                <Button
                  onClick={() => {
                    setFilterTags([])
                    setDateFilter('all')
                  }}
                  variant="ghost"
                  size="sm"
                  className="h-10"
                  title="Clear all filters"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Active Tag Filters Display */}
          {filterTags.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {TagService.getByIds(filterTags).map((tag) => (
                <Badge
                  key={tag.id}
                  className={`${getColorClasses(tag.color).bg} ${getColorClasses(tag.color).text} border-0 pr-1`}
                >
                  {tag.name}
                  <button
                    onClick={() => setFilterTags(filterTags.filter(id => id !== tag.id))}
                    className="ml-1 hover:bg-black/20 rounded-sm p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Grid of visualizations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVisualizations.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              {/* Preview thumbnail */}
              <div
                className="h-48 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4 cursor-pointer"
                onClick={() => handlePreview(item)}
              >
                <div id={`viz-${item.id}`} className="h-full overflow-hidden pointer-events-none">
                  {item.result.type === 'mermaid' && (
                    <div className="scale-50 origin-top-left w-[200%]">
                      <MermaidRenderer code={item.result.code} />
                    </div>
                  )}
                  {item.result.type === 'chart' && item.result.data && (
                    <div className="h-full">
                      <ChartRenderer type={item.result.code} data={item.result.data} />
                    </div>
                  )}
                </div>
              </div>

              {/* Card content */}
              <div className="p-4 space-y-3">
                {/* Title with edit */}
                {editingId === item.id ? (
                  <Input
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    onBlur={() => saveRename(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveRename(item.id)
                      if (e.key === 'Escape') {
                        setEditingId(null)
                        setEditingName('')
                      }
                    }}
                    autoFocus
                    className="h-8"
                  />
                ) : (
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-sm line-clamp-2 flex-1">{item.name}</h3>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handlePreview(item)}>
                          <Eye className="mr-2 h-4 w-4" />
                          Preview
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleRename(item)}>
                          <Edit2 className="mr-2 h-4 w-4" />
                          Rename
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEditTags(item)}>
                          <Tags className="mr-2 h-4 w-4" />
                          Edit Tags
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleDownload(item)}>
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleCopy(item)}>
                          <Copy className="mr-2 h-4 w-4" />
                          Copy Code
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleShare(item)}>
                          <Share2 className="mr-2 h-4 w-4" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleDelete(item.id)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                )}

                {/* Metadata */}
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="secondary" className="text-xs">
                    {item.visualizationType.icon} {item.visualizationType.name}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {item.options.style}
                  </Badge>
                </div>

                {/* Tags */}
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {TagService.getByIds(item.tags).map((tag) => (
                      <Badge
                        key={tag.id}
                        className={`${getColorClasses(tag.color).bg} ${getColorClasses(tag.color).text} border-0 text-xs`}
                      >
                        {tag.name}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Date */}
                <p className="text-xs text-muted-foreground">{formatDate(item.createdAt)}</p>

                {/* Text preview */}
                <p className="text-xs text-muted-foreground line-clamp-2">{item.text}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Preview Modal */}
        {showPreview && selectedItem && (
          <div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowPreview(false)}
          >
            <div
              className="bg-background rounded-lg max-w-5xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedItem.name}</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Created {formatDate(selectedItem.createdAt)}
                    </p>
                  </div>
                  <Button variant="ghost" onClick={() => setShowPreview(false)}>
                    ✕
                  </Button>
                </div>

                {/* Tags Display */}
                {selectedItem.tags && selectedItem.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {TagService.getByIds(selectedItem.tags).map((tag) => (
                      <Badge
                        key={tag.id}
                        className={`${getColorClasses(tag.color).bg} ${getColorClasses(tag.color).text} border-0 text-xs`}
                      >
                        {tag.name}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  <Button onClick={() => handleEditTags(selectedItem)} variant="outline" size="sm">
                    <Tags className="h-4 w-4 mr-1" />
                    Edit Tags
                  </Button>
                  <Button onClick={() => handleDownload(selectedItem)} variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </Button>
                  <Button onClick={() => handleCopy(selectedItem)} variant="outline" size="sm">
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </Button>
                  <Button onClick={() => handleShare(selectedItem)} variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                </div>

                {/* Visualization */}
                {selectedItem.result.type === 'mermaid' && (
                  <MermaidRenderer code={selectedItem.result.code} />
                )}
                {selectedItem.result.type === 'chart' && selectedItem.result.data && (
                  <div className="h-[400px]">
                    <ChartRenderer type={selectedItem.result.code} data={selectedItem.result.data} />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Delete confirmation dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Visualization?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete this visualization from your
                gallery.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Tag Manager Dialog */}
        <TagManager open={tagManagerOpen} onOpenChange={setTagManagerOpen} />

        {/* Edit Tags Dialog */}
        <Dialog open={editTagsDialogOpen} onOpenChange={setEditTagsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Tags</DialogTitle>
              <DialogDescription>
                Select tags to organize this visualization
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <TagSelector selectedTags={editingTags} onChange={setEditingTags} />
            </div>
            <DialogFooter>
              <Button onClick={() => setEditTagsDialogOpen(false)} variant="outline">
                Cancel
              </Button>
              <Button onClick={saveEditTags}>
                Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
