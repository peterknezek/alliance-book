import { People, PeopleResponse } from '@/types/people';

const BASE_URL = 'https://swapi.py4e.com/api';

// SWAPI API Documentation:
// - /people/ supports search parameter for name filtering
// - Example: /people/?search=luke returns characters with "luke" in their name
// - Other filters (gender, species) require client-side filtering

// Filter interface for type safety
export interface CharacterFilters {
  search?: string;
  gender?: string;
  films?: string;
}

// Cache configuration
const CACHE_CONFIG = {
  ALL_CHARACTERS_TTL: 5 * 60 * 1000, // 5 minutes
  SINGLE_PAGE_TTL: 2 * 60 * 1000,    // 2 minutes
  COUNT_TTL: 60 * 60 * 1000,         // 1 hour
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000, // 1 second
} as const;

// In-memory cache (in production, use Redis or similar)
class CacheManager {
  private static cache = new Map<string, { data: any; expires: number }>();

  static set(key: string, data: any, ttl: number): void {
    this.cache.set(key, {
      data,
      expires: Date.now() + ttl,
    });
  }

  static get<T>(key: string): T | null {
    const item = this.cache.get(key);
    if (!item || Date.now() > item.expires) {
      this.cache.delete(key);
      return null;
    }
    return item.data as T;
  }

  static clear(): void {
    this.cache.clear();
  }

  static size(): number {
    return this.cache.size;
  }
}

// Enhanced SWAPI service with improved performance and reliability
export class SwapiService {
  private static async makeRequestWithRetry(
    url: string, 
    options?: RequestInit,
    retries: number = CACHE_CONFIG.MAX_RETRIES
  ): Promise<Response> {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        const response = await fetch(url, options);
        
        if (!response.ok) {
          if (response.status === 429) { // Rate limited
            const delay = attempt * CACHE_CONFIG.RETRY_DELAY;
            console.warn(`Rate limited, retrying in ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
            continue;
          }
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return response;
      } catch (error) {
        if (attempt === retries) {
          throw error;
        }
        
        const delay = attempt * CACHE_CONFIG.RETRY_DELAY;
        console.warn(`Request failed (attempt ${attempt}/${retries}), retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
    
    throw new Error('Max retries exceeded');
  }

  // Fetch all characters with improved caching and error handling
  private static async fetchAllCharacters(isServerSide: boolean = false): Promise<People[]> {
    const cacheKey = 'all_characters';
    const cached = CacheManager.get<People[]>(cacheKey);
    
    if (cached) {
      console.log('Using cached all characters data');
      return cached;
    }

    console.log('Fetching all characters from API...');
    const allCharacters: People[] = [];
    let nextUrl: string | null = `${BASE_URL}/people/`;
    let pageCount = 0;
    
    const options: RequestInit = isServerSide 
      ? { next: { revalidate: CACHE_CONFIG.ALL_CHARACTERS_TTL / 1000 } }
      : {};

    try {
      while (nextUrl) {
        pageCount++;
        console.log(`Fetching page ${pageCount}...`);
        
        const response = await this.makeRequestWithRetry(nextUrl, options);
        const data: PeopleResponse = await response.json();
        
        allCharacters.push(...data.results);
        nextUrl = data.next;
        
        // Add small delay to avoid rate limiting
        if (nextUrl) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }
      
      // Cache the results
      CacheManager.set(cacheKey, allCharacters, CACHE_CONFIG.ALL_CHARACTERS_TTL);
      console.log(`Fetched ${allCharacters.length} characters across ${pageCount} pages`);
      
      return allCharacters;
    } catch (error) {
      console.error('Failed to fetch all characters:', error);
      throw new Error(`Failed to fetch all characters: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Optimized filtering with early returns
  private static applyFilters(results: People[], filters?: CharacterFilters): People[] {
    if (!filters || (!filters.search && !filters.gender && !filters.films)) {
      return results;
    }

    return results.filter((character) => {
      // Search filter (name) - check if name or surname starts with search value
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase().trim();
        if (!searchTerm) {
          return false;
        }
        
        const fullName = character.name.toLowerCase();
        const nameParts = fullName.split(' ');
        
        // Check if any part of the name (first name, surname, etc.) starts with the search term
        const matches = nameParts.some(part => part.startsWith(searchTerm));
        if (!matches) {
          return false;
        }
      }
      
      // Gender filter
      if (filters.gender && filters.gender !== 'all') {
        if (character.gender !== filters.gender) {
          return false;
        }
      }
      
      // Films filter - check if character appears in the selected film
      if (filters.films && filters.films !== 'all') {
        const filmUrl = `${BASE_URL}/films/${filters.films}/`;
        if (!character.films.includes(filmUrl)) {
          return false;
        }
      }
      
      return true;
    });
  }

  // Improved pagination with validation
  private static paginateResults(results: People[], page: number, pageSize: number = 10) {
    // Validate inputs
    if (page < 1) page = 1;
    if (pageSize < 1) pageSize = 10;
    
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const totalPages = Math.ceil(results.length / pageSize);
    
    // Ensure page doesn't exceed available pages
    const validPage = Math.min(page, totalPages);
    const validStartIndex = (validPage - 1) * pageSize;
    const validEndIndex = Math.min(validStartIndex + pageSize, results.length);
    
    const paginatedResults = results.slice(validStartIndex, validEndIndex);
    
    return {
      results: paginatedResults,
      count: results.length,
      next: validPage < totalPages ? `page=${validPage + 1}` : null,
      previous: validPage > 1 ? `page=${validPage - 1}` : null,
      currentPage: validPage,
      totalPages,
    };
  }

  // Main method with intelligent caching and performance optimization
  static async getCharacters(
    page: number = 1, 
    filters?: CharacterFilters,
    isServerSide: boolean = false
  ): Promise<PeopleResponse> {
    try {
      // Validate inputs
      if (page < 1) page = 1;
      
      // Check if we need to filter across all characters
      const needsFullDataset = filters && (filters.gender || filters.films || filters.search);
      
      if (needsFullDataset) {
        // Use cached data if available, otherwise fetch all
        const allCharacters = await this.fetchAllCharacters(isServerSide);
        const filteredCharacters = this.applyFilters(allCharacters, filters);
        const paginatedResult = this.paginateResults(filteredCharacters, page);
        
        return {
          count: paginatedResult.count,
          next: paginatedResult.next,
          previous: paginatedResult.previous,
          results: paginatedResult.results,
        };
      } else {
        // Use regular pagination with caching
        const cacheKey = `page_${page}`;
        const cached = CacheManager.get<PeopleResponse>(cacheKey);
        
        if (cached) {
          console.log(`Using cached data for page ${page}`);
          return cached;
        }
        
        const url = new URL(`${BASE_URL}/people/`);
        url.searchParams.set('page', page.toString());
        
        const options: RequestInit = isServerSide 
          ? { next: { revalidate: CACHE_CONFIG.SINGLE_PAGE_TTL / 1000 } }
          : {};

        const response = await this.makeRequestWithRetry(url.toString(), options);
        const data: PeopleResponse = await response.json();
        
        // Cache the result
        CacheManager.set(cacheKey, data, CACHE_CONFIG.SINGLE_PAGE_TTL);
        
        return data;
      }
    } catch (error) {
      console.error('Error fetching characters:', error);
      throw new Error(`Failed to fetch characters: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Get a single character with caching
  static async getCharacter(id: string, isServerSide: boolean = false): Promise<People> {
    const cacheKey = `character_${id}`;
    const cached = CacheManager.get<People>(cacheKey);
    
    if (cached) {
      return cached;
    }

    try {
      const url = `${BASE_URL}/people/${id}/`;
      
      const options: RequestInit = isServerSide 
        ? { next: { revalidate: CACHE_CONFIG.SINGLE_PAGE_TTL / 1000 } }
        : {};

      const response = await this.makeRequestWithRetry(url, options);
      const data = await response.json();
      
      // Cache the result
      CacheManager.set(cacheKey, data, CACHE_CONFIG.SINGLE_PAGE_TTL);
      
      return data;
    } catch (error) {
      console.error('Error fetching character:', error);
      throw new Error(`Failed to fetch character ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Get total count with caching
  static async getCharactersCount(isServerSide: boolean = false): Promise<number> {
    const cacheKey = 'characters_count';
    const cached = CacheManager.get<number>(cacheKey);
    
    if (cached) {
      return cached;
    }

    try {
      const url = `${BASE_URL}/people/`;
      
      const options: RequestInit = isServerSide 
        ? { next: { revalidate: CACHE_CONFIG.COUNT_TTL / 1000 } }
        : {};

      const response = await this.makeRequestWithRetry(url, options);
      const data = await response.json();
      
      // Cache the result
      CacheManager.set(cacheKey, data.count, CACHE_CONFIG.COUNT_TTL);
      
      return data.count;
    } catch (error) {
      console.error('Error fetching characters count:', error);
      throw new Error(`Failed to fetch characters count: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Utility method to clear cache (useful for testing or manual cache invalidation)
  static clearCache(): void {
    CacheManager.clear();
    console.log('Cache cleared');
  }

  // Utility method to get cache statistics
  static getCacheStats(): { size: number; keys: string[] } {
    return {
      size: CacheManager.size(),
      keys: Array.from((CacheManager as any).cache.keys()),
    };
  }
}

// Convenience functions for server-side usage
export const getCharactersServer = (page: number = 1, filters?: CharacterFilters) => 
  SwapiService.getCharacters(page, filters, true);

export const getCharacterServer = (id: string) => 
  SwapiService.getCharacter(id, true);

export const getCharactersCount = () => 
  SwapiService.getCharactersCount(true);
