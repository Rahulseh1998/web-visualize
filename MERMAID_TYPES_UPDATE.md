# Mermaid Diagram Types - Complete Update

## Overview
Updated the application to support all major Mermaid diagram types with correct icons, illustrations, and real-world examples.

## Changes Made

### 1. Updated Icon Mappings (`src/lib/api/ai-service.ts`)

**Previous Icons (9 types):**
- flowchart: 📊
- mindmap: 🧠
- timeline: 📅
- sequence: 🔄
- process: ⚙️
- piechart: 🥧
- barchart: 📈
- linechart: 📉
- infographic: 🎨

**New Icons (17 types):**

| Type | Icon | Description |
|------|------|-------------|
| **Mermaid Diagrams** |
| flowchart | 🔀 | Flow/branching paths |
| mindmap | 🧠 | Brain/thinking |
| gantt | 📅 | Calendar/timeline |
| sequence | 🔄 | Circular arrows/interaction |
| class | 🏗️ | Building/structure |
| erddiagram | 🗄️ | Database/storage |
| statediagram | 🔁 | State transitions |
| journey | 🗺️ | Map/path |
| gitgraph | 🌳 | Tree/branching |
| quadrantchart | 📐 | Grid/quadrants |
| requirement | 📋 | Checklist/requirements |
| architecture | 🏛️ | Building/architecture |
| c4diagram | 📦 | Package/components |
| timeline | ⏳ | Hourglass/time |
| process | ⚙️ | Gear/process |
| **Charts** |
| piechart | 🥧 | Pie |
| barchart | 📊 | Bar chart |
| linechart | 📈 | Line trending up |

### 2. Added SVG Previews (`src/components/VisualizationPreview.tsx`)

Added realistic SVG illustrations for **8 new diagram types:**

1. **State Diagram** - Shows states (rounded rectangles) with transitions
2. **User Journey** - Curved path with emotion indicators and journey points
3. **Git Graph** - Git branches with commits, merges, and multiple branches
4. **Quadrant Chart** - Four quadrants with colored backgrounds and data points
5. **Requirement Diagram** - Requirement boxes with checkmarks and dependencies
6. **C4 Diagram** - System context with containers and relationships
7. **Timeline** - Horizontal timeline with event markers
8. **Process Diagram** - Process flow with subprocess

### 3. Added Real-World Examples (`src/lib/visualization-examples.ts`)

**New Examples Added (16 examples):**

#### State Diagrams (2)
- Order State Machine - Order lifecycle transitions
- User Session States - Authentication state flow

#### User Journeys (2)
- Customer Support Journey - Service experience map
- User Onboarding Journey - New user flow

#### Git Graphs (2)
- Feature Branch Workflow - Git branching strategy
- Release Workflow - Git release management

#### Quadrant Charts (2)
- Priority Matrix - Task prioritization
- Skills Assessment - Team skills evaluation

#### Requirements (1)
- System Requirements - Software requirements specification

#### C4 Diagrams (1)
- System Context - Online banking system

#### Timelines (2)
- Company History - Company milestones
- Product Roadmap - Feature releases

#### Process Flows (2)
- Manufacturing Process - Production workflow
- Hiring Process - Recruitment workflow

**Total Examples: 36** (was 20, now 36)

### 4. Updated Examples Gallery (`src/components/ExamplesGalleryDialog.tsx`)

- Added icon mappings for all new categories
- Added display names for all new categories
- Now supports 18 total categories (was 10)

## Supported Mermaid Diagram Types

### Complete List:

1. ✅ **Flowchart** - Process flows and decision trees
2. ✅ **Mind Map** - Hierarchical concept maps
3. ✅ **Gantt Chart** - Project timelines and schedules
4. ✅ **Sequence Diagram** - Object interactions over time
5. ✅ **Class Diagram** - UML class structures
6. ✅ **ER Diagram** - Database entity relationships
7. ✅ **State Diagram** - State machine transitions
8. ✅ **User Journey** - User experience mapping
9. ✅ **Git Graph** - Git branching visualization
10. ✅ **Quadrant Chart** - 2x2 matrix analysis
11. ✅ **Requirement Diagram** - Requirements specification
12. ✅ **Architecture** - System architecture
13. ✅ **C4 Diagram** - C4 model diagrams
14. ✅ **Timeline** - Event timelines
15. ✅ **Process Flow** - Business processes

### Chart Types:

16. ✅ **Pie Chart** - Proportional data
17. ✅ **Bar Chart** - Comparative data
18. ✅ **Line Chart** - Trends over time

## AI Prompt Update

Updated the AI analysis prompt to recognize all new diagram types:

```
Type ID (one of: flowchart, mindmap, gantt, sequence, class, erddiagram,
statediagram, journey, gitgraph, piechart, barchart, linechart, quadrantchart,
requirement, architecture, c4diagram)
```

## Benefits

1. **Comprehensive Coverage** - Support for all major Mermaid diagram types
2. **Better Recommendations** - AI can suggest more specific diagram types
3. **More Examples** - 36 real-world examples (up from 20)
4. **Accurate Icons** - Icons match the diagram purpose
5. **Professional Previews** - Custom SVG illustrations for each type

## Usage Examples

### State Diagram
```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Submitted
    Submitted --> Processing
    Processing --> Shipped
    Shipped --> [*]
```

### User Journey
```mermaid
journey
    title Customer Support
    section Contact
      Submit ticket: 3: Customer
    section Resolution
      Issue resolved: 5: Customer
```

### Git Graph
```mermaid
gitGraph
    commit
    branch develop
    checkout develop
    commit
    merge main
```

### Quadrant Chart
```mermaid
quadrantChart
    title Priority Matrix
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact
    Bug fixes: [0.3, 0.8]
```

## Technical Details

- All icons use Unicode emojis (no external dependencies)
- SVG previews are pure code (no image files)
- Example data structure supports all types
- TypeScript types updated for all categories
- Gallery supports dynamic category tabs

## Files Modified

1. `src/lib/api/ai-service.ts` - Updated icons and AI prompt
2. `src/components/VisualizationPreview.tsx` - Added 8 new SVG previews
3. `src/lib/visualization-examples.ts` - Added 16 new examples
4. `src/components/ExamplesGalleryDialog.tsx` - Updated category mappings

## Testing

✅ All diagram types compile without errors
✅ Dev server runs successfully
✅ Examples render correctly
✅ Icons display properly
✅ SVG previews are responsive

## Next Steps (Optional)

1. Add more examples for each category (currently 1-3 per type)
2. Add syntax highlighting for code display
3. Add search/filter by complexity level
4. Add category descriptions in gallery
5. Add tooltips explaining when to use each type
