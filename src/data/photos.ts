import photoList from "./photos.json";

export type MemoryPhoto = {
  src: string;
  title: string;
  note: string;
};

const NOTES = [
  "Core memory unlocked",
  "Still laughing about this",
  "Do not delete",
  "Main character energy",
  "Bestie archives",
  "Soft chaos forever",
  "A whole mood",
  "Keep forever",
  "Favorite kind of chaos",
  "Us being us",
];

const TITLES = [
  "Moments with Kashika",
  "Golden hour giggles",
  "Plot twist friendship",
  "Unfiltered joy",
  "Little chaos, big love",
  "Archive of us",
  "Smile on repeat",
  "That day hit different",
  "Proof we exist",
  "Favorite chapter",
];

export const photos: MemoryPhoto[] = (photoList as string[]).map((src, i) => ({
  src,
  title: TITLES[i % TITLES.length],
  note: NOTES[i % NOTES.length],
}));

/** Curated subsets — kept light so the site stays buttery */
export const featuredPhotos = photos.filter((_, i) => i % 5 === 0).slice(0, 9);
export const carouselPhotos = photos.filter((_, i) => i % 6 === 1).slice(0, 8);
/** Dense set for Memory Galaxy 3D orbit */
export const galaxyPhotos = photos.filter((_, i) => i % 2 === 0).slice(0, 42);
export const wallPhotos = photos.filter((_, i) => i % 3 === 0).slice(0, 18);
export const marqueePhotos = photos.filter((_, i) => i % 7 === 0).slice(0, 10);
