import { useState, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { TagService, type Tag } from '@/lib/tags'
import { Tags, Plus, X } from 'lucide-react'
import TagManager from './TagManager'

interface TagSelectorProps {
  selectedTags: string[]
  onChange: (tagIds: string[]) => void
  className?: string
  mode?: 'assign' | 'filter' // 'assign' for creation/editing, 'filter' for gallery filtering
}

export default function TagSelector({ selectedTags, onChange, className = '', mode = 'assign' }: TagSelectorProps) {
  const [allTags, setAllTags] = useState<Tag[]>([])
  const [tagManagerOpen, setTagManagerOpen] = useState(false)

  const buttonText = mode === 'filter'
    ? (selectedTags.length > 0 ? `${selectedTags.length} tag${selectedTags.length > 1 ? 's' : ''}` : 'Filter by tags')
    : (selectedTags.length > 0 ? `${selectedTags.length} selected` : 'Add tags')

  useEffect(() => {
    loadTags()
  }, [])

  useEffect(() => {
    if (!tagManagerOpen) {
      // Reload tags when tag manager closes (in case tags were added/modified)
      loadTags()
    }
  }, [tagManagerOpen])

  const loadTags = () => {
    const tags = TagService.getAll()
    setAllTags(tags)
  }

  const handleToggleTag = (tagId: string) => {
    if (selectedTags.includes(tagId)) {
      onChange(selectedTags.filter((id) => id !== tagId))
    } else {
      onChange([...selectedTags, tagId])
    }
  }

  const handleRemoveTag = (tagId: string) => {
    onChange(selectedTags.filter((id) => id !== tagId))
  }

  const getColorClasses = (hexValue: string) => {
    const colorInfo = TagService.getColorInfo(hexValue)
    return {
      bg: colorInfo.bg,
      text: colorInfo.text,
    }
  }

  const selectedTagObjects = TagService.getByIds(selectedTags)

  return (
    <div className={`${className}`}>
      {/* Tag Selector Dropdown */}
      <div className="flex gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-10">
              <Tags className="h-4 w-4 mr-2" />
              {buttonText}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            {allTags.length === 0 ? (
              <div className="px-2 py-6 text-center text-sm text-muted-foreground">
                No tags yet. Create one!
              </div>
            ) : (
              allTags.map((tag) => (
                <DropdownMenuCheckboxItem
                  key={tag.id}
                  checked={selectedTags.includes(tag.id)}
                  onCheckedChange={() => handleToggleTag(tag.id)}
                >
                  <Badge
                    className={`${getColorClasses(tag.color).bg} ${getColorClasses(tag.color).text} border-0 mr-2`}
                  >
                    {tag.name}
                  </Badge>
                </DropdownMenuCheckboxItem>
              ))
            )}
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              onSelect={() => setTagManagerOpen(true)}
              className="justify-center text-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              Manage Tags
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Tag Manager Dialog */}
      <TagManager open={tagManagerOpen} onOpenChange={setTagManagerOpen} />
    </div>
  )
}
