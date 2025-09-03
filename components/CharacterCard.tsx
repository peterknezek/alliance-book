import { People } from '@/types/people';
import { getFilmNamesFromUrls } from '@/lib/constants';
import { 
  extractCharacterId, 
  generateAvatarUrl, 
  capitalizeWords,
  formatHeight,
  formatMass
} from '@/lib/utils';

interface CharacterCardProps {
  character: People;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  const characterId = extractCharacterId(character.url);
  const avatarUrl = generateAvatarUrl(characterId);

  return (
    <article 
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 dark:focus-within:ring-offset-gray-800"
      role="article"
      aria-labelledby={`character-name-${characterId}`}
      tabIndex={0}
    >
      <div className="flex items-start space-x-4 mb-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <img
            src={avatarUrl}
            alt={`Portrait of ${character.name}`}
            width={64}
            height={64}
            className="w-16 h-16 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
          />
        </div>
        
        {/* Character Name */}
        <div className="flex-1">
          <h3 
            id={`character-name-${characterId}`}
            className="text-xl font-bold text-gray-900 dark:text-white"
          >
            {character.name}
          </h3>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="font-semibold text-gray-600 dark:text-gray-400">Height:</span>
          <span className="ml-2 text-gray-900 dark:text-white">{formatHeight(character.height)}</span>
        </div>
        
        <div>
          <span className="font-semibold text-gray-600 dark:text-gray-400">Mass:</span>
          <span className="ml-2 text-gray-900 dark:text-white">{formatMass(character.mass)}</span>
        </div>
        
        <div>
          <span className="font-semibold text-gray-600 dark:text-gray-400">Hair Color:</span>
          <span className="ml-2 text-gray-900 dark:text-white">{capitalizeWords(character.hair_color)}</span>
        </div>
        
        <div>
          <span className="font-semibold text-gray-600 dark:text-gray-400">Skin Color:</span>
          <span className="ml-2 text-gray-900 dark:text-white">{capitalizeWords(character.skin_color)}</span>
        </div>
        
        <div>
          <span className="font-semibold text-gray-600 dark:text-gray-400">Eye Color:</span>
          <span className="ml-2 text-gray-900 dark:text-white">{capitalizeWords(character.eye_color)}</span>
        </div>
        
        <div>
          <span className="font-semibold text-gray-600 dark:text-gray-400">Birth Year:</span>
          <span className="ml-2 text-gray-900 dark:text-white">{character.birth_year}</span>
        </div>
        
        <div>
          <span className="font-semibold text-gray-600 dark:text-gray-400">Gender:</span>
          <span className="ml-2 text-gray-900 dark:text-white">{capitalizeWords(character.gender)}</span>
        </div>
        
        <div className="col-span-2">
          <span className="font-semibold text-gray-600 dark:text-gray-400">Films:</span>
          <dd className="mt-1 text-gray-900 dark:text-white">
            <ul className="inline-flex flex-wrap gap-1" role="list" aria-label={`Films featuring ${character.name}`}>
              {getFilmNamesFromUrls(character.films as string[]).map((filmName, index) => (
                <li key={index}>
                  <span className="inline-block bg-blue-100 dark:bg-gray-700 text-gray-900 dark:text-gray-200 text-xs px-2 py-1 rounded-full">
                    {filmName}
                  </span>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </div>
    </article>
  );
}
