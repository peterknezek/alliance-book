import { getCharactersServer, CharacterFilters } from '@/lib/swapi-server';
import CharacterCard from './CharacterCard';
import PaginationControls from './PaginationControls';

interface CharacterListProps {
  page: number;
  filters: CharacterFilters;
  totalCount: number; // Total count from database (for display purposes)
}

export default async function CharacterList({ page, filters, totalCount }: CharacterListProps) {
  try {
    // Fetch data on the server
    const charactersData = await getCharactersServer(page, filters);

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Star Wars Characters
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Showing {charactersData.results.length} of {totalCount} characters
          </p>
        </div>

        {/* Character Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {charactersData.results.map((character) => (
            <CharacterCard key={character.url} character={character} />
          ))}
        </div>

        {/* Pagination */}
        <PaginationControls 
          currentPage={page}
          hasNext={!!charactersData.next}
          hasPrevious={!!charactersData.previous}
          filteredCount={charactersData.count} // Use the filtered count from the API response
          filters={filters}
        />
      </div>
    );
  } catch (error) {
    console.error('Server-side error fetching characters:', error);
    
    return (
      <div className="text-center py-8">
        <div className="text-red-600 dark:text-red-400 mb-4">
          <h2 className="text-xl font-semibold">Error loading characters</h2>
          <p className="text-sm mt-2">
            Unable to load characters at this time. Please try again later.
          </p>
        </div>
      </div>
    );
  }
}