'use client';

import type { CharacterFilters } from '@/lib/swapi-server';
import { FILM_OPTIONS } from '@/lib/constants';
import { useCharacterFilters } from '@/hooks/useCharacterFilters';

interface CharacterFiltersProps {
  initialFilters: CharacterFilters;
}

export default function CharacterFilters({ initialFilters }: CharacterFiltersProps) {
  const {
    filters,
    handleSearchChange,
    handleGenderChange,
    handleFilmsChange,
    clearFilters,
    handleKeyDown,
  } = useCharacterFilters({ initialFilters });

  return (
    <div 
      id="filters"
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6"
      onKeyDown={handleKeyDown}
      role="region"
      aria-labelledby="filter-heading"
    >
      <h2 
        id="filter-heading"
        className="text-lg font-semibold text-gray-900 dark:text-white mb-4"
      >
        Filter Characters
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search Input */}
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Search by Name
          </label>
          <input
            id="search"
            type="text"
            value={filters.search || ''}
            onChange={handleSearchChange}
            placeholder="Enter character name..."
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            aria-describedby="search-help"
            autoComplete="off"
          />
          <div id="search-help" className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Press Escape to clear all filters
          </div>
        </div>

        {/* Gender Filter */}
        <div>
          <label htmlFor="gender" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Gender
          </label>
          <select
            id="gender"
            value={filters.gender || 'all'}
            onChange={handleGenderChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="all">All Genders</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="n/a">N/A</option>
            <option value="hermaphrodite">Hermaphrodite</option>
          </select>
        </div>

        {/* Films Filter */}
        <div>
          <label htmlFor="films" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Films
          </label>
          <select
            id="films"
            value={filters.films || 'all'}
            onChange={handleFilmsChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            {FILM_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Clear Filters Button */}
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={clearFilters}
          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 rounded-md transition-colors"
          aria-label="Clear all filters and reset to default view"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}
