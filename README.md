BUILD: AI TEXT-TO-VISUALIZATION WEB APP

═══════════════════════════════════════════════════════════════════════════════

PRODUCT OVERVIEW:
A web-based application where users paste text/paragraphs and get AI-generated visualizations (diagrams, charts, infographics) through an intuitive multi-step workflow.

═══════════════════════════════════════════════════════════════════════════════

TECH STACK:
- React (Vite or Next.js)
- Shadcn/ui components
- Tailwind CSS
- Gemini or Claude API for text analysis and generation
- Google Imagen (or available image generation API)
- Mermaid.js for diagram rendering

═══════════════════════════════════════════════════════════════════════════════

USER FLOW:

1. LANDING PAGE
    - Hero section with description
    - Large textarea input field for paragraph/text
    - "Visualize" button
    - Example prompts users can click to try

2. STEP 1: AI ANALYSIS ✨ ENHANCED
    - Show submitted text in a card
    - Loading state: "Analyzing your text..."
    - AI suggests 3-5 visualization types with reasoning
    - Display as cards with:
        * Realistic preview thumbnail showing the visualization structure
        * Icon, name, description, and confidence score
        * "Select" button to choose the type
        * "Examples" button to view real examples for that type
    - "Browse Examples" button to explore all available examples
    - Examples Gallery featuring 20+ curated real-world examples
    - User selects one type

3. STEP 2: REFINEMENT
    - Show selected visualization type
    - Refinement options:
        * Style: Professional, Minimal, Playful, Technical
        * Color scheme: Vibrant, Pastel, Monochrome, Professional
        * Layout: Horizontal, Vertical, Circular
        * Detail level slider (1-5)
        * Optional: Custom instructions textarea
    - "Generate" button

4. STEP 3: GENERATION & PREVIEW
    - Loading state with progress bar
    - Generate using:
        * Mermaid diagrams for flowcharts, mind maps, timelines
        * Chart.js for bar/pie/line charts
        * Google Imagen for infographic-style images
    - Show preview of generated visualization
    - Action buttons:
        * Regenerate (try again)
        * Refine (go back to step 2)
        * Download PNG
        * Copy to clipboard
        * Share link
    - "Create New" button to start over

═══════════════════════════════════════════════════════════════════════════════

KEY FEATURES:

- API key configuration (settings page or modal)
- History of generated visualizations (optional)
- Responsive design (mobile + desktop)
- Dark mode support
- Loading states and error handling
- Export as PNG/SVG
- Share generated visualizations

═══════════════════════════════════════════════════════════════════════════════

VISUALIZATION TYPES TO SUPPORT:

Diagrams (Mermaid):
- Flowchart
- Mind map
- Timeline
- Sequence diagram
- Process diagram, all other types



Images (Google Imagen):
- Infographic
- Conceptual illustration/vector based
- Custom visual

═══════════════════════════════════════════════════════════════════════════════

PAGES/ROUTES:

1. / (Home) - Input textarea and start button
2. /visualize - Multi-step wizard (modal-based)
3. /gallery - Saved visualizations with preview, download, share, delete, rename
4. /documents - Markdown document management (NEW)
5. /documents/new - Create new document (NEW)
6. /documents/:id - Edit document (NEW)
7. /documents/:id/view - View document (NEW)
8. /settings - API key configuration

═══════════════════════════════════════════════════════════════════════════════

COMPONENTS NEEDED:

- TextInput (large textarea)
- WizardStepper (step indicator)
- TypeSelectionCard (visualization type cards)
- RefinementPanel (style/color/layout selectors)
- MermaidRenderer (diagram preview)
- ChartRenderer (chart preview)
- ImageRenderer (generated image preview)
- LoadingSpinner (with progress messages)
- ExportButtons (download/copy/share)
- SettingsModal (API key input)

═══════════════════════════════════════════════════════════════════════════════

DELIVERABLES:

Phase 1: Basic UI & Navigation
- Landing page with input
- Multi-step wizard UI
- Settings page for API keys
- All components (non-functional)

Phase 2: AI Integration & Generation
- Gemini/Claude API integration
- Text analysis → type suggestions
- Mermaid diagram generation
- Chart.js chart generation
- Google Imagen integration
- Export to PNG functionality

Phase 3: Polish & Features ✅ COMPLETED
- ✅ Error handling with retry functionality
- ✅ Loading states with progress indicators
- ✅ History/gallery page with all saved visualizations
- ✅ Auto-save after successful generation
- ✅ Sharing functionality with shareable URLs
- ✅ Delete and rename visualizations in gallery
- ✅ Responsive design
- ✅ Dark mode

Phase 4: Documents Feature ✅ COMPLETED
- ✅ Markdown document editor with live preview
- ✅ Document management (create, edit, delete, duplicate)
- ✅ Text selection → visualization workflow
- ✅ Auto-save with 2-second debounce
- ✅ Tag integration (shared with visualizations)
- ✅ Search and filter documents
- ✅ Import/Export markdown files
- ✅ Storage statistics and monitoring
- ✅ Read-only document view
- ✅ Visualization linking (track which text was visualized)

═══════════════════════════════════════════════════════════════════════════════

START WITH:
Build the landing page with text input, wizard stepper, and all UI components using React, Shadcn/ui, and Tailwind. Use mock data for visualization suggestions. Focus on smooth user experience and beautiful UI first, then integrate AI APIs in week 2.

═══════════════════════════════════════════════════════════════════════════════

PHASE 3 FEATURES - IMPLEMENTATION DETAILS:

🗂️ HISTORY & GALLERY SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Auto-save: Every successful visualization is automatically saved to localStorage
✅ Gallery Page (/gallery): Grid view of all saved visualizations with:
   - Thumbnail previews (scaled versions of actual visualizations)
   - Metadata badges (visualization type, style, options)
   - Creation date/time
   - Quick actions menu (Preview, Rename, Download, Copy, Share, Delete)
   - Click to view full-size preview in modal
✅ Rename Functionality: Inline editing of visualization names
✅ Delete Functionality: Confirmation dialog before deletion
✅ Empty State: Beautiful empty state when no visualizations exist
✅ Storage Management: Shows total storage used by saved visualizations

📤 SHARING SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Share Links: Generate shareable URLs with encoded visualization data
✅ Copy to Clipboard: One-click copy of share URLs
✅ Available from:
   - Gallery page (individual visualizations)
   - Generation step (after creating a visualization)

🔄 ERROR HANDLING & RETRY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ User-Friendly Error Messages:
   - API key errors → Direct link to Settings page
   - Rate limit errors → Suggestion to wait or switch providers
   - Network errors → Connection troubleshooting
   - Timeout errors → Suggestions to simplify input
✅ Retry Functionality:
   - "Try Again" button on all error states
   - Retry counter displayed
   - Contextual action buttons (Go to Settings, Adjust Options)
✅ Error States in:
   - Step 1: Analysis failures
   - Step 3: Generation failures

⏳ LOADING STATES & PROGRESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Analysis Loading:
   - Animated spinner
   - "Analyzing your text..." message
   - Progress bar
   - Provider indication (Gemini/Claude)
✅ Generation Loading:
   - Animated spinner
   - Dynamic progress bar (0-100%)
   - Context-aware messages (visualization type, style)
   - Smooth transitions

🎨 UX IMPROVEMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Auto-save Indicator: "Saved" badge after successful generation
✅ Empty States: Helpful messages and CTAs when gallery is empty
✅ Hover Effects: Interactive hover states on gallery cards
✅ Loading Skeletons: Smooth loading transitions
✅ Responsive Design: Works on mobile, tablet, and desktop
✅ Dark Mode: Full dark mode support throughout the app

💾 DATA PERSISTENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ localStorage-based history:
   - Stores up to 100 visualizations
   - Includes text input, visualization type, refinement options, and result
   - Timestamps for creation and last update
   - Storage size monitoring and display

📋 TECHNICAL IMPLEMENTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
New Files:
- src/lib/history.ts - HistoryService class for localStorage management
- src/pages/GalleryPage.tsx - Gallery UI with grid, preview modal, actions
- src/components/ui/alert-dialog.tsx - Shadcn/ui AlertDialog for confirmations

Updated Files:
- src/App.tsx - Added /gallery route
- src/components/Header.tsx - Added Gallery navigation link
- src/components/steps/StepAnalysis.tsx - Enhanced error handling with retry
- src/components/steps/StepGeneration.tsx - Added auto-save, share, improved errors

API Usage:
- History operations are purely client-side (no API calls)
- Share functionality creates encoded URLs (no backend needed)

═══════════════════════════════════════════════════════════════════════════════

📝 DOCUMENTS FEATURE - QUICK START
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Create Documents:
   - Click "Documents" in navigation
   - Click "New Document"
   - Write markdown content in split-pane editor
   - Auto-saves every 2 seconds

2. Visualize from Documents:
   - Select any text in your document
   - Click "Visualize Selection"
   - Follow the 3-step visualization wizard
   - Visualization is saved and linked to document

3. Manage Documents:
   - Search by title or content
   - Filter by tags or date
   - Export as .md file
   - Duplicate or delete documents
   - View read-only preview

For detailed documentation, see: DOCUMENTS_FEATURE.md

═══════════════════════════════════════════════════════════════════════════════

USAGE INSTRUCTIONS:

1. Configure API Keys:
   - Go to Settings page
   - Add either Gemini API key OR Claude API key
   - Click "Verify" to test the key
   - Save settings

2. Create Visualizations:
   - Enter text on home page
   - Click "Visualize" button
   - Select visualization type from AI suggestions
   - Refine options (style, colors, layout, detail level)
   - Generate and download/share

3. View History:
   - Go to Gallery page
   - View all saved visualizations
   - Click for full preview
   - Rename, download, share, or delete as needed

4. Share Visualizations:
   - Click "Share" button
   - Share link is automatically copied to clipboard
   - Recipients can use the link to recreate the visualization

═══════════════════════════════════════════════════════════════════════════════