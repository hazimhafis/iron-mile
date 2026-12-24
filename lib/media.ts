export const heroRide = {
  mp4: "/media/harley-ride.mp4",
  webm: "/media/harley-ride.webm",
  poster: "/media/harley-ride-poster.jpg",
  alt: "Riders on Harley-Davidson motorcycles crossing a wet mountain road",
  credit: "Hero video: TravelForLife!!!!, CC BY 3.0.",
  source: "https://commons.wikimedia.org/wiki/File:Rohtang_Pass_on_Harley,_2014.webm",
} as const;

export const fillPhotos = [
  {
    src: "/media/road-glide-rider.jpg",
    width: 1920,
    height: 1280,
    alt: "Rider on a Harley-Davidson Road Glide",
    credit: "Noah Wulf, CC BY-SA 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Biker_on_Harley_Davidson_Road_Glide_-_Ride_for_Kids_Las_Vegas_2019.jpg",
  },
  {
    src: "/placeholders/fat-boy-2018.jpg",
    width: 1600,
    height: 1066,
    alt: "Harley-Davidson Fat Boy parked on grass",
    credit: "Nitot, CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Harley_Davidson_Fat_Boy_2018_FLFBS.jpg",
  },
  {
    src: "/media/road-king-rider.jpg",
    width: 1920,
    height: 1557,
    alt: "Rider on a silver and black Harley-Davidson Road King",
    credit: "Noah Wulf, CC BY-SA 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Man_riding_a_silver_%26_black_Harley-Davidson_Road_King.jpg",
  },
] as const;

export const offerPhotos = {
  "/service": {
    src: "/placeholders/street-bob.jpg",
    width: 1600,
    height: 1147,
    alt: "Harley-Davidson Street Bob",
  },
  "/builds": {
    src: "/placeholders/softail-springer.jpg",
    width: 1600,
    height: 1153,
    alt: "Harley-Davidson Softail Springer",
  },
  "/storage": {
    src: "/placeholders/street-glide.jpg",
    width: 1600,
    height: 1143,
    alt: "Harley-Davidson Street Glide",
  },
  "/haul": {
    src: "/placeholders/fxdx.jpg",
    width: 1600,
    height: 1030,
    alt: "Harley-Davidson Super Glide Sport",
  },
} as const;

export const haulPhoto = fillPhotos[2];

export const mediaCredit =
  "Stand-in photographs and riding video, not Iron Mile shop bikes. Hero video: TravelForLife!!!!, CC BY 3.0. Photos: Noah Wulf, CC BY-SA 4.0; Nitot, CC BY-SA 4.0; Livioandronico2013, CC BY-SA 4.0; Pierre André Leclercq, CC BY 4.0; Chris Woodrich, CC BY-SA 4.0; Dave_S., CC BY 2.0.";
