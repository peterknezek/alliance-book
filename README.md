# Alliance Book - Star Wars Character Management

A modern, performant web application for browsing and filtering Star Wars characters using the SWAPI (Star Wars API). Built with Next.js 15, React 19, and TypeScript, featuring server-side rendering, intelligent caching, and accessibility-first design.

## 🚀 Key Features

- **Server-Side Rendering (SSR)**: Optimized for SEO and performance
- **Real-time Filtering**: Search by name, filter by gender and films
- **Intelligent Caching**: Multi-tier caching strategy with configurable TTL
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Type Safety**: Full TypeScript implementation with strict typing
- **Error Handling**: Robust error handling with retry mechanisms and fallbacks

## 🏗️ Architecture Overview

### Core Technologies
- **Next.js 15**: App Router with server components and client components
- **React 19**: Latest React features with concurrent rendering
- **TypeScript**: Strict type safety throughout the application
- **Tailwind CSS 4**: Utility-first CSS framework with modern features

### Data Flow Architecture
```
User Interaction → URL State → Server Component → SWAPI Service → Cache Layer → API Response
     ↓
Client Component ← State Management ← Filter Logic ← Pagination ← Data Processing
```

## 🔧 Key Concepts & Implementation

### 1. Server-Side Rendering Strategy

The application uses Next.js 15's App Router with a hybrid approach:
- **Server Components**: Handle data fetching and initial render
- **Client Components**: Manage interactive state and user interactions
- **Dynamic Metadata**: SEO-optimized metadata generation based on filters

```typescript
// Dynamic metadata generation for SEO
export async function generateMetadata({ searchParams }: HomeProps): Promise<Metadata> {
  // Generates contextual titles and descriptions based on current filters
}
```

### 2. Intelligent Caching System

The `SwapiService` implements a sophisticated caching strategy:

- **Multi-tier TTL**: Different cache durations for different data types
- **Memory Cache**: In-memory caching with automatic expiration
- **Intelligent Invalidation**: Cache-aware filtering and pagination
- **Rate Limiting Protection**: Built-in retry mechanisms with exponential backoff

```typescript
const CACHE_CONFIG = {
  ALL_CHARACTERS_TTL: 5 * 60 * 1000,  // 5 minutes
  SINGLE_PAGE_TTL: 2 * 60 * 1000,     // 2 minutes
  COUNT_TTL: 60 * 60 * 1000,          // 1 hour
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000,                   // 1 second
};
```

### 3. Advanced Filtering & Search

The filtering system provides:
- **Real-time Search**: Debounced search with 500ms delay
- **Multi-criteria Filtering**: Combine search, gender, and film filters
- **Smart Name Matching**: Searches across first names, surnames, and full names
- **URL State Management**: Filters persist in URL for shareable links

```typescript
// Debounced search updates for performance
const debouncedUpdateFilters = useCallback(
  debounce((filters: typeof filtersRef.current) => {
    updateFilters(filters);
  }, 500),
  [updateFilters]
);
```

### 4. Performance Optimizations

- **Lazy Loading**: Components load only when needed
- **Efficient Pagination**: Server-side pagination with client-side state
- **Optimized API Calls**: Minimizes API requests through intelligent caching
- **Bundle Optimization**: Next.js 15 with Turbopack for faster builds

### 5. Accessibility Features

- **Skip Links**: Keyboard navigation shortcuts
- **ARIA Labels**: Proper semantic markup
- **Focus Management**: Keyboard-friendly interaction patterns
- **Screen Reader Support**: Semantic HTML structure

```typescript
{/* Skip Links for Keyboard Navigation */}
<div className="sr-only focus-within:not-sr-only">
  <a href="#main-content" className="...">Skip to main content</a>
  <a href="#filters" className="...">Skip to filters</a>
</div>
```

## 📁 Project Structure

```
alliance-book/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main page with server-side rendering
│   └── globals.css        # Global styles and Tailwind imports
├── components/             # Reusable UI components
│   ├── CharacterCard.tsx  # Individual character display
│   ├── CharacterFilters.tsx # Filter controls
│   ├── CharacterList.tsx  # Character grid with pagination
│   └── PaginationControls.tsx # Navigation controls
├── hooks/                  # Custom React hooks
│   └── useCharacterFilters.ts # Filter state management
├── lib/                    # Utility libraries
│   ├── swapi-server.ts    # SWAPI service with caching
│   ├── constants.ts       # Application constants
│   └── utils.ts           # Helper functions
└── types/                  # TypeScript type definitions
    └── people.ts          # SWAPI data types
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Build & Deploy
```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🔍 API Integration

### SWAPI Service Features
- **Automatic Retry**: Handles rate limiting and network failures
- **Batch Processing**: Efficiently fetches all characters when filtering
- **Error Handling**: Graceful degradation with user-friendly error messages
- **Cache Management**: Automatic cache invalidation and memory management

### API Endpoints Used
- `GET /people/` - Character listing with pagination
- `GET /people/?search={query}` - Name-based search
- `GET /films/{id}/` - Film information for filtering

## 🎨 UI/UX Design Principles

- **Mobile-First**: Responsive design starting from mobile breakpoints
- **Dark Mode Support**: Built-in dark/light theme switching
- **Consistent Spacing**: 8px grid system for consistent layouts
- **Interactive Feedback**: Hover states and focus indicators
- **Loading States**: Skeleton loaders and progress indicators

### Why In-Memory Caching?
- **Speed**: Sub-millisecond access times
- **Simplicity**: No external dependencies
- **Development**: Easy debugging and testing
- **Production Ready**: Can be replaced with Redis for scale

### Why Debounced Search?
- **Performance**: Reduces unnecessary API calls
- **User Experience**: Smooth typing without lag
- **Resource Management**: Prevents overwhelming the API
- **Cost Efficiency**: Minimizes external API usage
