# 📝 DOCUMENTS FEATURE - MARKDOWN EDITOR

## OVERVIEW

The Documents feature adds a powerful markdown document editor to the VisualizeAI application. Users can create, edit, and manage markdown documents, and seamlessly visualize any text selections from their documents using the existing AI-powered visualization workflow.

---

## FEATURE HIGHLIGHTS

✅ **Full-Featured Markdown Editor** - Split-pane editor with live preview
✅ **Document Management** - Create, edit, delete, duplicate, and organize documents
✅ **Text-to-Visualization** - Select any text and create visualizations instantly
✅ **Auto-Save** - Automatic saving with visual feedback
✅ **Tag System** - Organize documents with tags (shared with visualizations)
✅ **Search & Filter** - Find documents by title, content, tags, or date
✅ **Import/Export** - Import `.md` files and export documents as markdown
✅ **Storage Stats** - Monitor document storage usage
✅ **Responsive Design** - Works on mobile, tablet, and desktop
✅ **Dark Mode** - Full dark mode support

---

## TECHNOLOGY STACK

### Core Libraries

- **@uiw/react-md-editor** (v4.0.8) - Markdown editor component
  - Split-pane live preview
  - Syntax highlighting
  - GitHub-flavored markdown support
  - Dark mode support
  - No dependency on Monaco/CodeMirror (lightweight)
  - Bundle size: ~20KB gzipped

### Integration

- **React Router** - Document routing
- **localStorage** - Client-side persistence
- **Existing Services** - TagService, HistoryService
- **Existing Components** - VisualizeDialog, TagSelector, TagManager

---

## IMPLEMENTATION PHASES

## ✅ PHASE 1: CORE DOCUMENT MANAGEMENT (COMPLETED)

### Implementation Details

#### 1. DocumentService (`/src/lib/documents.ts`)

A comprehensive service for managing markdown documents with localStorage persistence.

**Core Methods:**
- `getAll()` - Retrieve all documents (sorted by most recent)
- `getById(id)` - Get specific document
- `create(title, content, tags)` - Create new document
- `update(id, updates)` - Update existing document
- `rename(id, newTitle)` - Rename document
- `delete(id)` - Delete document
- `getByTag(tagId)` - Filter by single tag
- `getByTags(tagIds)` - Filter by multiple tags (AND logic)
- `search(query)` - Search by title or content
- `addVisualization(docId, text, vizId)` - Link visualization to document
- `exportAsMarkdown(id)` - Export as `.md` file
- `importFromFile(file)` - Import from `.md` file
- `duplicate(id)` - Duplicate document
- `clear()` - Clear all documents
- `getStorageSize()` - Get storage size in bytes
- `getFormattedStorageSize()` - Get formatted storage size
- `getStats()` - Get document statistics

**Data Structure:**
```typescript
interface Document {
  id: string                    // Unique identifier
  title: string                 // Document title
  content: string              // Raw markdown content
  tags: string[]               // Tag IDs
  createdAt: number            // Timestamp
  updatedAt: number            // Timestamp
  wordCount: number            // Auto-calculated
  lastVisualized?: {           // Optional visualization reference
    text: string
    visualizationId: string
    timestamp: number
  }
}
```

**Storage:**
- localStorage key: `visualize_ai_documents`
- Max documents: 100
- Auto-calculates word count
- Sorts by most recently updated

#### 2. DocumentsPage (`/src/pages/DocumentsPage.tsx`)

The main documents list page with filtering and management capabilities.

**Features:**
- Grid layout (responsive: 1/2/3 columns)
- Document cards with:
  - Title and file icon
  - Content preview (first 150 chars, stripped of markdown)
  - Word count and last updated date
  - Tag badges with colors
  - Actions dropdown menu
- Search bar (searches title and content)
- Tag filter (multi-select)
- Date filter (All Time, Today, This Week, This Month)
- Empty state for new users
- Storage statistics footer
- Tag manager integration

**Actions:**
- Edit - Navigate to editor
- View - Navigate to read-only view
- Copy Content - Copy markdown to clipboard
- Export .md - Download as markdown file
- Duplicate - Create copy of document
- Delete - Delete with confirmation

**Empty State:**
- Friendly icon and message
- "Create Your First Document" CTA button

#### 3. DocumentEditorPage (`/src/pages/DocumentEditorPage.tsx`)

Full-featured markdown editor with visualization integration.

**Header Features:**
- Back button to documents list
- Inline title editing
- Auto-save indicator ("Saved X seconds/minutes ago")
- "Visualize Selection" button
- Export button
- Preview button (read-only view)
- Manual Save button

**Editor Features:**
- Split-pane markdown editor (@uiw/react-md-editor)
- Live preview
- Syntax highlighting
- Toolbar with formatting options
- Auto-save (2-second debounce)
- Tag selector
- Word count display
- Creation date display

**Workflow:**
1. User edits document
2. Auto-saves after 2 seconds of inactivity
3. User can select text
4. Click "Visualize Selection"
5. Opens VisualizeDialog with selected text
6. Complete visualization workflow
7. Visualization reference saved to document

**Technical Details:**
- Uses React Router params to detect new vs. existing document
- Auto-save timer with cleanup
- URL updates after creating new document
- Error handling for storage limits

#### 4. DocumentViewPage (`/src/pages/DocumentViewPage.tsx`)

Read-only preview of markdown documents with rendered output.

**Features:**
- Clean, focused reading experience
- Rendered markdown preview (using MDEditor.Markdown)
- Document metadata (word count, dates)
- Tag display
- Export button
- Edit button (navigates to editor)
- Back to documents list

**Design:**
- Centered content (max-width: 4xl)
- Card-based layout
- Muted background for reduced eye strain

#### 5. Routes Added (`/src/App.tsx`)

```tsx
<Route path="/documents" element={<DocumentsPage />} />
<Route path="/documents/new" element={<DocumentEditorPage />} />
<Route path="/documents/:id" element={<DocumentEditorPage />} />
<Route path="/documents/:id/view" element={<DocumentViewPage />} />
```

**Route Logic:**
- `/documents` - List all documents
- `/documents/new` - Create new document
- `/documents/:id` - Edit existing document
- `/documents/:id/view` - Read-only view

#### 6. Header Navigation (`/src/components/Header.tsx`)

Added "Documents" navigation link:
- FileText icon
- Active state when on any `/documents/*` route
- Positioned between Gallery and Settings

---

## ✅ WORKFLOW 1: VISUALIZE FROM DOCUMENT (COMPLETED)

### User Flow

1. **Create/Open Document**
   - User navigates to Documents page
   - Creates new document or opens existing one
   - Document editor loads with markdown editor

2. **Select Text**
   - User writes or edits markdown content
   - Selects specific paragraph or text to visualize
   - Clicks "Visualize Selection" button

3. **Validation**
   - If no text selected → Alert: "Please select some text to visualize"
   - If text selected → Opens VisualizeDialog with selected text

4. **Visualization Workflow**
   - Existing 3-step wizard opens
   - Step 1: AI analyzes selected text
   - Step 2: User refines visualization options
   - Step 3: Visualization generated and saved

5. **Linking**
   - Visualization saved to history (existing behavior)
   - Document updated with visualization reference:
     ```typescript
     lastVisualized: {
       text: "The selected text that was visualized",
       visualizationId: "viz_123456789",
       timestamp: 1234567890
     }
     ```

6. **Continue Editing**
   - Dialog closes
   - User continues editing document
   - Can visualize different selections multiple times

### Technical Implementation

**Modified Components:**

1. **VisualizeDialog** - Added support for pre-filled text
   ```typescript
   interface VisualizeDialogProps {
     open: boolean
     onOpenChange: (open: boolean) => void
     inputText?: string           // Original prop (from HomePage)
     initialText?: string          // NEW: Pre-filled text (from documents)
     onComplete?: (vizId) => void  // NEW: Callback when complete
   }
   ```

2. **StepGeneration** - Added onComplete callback
   - Calls callback with visualization ID after save
   - Enables document to track created visualizations

3. **DocumentEditorPage** - Visualization integration
   - Detects text selection using `window.getSelection()`
   - Opens VisualizeDialog with selected text
   - Updates document with visualization reference on complete

---

## PHASE 2: ENHANCED VISUALIZATION LINKING (PLANNED)

### Features to Implement

1. **Visualization History Panel**
   - Sidebar in DocumentEditorPage
   - Shows all visualizations created from this document
   - Click to preview or re-open in gallery

2. **Inline Visualization Markers**
   - Mark sections of document that have been visualized
   - Visual indicator (icon/badge) next to visualized text
   - Click to view visualization

3. **Bi-directional Links**
   - From document → visualization (✅ DONE)
   - From visualization → source document (NEW)
   - "View Source Document" button in GalleryPage

4. **Visualization Suggestions**
   - AI suggests parts of document that would visualize well
   - "Visualize this section" quick action buttons

---

## PHASE 3: ADVANCED FEATURES (PLANNED)

### 1. Document Templates

**Pre-built Templates:**
- Meeting Notes
- Project Documentation
- Technical Specification
- Research Notes
- Tutorial/Guide

**Implementation:**
- Template selector on "New Document" page
- Pre-filled markdown structure
- Placeholder text with examples

### 2. Document Organization

**Folders/Categories:**
- Group documents into folders
- Drag-and-drop organization
- Nested folder structure

**Favorites:**
- Star/favorite important documents
- Quick access section
- Filter by favorites

### 3. Collaboration Features

**Comments:**
- Add comments to specific sections
- Threaded discussions
- Resolve/unresolve comments

**Version History:**
- Track document changes over time
- Compare versions
- Restore previous versions

**Real-time Collaboration:**
- Multiple users editing simultaneously
- Presence indicators
- Conflict resolution

### 4. Enhanced Search

**Full-Text Search:**
- Search across all documents
- Highlight matches
- Search within tags

**Advanced Filters:**
- Filter by word count range
- Filter by date range (custom)
- Filter by visualization count
- Combine multiple filters

### 5. Import/Export Enhancements

**Import Formats:**
- ✅ Markdown (.md)
- Plain text (.txt)
- HTML (convert to markdown)
- DOCX (convert to markdown)
- Notion export

**Export Formats:**
- ✅ Markdown (.md)
- PDF (rendered)
- HTML
- DOCX
- Notion import format

**Bulk Operations:**
- Export all documents as ZIP
- Import multiple files at once
- Bulk delete/tag/move

### 6. Document Analytics

**Statistics Dashboard:**
- Total words written
- Documents created per day/week/month
- Most used tags
- Visualization creation trends
- Reading time estimates

**Document Insights:**
- Reading time estimate
- Complexity score
- Keyword extraction
- Related documents

### 7. AI Enhancements

**AI Writing Assistant:**
- Grammar and style suggestions
- Auto-complete sentences
- Summarize document
- Expand/shorten sections

**Smart Formatting:**
- Auto-format tables
- Fix markdown syntax
- Convert lists/headings

**Content Generation:**
- Generate outline from title
- Expand bullet points into paragraphs
- Create summaries

### 8. Storage Optimization

**IndexedDB Migration:**
- Move from localStorage to IndexedDB
- Support larger documents
- Better performance
- No 5-10MB limit

**Cloud Sync (Optional):**
- Sync documents across devices
- Backup to cloud storage
- Share documents via link
- Access from any device

**Compression:**
- Compress stored documents
- Reduce storage footprint
- Transparent compression/decompression

---

## TECHNICAL ARCHITECTURE

### File Structure

```
/src
├── /lib
│   └── documents.ts              ✅ DocumentService
│
├── /pages
│   ├── DocumentsPage.tsx         ✅ Document list/management
│   ├── DocumentEditorPage.tsx    ✅ Markdown editor with viz
│   └── DocumentViewPage.tsx      ✅ Read-only preview
│
├── /components
│   ├── VisualizeDialog.tsx       ✅ Modified for pre-filled text
│   ├── Header.tsx                ✅ Added Documents link
│   │
│   └── /steps
│       └── StepGeneration.tsx    ✅ Added onComplete callback
│
└── App.tsx                       ✅ Added document routes
```

### Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     DOCUMENTS FEATURE                       │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐
│ DocumentsPage│
└──────┬───────┘
       │
       ├─→ DocumentService.getAll()
       ├─→ Filter/Search/Tags
       └─→ Navigate to Editor
              │
              v
       ┌──────────────────┐
       │DocumentEditorPage│
       └──────┬───────────┘
              │
              ├─→ DocumentService.getById() / create()
              ├─→ MDEditor (edit content)
              ├─→ Auto-save (2s debounce)
              └─→ Select text → Visualize
                     │
                     v
              ┌──────────────────┐
              │ VisualizeDialog  │
              └──────┬───────────┘
                     │
                     ├─→ StepAnalysis (AI)
                     ├─→ StepRefinement
                     └─→ StepGeneration
                            │
                            ├─→ HistoryService.save()
                            └─→ onComplete(vizId)
                                   │
                                   v
                            DocumentService.addVisualization()
```

### localStorage Schema

**Documents:**
```json
{
  "visualize_ai_documents": [
    {
      "id": "doc_1234567890_abc123",
      "title": "My Document",
      "content": "# Heading\n\nContent here...",
      "tags": ["tag_123", "tag_456"],
      "createdAt": 1234567890,
      "updatedAt": 1234567890,
      "wordCount": 42,
      "lastVisualized": {
        "text": "Selected text",
        "visualizationId": "viz_123456789",
        "timestamp": 1234567890
      }
    }
  ]
}
```

**Shared Resources:**
- Tags: `visualize_ai_tags` (shared with visualizations)
- Visualizations: `visualize_ai_history`
- API Keys: `gemini_api_key`, `claude_api_key`

---

## USER GUIDE

### Creating a Document

1. Click "Documents" in navigation
2. Click "New Document" button
3. Enter title in header
4. Write markdown content in editor
5. Add tags (optional)
6. Document auto-saves every 2 seconds

### Visualizing Text from Document

1. Open document in editor
2. Select text you want to visualize
3. Click "Visualize Selection" button
4. Follow 3-step wizard:
   - AI suggests visualization types
   - Refine style/colors/options
   - Generate and download/share
5. Visualization automatically saved to Gallery
6. Document updated with visualization reference

### Managing Documents

**Search:**
- Type in search bar to filter by title or content
- Results update in real-time

**Filter by Tags:**
- Click tag filter dropdown
- Select one or more tags
- Documents with ANY selected tag shown

**Filter by Date:**
- Click date filter dropdown
- Choose: All Time, Today, This Week, This Month

**Actions:**
- Click ⋮ menu on document card
- Edit, View, Copy, Export, Duplicate, or Delete

### Importing Documents

1. Create new document
2. Paste content from external source
3. Or use DocumentService.importFromFile() (future UI)

### Exporting Documents

1. Open document
2. Click "Export" button
3. Downloads as `.md` file
4. Or right-click document card → "Export .md"

---

## BEST PRACTICES

### Document Organization

1. **Use Descriptive Titles**
   - Clear, searchable titles
   - Include key topics/keywords

2. **Tag Consistently**
   - Create tag naming conventions
   - Use project/category tags
   - Don't over-tag

3. **Regular Cleanup**
   - Delete outdated documents
   - Archive completed projects
   - Monitor storage usage

### Writing for Visualization

1. **Structure Content Clearly**
   - Use headings and lists
   - Separate distinct concepts
   - Keep paragraphs focused

2. **Visualize Iteratively**
   - Visualize drafts early
   - Refine based on results
   - Try different visualization types

3. **Link Visualizations**
   - Reference visualizations in document
   - Use consistent terminology
   - Update both when making changes

### Performance Tips

1. **Document Size**
   - Keep documents under 10,000 words
   - Split large documents into sections
   - Use links to connect related docs

2. **Storage Management**
   - Monitor storage usage
   - Export and delete old documents
   - Consider archiving strategy

3. **Auto-Save**
   - Relies on 2-second debounce
   - Manual save for peace of mind
   - Watch for save indicator

---

## TROUBLESHOOTING

### Common Issues

**1. Auto-save not working**
- Check storage quota (localStorage ~5-10MB)
- Clear old documents
- Check browser console for errors

**2. Cannot visualize selection**
- Ensure text is actually selected
- Try selecting again
- Check API keys in Settings

**3. Document not found after creation**
- Check if redirected to correct URL
- Refresh documents list
- Check localStorage quota

**4. Slow performance**
- Too many documents (>100)
- Large document content
- Consider cleanup/export

**5. Tags not showing**
- Tag might be deleted
- Refresh page
- Check TagService consistency

### Error Messages

- **"Storage might be full"** → Export and delete old documents
- **"Failed to save document"** → Check localStorage quota
- **"Please select some text"** → Ensure text is highlighted
- **"Document not found"** → Document may have been deleted

---

## FUTURE CONSIDERATIONS

### Scalability

**Current Limits:**
- localStorage: ~5-10MB total
- Max 100 documents
- Client-side only

**Potential Solutions:**
- IndexedDB (larger storage)
- Cloud storage integration
- Backend API (authentication required)
- Pagination/lazy loading

### Feature Additions

**High Priority:**
- Document templates
- Bi-directional visualization links
- Enhanced search (fuzzy, regex)
- Bulk operations

**Medium Priority:**
- Version history
- Comments/annotations
- Folder organization
- PDF export

**Low Priority:**
- Real-time collaboration
- AI writing assistant
- Mobile app
- Offline mode (PWA)

---

## DEVELOPER NOTES

### Adding New Features

**To add a document action:**
1. Add method to DocumentService
2. Update DocumentsPage dropdown menu
3. Implement handler function
4. Add confirmation if destructive

**To modify data structure:**
1. Update Document interface in documents.ts
2. Add migration logic in DocumentService.getAll()
3. Update UI components to display new fields
4. Test with existing data

**To add new page/route:**
1. Create page component in /src/pages
2. Add route in App.tsx
3. Update navigation in Header.tsx
4. Add to this documentation

### Testing Checklist

- [ ] Create new document
- [ ] Edit existing document
- [ ] Auto-save works
- [ ] Manual save works
- [ ] Search filters correctly
- [ ] Tag filter works
- [ ] Date filter works
- [ ] Visualize selection works
- [ ] Visualization reference saved
- [ ] Export as .md works
- [ ] Delete with confirmation
- [ ] Duplicate creates copy
- [ ] View-only mode works
- [ ] Storage stats display
- [ ] Dark mode compatibility
- [ ] Mobile responsiveness

---

## CHANGELOG

### Version 1.0.0 - Initial Release

**Added:**
- DocumentService with full CRUD operations
- DocumentsPage with search, filters, and management
- DocumentEditorPage with MDEditor integration
- DocumentViewPage for read-only viewing
- Text selection → visualization workflow
- Auto-save with debounce
- Import/Export markdown
- Tag integration
- Storage statistics

**Modified:**
- VisualizeDialog to accept pre-filled text
- StepGeneration to support onComplete callback
- Header navigation with Documents link
- App.tsx with document routes

**Technical:**
- Installed @uiw/react-md-editor v4.0.8
- Created new localStorage key: visualize_ai_documents
- Shared tag system with visualizations
- Client-side only (no backend required)

---

## CONCLUSION

The Documents feature transforms VisualizeAI from a simple text-to-visualization tool into a comprehensive document management and visualization platform. Users can now:

✅ Create and manage markdown documents
✅ Organize with tags and search
✅ Seamlessly visualize any text selection
✅ Track visualization history per document
✅ Export and share documents
✅ Work offline with localStorage

This lays the foundation for future enhancements like templates, collaboration, AI assistance, and cloud sync.

---

**Documentation Version:** 1.0.0
**Last Updated:** 2025-10-18
**Status:** Phase 1 Complete, Workflow 1 Implemented
