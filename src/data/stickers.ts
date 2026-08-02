export type StickerSpec = {
  src: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
};

/** Curated cute stickers — transparent PNGs */
export const STICKERS = {
  puppy: { src: "/stickers/puppy-rose.png", alt: "Puppy with rose", size: "xl" },
  bouquet: { src: "/stickers/bouquet-full.png", alt: "Bouquet for you", size: "lg" },
  bouquetCrop: { src: "/stickers/sheet2-01.png", alt: "Flower bouquet", size: "lg" },
  bestFriends: { src: "/stickers/best-friends.png", alt: "Best friends", size: "lg" },
  justAGirl: { src: "/stickers/baddie-01.png", alt: "I'm just a girl", size: "lg" },
  bow: { src: "/stickers/bow.png", alt: "Pink bow", size: "md" },
  bow2: { src: "/stickers/bow-2.png", alt: "Pink bow", size: "md" },
  bow3: { src: "/stickers/sheet2-16.png", alt: "Pink bow", size: "md" },
  hearts: { src: "/stickers/heart-balloon.png", alt: "Heart balloon", size: "lg" },
  hearts2: { src: "/stickers/heart-balloon-2.png", alt: "Heart balloon", size: "md" },
  ghosts: { src: "/stickers/ghosts.png", alt: "Bestie ghosts", size: "md" },
  bestiesText: { src: "/stickers/besties-forever.png", alt: "Besties forever", size: "md" },
  myPlace: { src: "/stickers/my-place.png", alt: "My happy place", size: "md" },
  bannerH: { src: "/stickers/banner-01.png", alt: "Birthday flag", size: "md" },
  bannerA: { src: "/stickers/banner-02.png", alt: "Birthday flag", size: "md" },
  softCat: { src: "/stickers/soft-03.png", alt: "Stay close", size: "md" },
  softBear: { src: "/stickers/soft-04.png", alt: "Peeking bear", size: "md" },
  softHeart: { src: "/stickers/soft-02.png", alt: "Heart sticker", size: "md" },
  baddieCat: { src: "/stickers/baddie-02.png", alt: "Cool cat", size: "md" },
  cherries: { src: "/stickers/baddie-03.png", alt: "Cherries", size: "md" },
  favorite: { src: "/stickers/baddie-04.png", alt: "Favorite person", size: "md" },
  snap: { src: "/stickers/snap-01.png", alt: "Cute sticker", size: "md" },
  misc1: { src: "/stickers/misc-01.png", alt: "Cute sticker", size: "md" },
  misc2: { src: "/stickers/misc-02.png", alt: "Cute sticker", size: "md" },
} as const satisfies Record<string, StickerSpec>;

export const FLOAT_SETS: Record<string, StickerSpec[]> = {
  lock: [
    { ...STICKERS.bouquet, size: "xl" },
    { ...STICKERS.hearts, size: "xl" },
    { ...STICKERS.bow, size: "lg" },
    { ...STICKERS.bow2, size: "lg" },
    { ...STICKERS.ghosts, size: "lg" },
    { ...STICKERS.bestiesText, size: "lg" },
    { ...STICKERS.cherries, size: "lg" },
    { ...STICKERS.justAGirl, size: "xl" },
  ],
  birthday: [
    STICKERS.bouquet,
    STICKERS.bow,
    STICKERS.bow2,
    STICKERS.hearts,
    STICKERS.bannerH,
    STICKERS.bestiesText,
    STICKERS.puppy,
  ],
  golden: [
    STICKERS.bouquetCrop,
    STICKERS.bow,
    STICKERS.bow2,
    STICKERS.hearts,
    STICKERS.ghosts,
    STICKERS.bestiesText,
    STICKERS.myPlace,
    STICKERS.justAGirl,
  ],
  passport: [
    STICKERS.bouquet,
    STICKERS.hearts,
    STICKERS.bow,
    STICKERS.bow2,
    STICKERS.ghosts,
    STICKERS.softCat,
    STICKERS.cherries,
    STICKERS.favorite,
  ],
  letter: [
    STICKERS.bouquet,
    STICKERS.softCat,
    STICKERS.bow,
    STICKERS.ghosts,
    STICKERS.hearts,
  ],
  wall: [
    STICKERS.bow,
    STICKERS.softBear,
    STICKERS.baddieCat,
    STICKERS.cherries,
    STICKERS.favorite,
    STICKERS.ghosts,
    STICKERS.bouquetCrop,
  ],
  /** Unique stickers only — no duplicate therapist sticker */
  final: [
    STICKERS.bouquet,
    STICKERS.hearts,
    STICKERS.myPlace,
    STICKERS.bow,
    STICKERS.ghosts,
    STICKERS.puppy,
  ],
  default: [
    STICKERS.bow,
    STICKERS.bow2,
    STICKERS.softHeart,
    STICKERS.cherries,
    STICKERS.hearts,
    STICKERS.bouquet,
  ],
};
