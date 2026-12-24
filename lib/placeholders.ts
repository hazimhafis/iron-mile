export const placeholderPhotos = {
  streetBob: {
    src: "/placeholders/street-bob.jpg",
    width: 1600,
    height: 1147,
    alt: "Harley-Davidson Street Bob parked beside a stone wall",
    credit:
      "Placeholder photo, not an Iron Mile shop bike. Street Bob. Livioandronico2013, CC BY-SA 4.0.",
    source: "https://commons.wikimedia.org/wiki/File:Harley-Davidson_%22Street_Bob%22.jpg",
  },
  fatBoy: {
    src: "/placeholders/fat-boy-2018.jpg",
    width: 1600,
    height: 1066,
    alt: "Harley-Davidson Fat Boy parked on grass",
    credit:
      "Placeholder photo, not an Iron Mile shop bike. Fat Boy. Nitot, CC BY-SA 4.0.",
    source: "https://commons.wikimedia.org/wiki/File:Harley_Davidson_Fat_Boy_2018_FLFBS.jpg",
  },
  springer: {
    src: "/placeholders/softail-springer.jpg",
    width: 1600,
    height: 1153,
    alt: "Harley-Davidson Softail Springer parked on cobblestones",
    credit:
      "Placeholder photo, not an Iron Mile shop bike. Softail Springer. Pierre André Leclercq, CC BY 4.0.",
    source:
      "https://commons.wikimedia.org/wiki/File:Harley-Davidson_Softail_Springer_Screamin%27_Eagle_2008.jpg",
  },
  roadKing: {
    src: "/placeholders/road-king.jpg",
    width: 1600,
    height: 1233,
    alt: "White Harley-Davidson Road King parked on a sidewalk",
    credit:
      "Placeholder photo, not an Iron Mile shop bike. Road King. Livioandronico2013, CC BY-SA 4.0.",
    source: "https://commons.wikimedia.org/wiki/File:Harley-Davidson_Road_King_white.jpg",
  },
  streetGlide: {
    src: "/placeholders/street-glide.jpg",
    width: 1600,
    height: 1143,
    alt: "White Harley-Davidson Street Glide parked in a lot",
    credit:
      "Placeholder photo, not an Iron Mile shop bike. Street Glide. Chris Woodrich, CC BY-SA 4.0.",
    source:
      "https://commons.wikimedia.org/wiki/File:Harley-Davidson_Street_Glide,_Petrolia,_Ontario,_2026-05-17_02.jpg",
  },
  fxdx: {
    src: "/placeholders/fxdx.jpg",
    width: 1600,
    height: 1030,
    alt: "Harley-Davidson Super Glide Sport parked beside a rural road",
    credit:
      "Placeholder photo, not an Iron Mile shop bike. Super Glide Sport. Dave_S., CC BY 2.0.",
    source:
      "https://commons.wikimedia.org/wiki/File:My_Harley_FXDX_Super_Glide_Sport_(7401964872).jpg",
  },
} as const;

export type PlaceholderPhotoId = keyof typeof placeholderPhotos;
