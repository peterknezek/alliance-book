'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect, useRef, useCallback } from 'react';
import type { CharacterFilters } from '@/lib/swapi-server';
import { createSearchParams, debounce } from '@/lib/utils';

interface UseCharacterFiltersProps {
  initialFilters: CharacterFilters;
}

interface UseCharacterFiltersReturn {
  filters: CharacterFilters;
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleGenderChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  handleFilmsChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  clearFilters: () => void;
  handleKeyDown: (e: React.KeyboardEvent) => void;
}

export function useCharacterFilters({ 
  initialFilters 
}: UseCharacterFiltersProps): UseCharacterFiltersReturn {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState(initialFilters);
  const filtersRef = useRef(filters);
  
  // Keep ref in sync with state
  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  // Update URL when filters change
  const updateFilters = useCallback((newFilters: typeof filters) => {
    const params = createSearchParams({
      search: newFilters.search,
      gender: newFilters.gender !== 'all' ? newFilters.gender : undefined,
      films: newFilters.films !== 'all' ? newFilters.films : undefined,
    });
    
    router.push(`?${params.toString()}`);
  }, [router]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const search = e.target.value;
    setFilters(prev => ({ ...prev, search }));
  }, []);

  // Debounce search updates
  const debouncedUpdateFilters = useCallback(
    debounce((filters: typeof filtersRef.current) => {
      updateFilters(filters);
    }, 500),
    [updateFilters]
  );

  useEffect(() => {
    debouncedUpdateFilters(filtersRef.current);
  }, [filters.search, debouncedUpdateFilters]);

  const handleGenderChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const gender = e.target.value;
    const newFilters = { ...filters, gender };
    setFilters(newFilters);
    updateFilters(newFilters);
  }, [filters, updateFilters]);

  const handleFilmsChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const films = e.target.value;
    const newFilters = { ...filters, films };
    setFilters(newFilters);
    updateFilters(newFilters);
  }, [filters, updateFilters]);

  const clearFilters = useCallback(() => {
    setFilters({ search: '', gender: 'all', films: 'all' });
    router.push('/');
  }, [router]);

  // Keyboard navigation handler
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      clearFilters();
    }
  }, [clearFilters]);

  return {
    filters,
    handleSearchChange,
    handleGenderChange,
    handleFilmsChange,
    clearFilters,
    handleKeyDown,
  };
}
