# Category Playbook Flow

A React-based web application that implements a comprehensive category playbook flow with topic selection, custom topic validation, resource type discovery, and session-persistent state management.

## Features

### ✅ Category View with Preset Topics
- Three main categories: Marketing, Sales, and Operations
- Each category contains 5 preset topics
- Interactive category selection with visual feedback
- Pill-based topic controls for easy selection/deselection

### ✅ Custom Topic Input with Validation
- Validated custom topic input field
- Error states with helpful messaging:
  - Minimum 3 characters required
  - Maximum 50 characters allowed
  - Invalid character detection
- Helper text for user guidance
- Real-time validation with visual feedback

### ✅ Session State Management
- Persistent session state using localStorage for saved assets
- Context-based state management with React
- State includes:
  - Selected categories and topics
  - Custom topic input
  - Saved/unsaved resource status
  - View mode preferences (grid/list)

### ✅ Resource Type Cards
- Four resource types: Ebook, Guide, Checklist, Document
- Each type displays:
  - Descriptive icon
  - Color-coded visual indicators
  - Detailed descriptions
  - Feature highlights

### ✅ Playbook Assets List
- Semantic HTML with proper ARIA labels
- Responsive grid and list view toggle
- Resource filtering based on selected topics/categories
- Saved/unsaved status indicators
- Asset metadata including:
  - Resource type indicators
  - Topic tags
  - Last updated dates
  - Interactive save/unsave functionality

### ✅ Responsive Design
- Mobile-first approach
- Optimized for all screen sizes:
  - Desktop (1200px+)
  - Tablet (768px - 1199px)
  - Mobile (480px - 767px)
  - Small mobile (< 480px)

## Technical Implementation

### Architecture
- **React 18** with TypeScript for type safety
- **Vite** for modern development and building
- **Context API** for state management
- **CSS Custom Properties** for consistent theming
- **Semantic HTML** with ARIA accessibility features

### File Structure
```
src/
├── components/
│   ├── CategorySelector.tsx      # Category and topic selection
│   ├── CustomTopicInput.tsx      # Validated custom topic input
│   ├── ResourceTypeCards.tsx     # Resource type display
│   └── PlaybookAssetsList.tsx    # Filtered asset listing
├── context/
│   └── AppContext.tsx            # Global state management
├── data/
│   └── index.ts                  # Sample data and constants
├── types/
│   └── index.ts                  # TypeScript type definitions
├── styles/
│   └── App.css                   # Complete styling
├── App.tsx                       # Main application component
└── main.tsx                      # Application entry point
```

### State Management
The application uses a centralized state management approach with React Context:

- **selectedTopics**: Array of selected topic IDs
- **customTopic**: Current custom topic input value
- **savedAssets**: Array of saved asset IDs (persisted to localStorage)
- **viewMode**: Current view preference ('grid' | 'list')
- **selectedCategory**: Currently selected category ID

### Accessibility Features
- ARIA labels and roles throughout
- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance
- Focus management
- Semantic HTML structure

### Performance Optimizations
- React.useMemo for expensive calculations
- Efficient re-rendering with context
- Optimized CSS with custom properties
- Responsive image and component loading

## Usage

### Selecting Categories and Topics
1. Choose a category from the available options
2. Select multiple topics using the pill controls
3. Optionally add a custom topic (if needed)

### Viewing Resources
1. Resource type cards appear after topic selection
2. Playbook assets are filtered based on selections
3. Toggle between grid and list views
4. Save/unsave resources using the star indicators

### Session Persistence
- Saved resources persist across browser sessions
- View preferences are maintained
- State survives page refreshes and navigation

## Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Code Quality
```bash
# Run ESLint
npm run lint
```

## Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility Compliance
- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Focus management

