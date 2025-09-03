import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes with proper conflict resolution
 * Uses clsx for conditional classes and tailwind-merge for deduplication
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Extract character ID from SWAPI URL
 * @param url - SWAPI character URL (e.g., "https://swapi.py4e.com/api/people/1/")
 * @returns Character ID as string
 */
export function extractCharacterId(url: string): string {
  return url.split('/').slice(-2, -1)[0];
}

/**
 * Generate avatar URL for a character
 * @param characterId - Character ID
 * @returns Avatar image URL
 */
export function generateAvatarUrl(characterId: string): string {
  return `https://vieraboschkova.github.io/swapi-gallery/static/assets/img/people/${characterId}.jpg`;
}

/**
 * Capitalize first letter of each word
 * @param text - Text to capitalize
 * @returns Capitalized text
 */
export function capitalizeWords(text: string): string {
  return text
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Format height for display
 * @param height - Height in cm
 * @returns Formatted height string
 */
export function formatHeight(height: string): string {
  const heightNum = parseFloat(height);
  if (isNaN(heightNum)) return height;
  
  if (heightNum >= 100) {
    const meters = heightNum / 100;
    return `${meters.toFixed(2)}m (${height}cm)`;
  }
  
  return `${height}cm`;
}

/**
 * Format mass for display
 * @param mass - Mass in kg
 * @returns Formatted mass string
 */
export function formatMass(mass: string): string {
  const massNum = parseFloat(mass);
  if (isNaN(massNum)) return mass;
  
  if (massNum >= 1000) {
    const tons = massNum / 1000;
    return `${tons.toFixed(1)}t (${mass}kg)`;
  }
  
  return `${mass}kg`;
}

/**
 * Create URL search parameters from an object
 * @param params - Parameters object
 * @returns URLSearchParams object
 */
export function createSearchParams(params: Record<string, string | undefined>): URLSearchParams {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, value);
    }
  });
  
  return searchParams;
}

/**
 * Debounce function to limit the rate of function calls
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}