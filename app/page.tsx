import { Metadata } from 'next';
import CharacterList from "@/components/CharacterList";
import CharacterFilters from "@/components/CharacterFilters";
import { CharacterFilters as CharacterFiltersType, getCharactersCount } from "@/lib/swapi-server";
import { getFilmNameFromUrl } from '@/lib/constants';

interface HomeProps {
  searchParams: { 
    page?: string;
    search?: string;
    gender?: string;
    films?: string;
  };
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ searchParams }: HomeProps): Promise<Metadata> {
  const params = await searchParams;
  const page = params.page ? parseInt(params.page, 10) : 1;
  const search = params.search;
  const gender = params.gender;
  const films = params.films;
  
  let title = 'Star Wars Characters';
  let description = 'Browse Star Wars characters from the SWAPI database';
  
  if (search) {
    title = `Search: "${search}" | ${title}`;
    description = `Search results for "${search}" in Star Wars characters`;
  }
  
  if (gender && gender !== 'all') {
    title = `${gender.charAt(0).toUpperCase() + gender.slice(1)} Characters | ${title}`;
    description = `Browse ${gender} Star Wars characters`;
  }
  
  if (films && films !== 'all') {
    const filmUrl = `https://swapi.py4e.com/api/films/${films}/`;
    const filmName = getFilmNameFromUrl(filmUrl);
    title = `${filmName} Characters | ${title}`;
    description = `Browse Star Wars characters from ${filmName}`;
  }
  
  const pageTitle = page > 1 ? ` - Page ${page}` : '';
  
  return {
    title: `${title}${pageTitle} | Alliance Book`,
    description: `${description}${page > 1 ? ` - Page ${page}` : ''}. Server-side rendered for optimal performance and SEO.`,
    openGraph: {
      title: `${title}${pageTitle} | Alliance Book`,
      description: `${description}${page > 1 ? ` - Page ${page}` : ''}`,
    },
  };
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const page = params.page ? parseInt(params.page, 10) : 1;
  const filters: CharacterFiltersType = {
    search: params.search,
    gender: params.gender,
    films: params.films,
  };

  // Get total count for pagination
  const totalCount = await getCharactersCount();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Skip Links for Keyboard Navigation */}
      <div className="sr-only focus-within:not-sr-only">
        <a 
          href="#main-content" 
          className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Skip to main content
        </a>
        <a 
          href="#filters" 
          className="absolute top-4 left-48 bg-blue-600 text-white px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Skip to filters
        </a>
      </div>

      <div className="container mx-auto px-4 py-8">
        <main id="main-content" role="main" aria-label="Star Wars Characters">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Star Wars Characters
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Browse and filter Star Wars characters from the SWAPI database
            </p>
          </header>
          
          <CharacterFilters initialFilters={filters} />
          <CharacterList page={page} filters={filters} totalCount={totalCount} />
        </main>
      </div>
    </div>
  );
}