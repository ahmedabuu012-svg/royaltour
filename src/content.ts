/** Curated stock imagery (Unsplash / Pexels) for demo use; replace with licensed assets for production. */

/** Public name for this website / product. */
export const site = {
  /** Display name in the header and browser chrome. */
  brand: "Royal Tour",
  /** Full project label used in sponsor copy and footer. */
  project: "Royal Tour project",
  /** Short line under the logo. */
  tagline: "Tanzania national parks — wildlife, water & wonder",
} as const;

export const sponsor = {
  company: "NANGONDO SOLUTION LTD",
  managingDirector: "Ahmed Abdallah Hemed",
  technicalTeam:
    "Nangondo Solution technical team — electrical contractors (limited company)",
  tagline:
    "Powering experiences that connect people to Tanzania’s wild places — from medium and low voltage works to ICT integration.",
} as const;

export type GalleryId =
  | "tourists"
  | "lions"
  | "apes"
  | "giraffes"
  | "wildebeest"
  | "buffalo"
  | "birds"
  | "aquatic";

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface GallerySection {
  id: GalleryId;
  title: string;
  blurb: string;
  images: GalleryImage[];
}

export interface Park {
  name: string;
  region: string;
  summary: string;
}

export const parks: Park[] = [
  {
    name: "Serengeti National Park",
    region: "Northern circuit",
    summary:
      "Endless plains, the Great Migration, and classic big-cat country — the heartbeat of Tanzania’s safari imagination.",
  },
  {
    name: "Ngorongoro Conservation Area",
    region: "Northern circuit",
    summary:
      "A volcanic caldera packed with wildlife drama — lions, buffalo, and seasonal movements in a natural amphitheatre.",
  },
  {
    name: "Tarangire National Park",
    region: "Northern circuit",
    summary:
      "Baobab silhouettes, elephant processions, and dry-season concentrations along the Tarangire River.",
  },
  {
    name: "Lake Manyara National Park",
    region: "Northern circuit",
    summary:
      "Rift escarpment forests, flamingo shimmer on the soda lake, and tree-climbing lions in a compact gem.",
  },
  {
    name: "Ruaha National Park",
    region: "Southern circuit",
    summary:
      "Wild, wide landscapes — super prides, giraffe towers, and birds of prey over ancient baobab country.",
  },
  {
    name: "Nyerere National Park (Selous)",
    region: "Southern circuit",
    summary:
      "Rivers, lakes, and channels — crocs, hippos, and aquatic life framed by boat safaris and walking trails.",
  },
];

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const galleries: GallerySection[] = [
  {
    id: "tourists",
    title: "Visitors & safari life",
    blurb:
      "Guides, camps, and travellers sharing respectful encounters — the human thread in Tanzania’s conservation story.",
    images: [
      {
        src: u("photo-1544735716-392fe2489ffa"),
        alt: "Open safari vehicle with tourists watching wildlife on the savannah",
      },
      {
        src: u("photo-1516426122078-c23e76319801"),
        alt: "Hot-air balloon silhouettes over golden grasslands at sunrise",
      },
      {
        src: u("photo-1523805009345-7448845a9e53"),
        alt: "Safari jeep on a dusty track between acacia trees",
      },
    ],
  },
  {
    id: "lions",
    title: "Lions & big cats",
    blurb:
      "Pride dynamics on the plains — patience, heat shimmer, and the slow choreography of predators.",
    images: [
      {
        src: u("photo-1546182990-dffeafbe841d"),
        alt: "Lion resting in tall dry grass",
      },
      {
        src: u("photo-1564760055775-fJW0308ee11c"),
        alt: "Lioness scanning the horizon at dusk",
      },
      {
        src: u("photo-1564164351589-09ef1a873476"),
        alt: "Close portrait of a lion’s mane and eyes",
      },
    ],
  },
  {
    id: "apes",
    title: "Apes & forest kin",
    blurb:
      "From western lowland moods to East African forest edges — curiosity, hands, and expressive faces.",
    images: [
      {
        src: u("photo-1530595469133-e25eab49d0d4"),
        alt: "Chimpanzee resting with thoughtful expression",
      },
      {
        src: u("photo-1559827260-dc66d52befd2"),
        alt: "Gorilla in lush green vegetation",
      },
      {
        src: u("photo-1578662996442-48f60103fc96"),
        alt: "Monkey perched on a branch in tropical greenery",
      },
    ],
  },
  {
    id: "giraffes",
    title: "Giraffes",
    blurb:
      "Towers of pattern against sky — calm browsers that turn every horizon into a postcard.",
    images: [
      {
        src: u("photo-1474511320723-01a43670ebb0"),
        alt: "Giraffe head and neck against blue sky",
      },
      {
        src: u("photo-1547721064-da6afb341a5e"),
        alt: "Two giraffes crossing an open plain",
      },
      {
        src: u("photo-1516646720196-a6c6c16b2087"),
        alt: "Giraffe silhouetted at sunset",
      },
    ],
  },
  {
    id: "wildebeest",
    title: "Wildebeest & the migration pulse",
    blurb:
      "Hoofbeats and dust — seasonal rivers of gnu that define scale, sound, and survival.",
    images: [
      {
        src: u("photo-1516426122078-c23e76319801"),
        alt: "Wide savannah with scattered herds under a big sky",
      },
      {
        src: u("photo-1500530855697-b586d89ba3ee"),
        alt: "Herd animals moving across grassland in warm light",
      },
      {
        src: u("photo-1469474968028-56623f02e42e"),
        alt: "Golden sunrise over misty rolling hills",
      },
    ],
  },
  {
    id: "buffalo",
    title: "Cape buffalo",
    blurb:
      "Heavy shoulders, wet eyes, and the quiet tension of herds that command respect at close range.",
    images: [
      {
        src: u("photo-1526336024174-e0f8f9b01840"),
        alt: "Cape buffalo portrait in soft light",
      },
      {
        src: u("photo-1559253664-ca23aac2230a"),
        alt: "African buffalo herd on open ground",
      },
      {
        src: u("photo-1504208434309-cb69f4fe52b0"),
        alt: "Buffalo standing near water with reflections",
      },
    ],
  },
  {
    id: "birds",
    title: "Birds of lake, sky, and woodland",
    blurb:
      "Storks, raptors, bee-eaters, and waterbirds — colour and motion above the parks.",
    images: [
      {
        src: u("photo-1452570053834-660c46fccf78"),
        alt: "Flamingos wading in shallow pink-toned water",
      },
      {
        src: u("photo-1444464666168-49d633b86711"),
        alt: "Eagle perched with wings slightly open",
      },
      {
        src: u("photo-1611689345887-c499c62a1c21"),
        alt: "Colourful bird on a branch with blurred green background",
      },
    ],
  },
  {
    id: "aquatic",
    title: "Rivers, lakes & aquatic life",
    blurb:
      "Hippos, crocs, cichlids, and seasonal floods — the liquid highways that stitch ecosystems together.",
    images: [
      {
        src: u("photo-1583212292454-1fe62296026b"),
        alt: "Underwater scene with light rays and schooling fish",
      },
      {
        src: u("photo-1439068743955-b4e959525d8f"),
        alt: "Calm river surface reflecting sky and distant trees",
      },
      {
        src: u("photo-1507525428034-b723cf961d3e"),
        alt: "Tropical shoreline with turquoise water and gentle waves",
      },
    ],
  },
];

/** Free stock clip (Pexels) — swap for your own “reality & imagination” production. */
export const featureVideo = {
  title: "On screen: reality meets imagination",
  description:
    "This sample reel blends documentary pacing with cinematic colour — a mood board for how Tanzania’s parks can feel on film. Replace this clip with your sponsor-branded production when ready.",
  poster: u("photo-1516426122078-c23e76319801", 1600),
  mp4Hd:
    "https://videos.pexels.com/video-files/1409899/1409899-hd_1920_1080_24fps.mp4",
  mp4Sd:
    "https://videos.pexels.com/video-files/1409899/1409899-sd_640_360_24fps.mp4",
  creditLabel: "Sample wildlife footage",
  creditUrl: "https://www.pexels.com/video/a-group-of-lions-resting-in-the-wild-1409899/",
} as const;
