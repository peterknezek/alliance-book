// Star Wars Films
const FILMS = [
  'Episode I - The Phantom Menace',
  'Episode II - Attack of the Clones', 
  'Episode III - Revenge of the Sith',
  'Episode IV - A New Hope',
  'Episode V - The Empire Strikes Back',
  'Episode VI - Return of the Jedi',
  'Episode VII - The Force Awakens',
  'Episode VIII - The Last Jedi',
  'Episode IX - The Rise of Skywalker',
];

export const FILM_OPTIONS = [
  { value: 'all', label: 'All Films' },
  ...FILMS.map((film, index) => ({ value: (index + 1).toString(), label: film }))
];

export const getFilmNameFromUrl = (url: string) => {
  const id = url.match(/\/films\/(\d+)\//)?.[1];
  return id ? FILMS[parseInt(id) - 1] || 'Unknown Film' : 'Unknown Film';
};

export const getFilmNamesFromUrls = (urls: string[]) => urls.map(getFilmNameFromUrl);
