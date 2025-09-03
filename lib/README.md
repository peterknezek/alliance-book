# Alliance Book - Utility Library

This directory contains utility functions and constants for the Alliance Book application.

## File Structure

```
lib/
├── README.md              # This documentation file
├── index.ts               # Main exports file
├── utils.ts               # Core utility functions
├── constants.ts           # Star Wars specific constants
└── swapi-server.ts        # SWAPI service implementation
```

## Core Utilities (`utils.ts`)

### CSS Class Management
- `cn(...inputs)` - Merge Tailwind CSS classes with conflict resolution

### Character Data
- `extractCharacterId(url)` - Extract character ID from SWAPI URL
- `generateAvatarUrl(characterId)` - Generate avatar URL for character
- `generateFallbackAvatarUrl(characterName)` - Generate fallback avatar URL

### Text Formatting
- `capitalizeWords(text)` - Capitalize first letter of each word
- `formatHeight(height)` - Format height for display
- `formatMass(mass)` - Format mass for display

### URL and Search Parameters
- `createSearchParams(params)` - Create URL search parameters

### Performance Utilities
- `debounce(func, wait)` - Debounce function calls

## Usage Examples

### Basic Usage
```typescript
import { cn, formatHeight, capitalizeWords } from '@/lib/utils';

// Merge CSS classes
const className = cn('text-lg', 'font-bold', isActive && 'text-blue-500');

// Format character data
const formattedHeight = formatHeight('172'); // "1.72m (172cm)"
const capitalized = capitalizeWords('luke skywalker'); // "Luke Skywalker"
```

### Character Utilities
```typescript
import { extractCharacterId, generateAvatarUrl } from '@/lib/utils';

// Extract character ID and generate avatar URL
const characterId = extractCharacterId(character.url);
const avatarUrl = generateAvatarUrl(characterId);
```

### URL Parameters
```typescript
import { createSearchParams } from '@/lib/utils';

// Create search parameters
const params = createSearchParams({
  search: 'luke',
  gender: 'male',
  films: '4'
});
```

### Debouncing
```typescript
import { debounce } from '@/lib/utils';

// Debounce search function
const debouncedSearch = debounce((searchTerm: string) => {
  // Perform search
}, 500);
```

## Best Practices

1. **Import from index**: Use `import { ... } from '@/lib'` for cleaner imports
2. **Use utilities**: Prefer utility functions over inline logic
3. **Performance**: Use debounce for expensive operations like search
4. **Type safety**: All utilities are fully typed with TypeScript

## Dependencies

- `clsx` - For conditional CSS classes
- `tailwind-merge` - For Tailwind CSS class merging