'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CharacterFilters } from '@/lib/swapi-server';

interface PaginationControlsProps {
  currentPage: number;
  hasNext: boolean;
  hasPrevious: boolean;
  filteredCount: number; // Count of filtered results, not total database count
  filters: CharacterFilters;
}

export default function PaginationControls({
  currentPage,
  hasNext,
  hasPrevious,
  filteredCount,
  filters
}: PaginationControlsProps) {
  const router = useRouter();
  
  // Keyboard navigation handler
  const handleKeyDown = (e: React.KeyboardEvent, action: 'prev' | 'next') => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (action === 'prev' && hasPrevious) {
        router.push(buildUrl(currentPage - 1));
      } else if (action === 'next' && hasNext) {
        router.push(buildUrl(currentPage + 1));
      }
    }
  };
  const buildUrl = (page: number) => {
    const params = new URLSearchParams();
    
    if (page > 1) {
      params.set('page', page.toString());
    }
    
    if (filters.search) {
      params.set('search', filters.search);
    }
    
    if (filters.gender && filters.gender !== 'all') {
      params.set('gender', filters.gender);
    }
    
    if (filters.films && filters.films !== 'all') {
      params.set('films', filters.films);
    }
    
    return `?${params.toString()}`;
  };

  const totalPages = Math.ceil(filteredCount / 10); // Calculate pages based on filtered results

  return (
    <nav 
      className="flex justify-center items-center space-x-4 py-6"
      role="navigation"
      aria-label="Pagination navigation"
    >
      {hasPrevious ? (
        <Link
          href={buildUrl(currentPage - 1)}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors"
          aria-label={`Go to page ${currentPage - 1}`}
          onKeyDown={(e) => handleKeyDown(e, 'prev')}
        >
          Previous
        </Link>
      ) : (
        <span 
          className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 rounded-md cursor-not-allowed"
          aria-disabled="true"
          role="button"
          tabIndex={-1}
        >
          Previous
        </span>
      )}
      
      <div className="flex items-center space-x-2">
        <span 
          className="text-sm text-gray-600 dark:text-gray-400"
          aria-live="polite"
          aria-label={`Currently on page ${currentPage} of ${totalPages}`}
        >
          Page {currentPage} of {totalPages}
        </span>
      </div>
      
      {hasNext ? (
        <Link
          href={buildUrl(currentPage + 1)}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors"
          aria-label={`Go to page ${currentPage + 1}`}
          onKeyDown={(e) => handleKeyDown(e, 'next')}
        >
          Next
        </Link>
      ) : (
        <span 
          className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 rounded-md cursor-not-allowed"
          aria-disabled="true"
          role="button"
          tabIndex={-1}
        >
          Next
        </span>
      )}
    </nav>
  );
}
