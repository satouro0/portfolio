export interface Photo {
  src: string;
  alt: string;
  caption: string;
  heroPos: string;
}

export const photos = {
  glitch: {
    src: "/images/ehsan-glitch.webp",
    alt: "Glitch-style portrait of a young man in a black shirt, with cyan and magenta light edges and a faded double of his face on the right",
    caption: "glitch",
    heroPos: "50% 18%",
  },
  studio: {
    src: "/images/ehsan-studio.webp",
    alt: "Portrait of a young developer in a black blazer, hand on chin, in a studio with a code monitor and neon lighting",
    caption: "the studio",
    heroPos: "50% 0%",
  },
  executive: {
    src: "/images/ehsan-executive.webp",
    alt: "Portrait of a young man in a black suit and tie, hand on chin, looking to the side in a warmly lit study",
    caption: "the study",
    heroPos: "46% 0%",
  },
  urban: {
    src: "/images/ehsan-urban.webp",
    alt: "Portrait of a young man in a black coat looking to the side at night, with purple and blue city lights behind him",
    caption: "night shift",
    heroPos: "50% 0%",
  },
} satisfies Record<string, Photo>;

export const heroPhotos: Photo[] = [photos.glitch, photos.studio, photos.executive, photos.urban];
