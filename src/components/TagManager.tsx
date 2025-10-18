import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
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
import { TagService, TAG_COLORS, type Tag } from '@/lib/tags'
import { Plus, Edit2, Trash2, Tags } from 'lucide-react'

interface TagManagerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function TagManager({ open, onOpenChange }: TagManagerProps) {
  const [tags, setTags] = useState<Tag[]>([])
  const [newTagName, setNewTagName] = useState('')
  const [newTagColor, setNewTagColor] = useState(TAG_COLORS[0].value)
  const [editingTag, setEditingTag] = useState<Tag | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [tagToDelete, setTagToDelete] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      loadTags()
    }
  }, [open])

  const loadTags = () => {
    const allTags = TagService.getAll()
    setTags(allTags)
  }

  const handleCreateTag = () => {
    if (!newTagName.trim()) {
      setError('Tag name cannot be empty')
      return
    }

    try {
      TagService.create(newTagName, newTagColor)
      setNewTagName('')
      setNewTagColor(TAG_COLORS[0].value)
      setError(null)
      loadTags()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create tag')
    }
  }

  const handleUpdateTag = () => {
    if (!editingTag) return

    try {
      TagService.update(editingTag.id, {
        name: editingTag.name,
        color: editingTag.color,
      })
      setEditingTag(null)
      setError(null)
      loadTags()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update tag')
    }
  }

  const handleDeleteTag = (id: string) => {
    setTagToDelete(id)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (tagToDelete) {
      TagService.delete(tagToDelete)
      loadTags()
    }
    setDeleteDialogOpen(false)
    setTagToDelete(null)
  }

  const getColorClasses = (hexValue: string) => {
    const colorInfo = TagService.getColorInfo(hexValue)
    return {
      bg: colorInfo.bg,
      text: colorInfo.text,
    }
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Tags className="h-5 w-5" />
              Manage Tags
            </DialogTitle>
            <DialogDescription>
              Create and manage tags to organize your visualizations by project, category, or any
              custom grouping.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Create New Tag */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold">Create New Tag</Label>
              <Input
                placeholder="Tag name (e.g., Sales, Marketing, Project X)"
                value={newTagName}
                onChange={(e) => {
                  setNewTagName(e.target.value)
                  setError(null)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCreateTag()
                }}
              />
              {/* Color Grid */}
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Select Color</Label>
                <div className="grid grid-cols-10 gap-2">
                  {TAG_COLORS.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setNewTagColor(color.value)}
                      className={`w-8 h-8 rounded-md transition-all hover:scale-110 ${
                        newTagColor === color.value
                          ? 'ring-2 ring-offset-2 ring-primary scale-110'
                          : 'hover:ring-1 hover:ring-offset-1 hover:ring-gray-400'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
              <Button onClick={handleCreateTag} size="sm" className="w-full">
                <Plus className="h-4 w-4 mr-1" />
                Create Tag
              </Button>
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>

            {/* Existing Tags */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold">
                Existing Tags ({tags.length})
              </Label>
              {tags.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Tags className="h-12 w-12 mx-auto mb-2 opacity-20" />
                  <p className="text-sm">No tags yet. Create your first tag above!</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {tags.map((tag) => (
                    <div
                      key={tag.id}
                      className="flex items-center gap-2 p-2 rounded-lg border bg-muted/30"
                    >
                      {editingTag?.id === tag.id ? (
                        <div className="flex-1 space-y-3">
                          <Input
                            value={editingTag.name}
                            onChange={(e) =>
                              setEditingTag({ ...editingTag, name: e.target.value })
                            }
                            autoFocus
                          />
                          {/* Color Grid for Editing */}
                          <div>
                            <Label className="text-xs text-muted-foreground mb-2 block">Select Color</Label>
                            <div className="grid grid-cols-10 gap-2">
                              {TAG_COLORS.map((color) => (
                                <button
                                  key={color.value}
                                  type="button"
                                  onClick={() =>
                                    setEditingTag({ ...editingTag, color: color.value })
                                  }
                                  className={`w-8 h-8 rounded-md transition-all hover:scale-110 ${
                                    editingTag.color === color.value
                                      ? 'ring-2 ring-offset-2 ring-primary scale-110'
                                      : 'hover:ring-1 hover:ring-offset-1 hover:ring-gray-400'
                                  }`}
                                  style={{ backgroundColor: color.value }}
                                  title={color.name}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button onClick={handleUpdateTag} size="sm" variant="outline">
                              Save
                            </Button>
                            <Button
                              onClick={() => setEditingTag(null)}
                              size="sm"
                              variant="ghost"
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <Badge
                            className={`${getColorClasses(tag.color).bg} ${getColorClasses(tag.color).text} border-0`}
                          >
                            {tag.name}
                          </Badge>
                          <div className="flex-1" />
                          <Button
                            onClick={() => setEditingTag(tag)}
                            size="sm"
                            variant="ghost"
                            className="h-8 px-2"
                          >
                            <Edit2 className="h-3 w-3" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteTag(tag.id)}
                            size="sm"
                            variant="ghost"
                            className="h-8 px-2 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button onClick={() => onOpenChange(false)} variant="outline">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Tag?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove the tag from all visualizations. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
