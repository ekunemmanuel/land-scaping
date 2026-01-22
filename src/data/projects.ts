export interface Project {
  id: string;
  title: string;
  location: string;
  year: string;
  category: string;
  services: string[];
  description: string;
  challenge: string;
  solution: string;
  mainImage: string;
  galleryImages: string[];
}

export const projects: Project[] = [
  {
    id: "cotswold-estate",
    title: "The Cotswold Estate",
    location: "Surrey, UK",
    year: "2023",
    category: "Restoration",
    services: ["Master Planning", "Historic Restoration", "Horticulture"],
    description:
      "A sensitive restoration of a 17th-century manor garden. We aimed to honor the property's history while introducing structure that frames the rolling hills beyond.",
    challenge:
      "The original gardens had been neglected for decades, with overgrown boxwood obliterating the original pathways. The challenge was to reveal the historic bones of the garden without stripping it of its wild, time-worn character.",
    solution:
      "We meticulously pruned back the overgrowth to reveal the original limestone paths. We introduced a formal parterre system using native yew, softening the rigid lines with billowy drifts of white cosmos and lavender. A central water feature was restored to act as the garden's heartbeat.",
    mainImage: "/project_garden_path.png",
    galleryImages: [
      "/project_garden_detail_1.png",
      "/project_garden_detail_2.png",
    ],
  },
  {
    id: "sunset-ridge",
    title: "Sunset Ridge",
    location: "Malibu, CA",
    year: "2024",
    category: "Outdoor Living",
    services: ["Hardscaping", "Lighting Design", "Planting"],
    description:
      "Perched on a cliff edge, this project redefined indoor-outdoor living. The goal was to create a warm, intimate gathering space that didn't compete with the panoramic ocean views.",
    challenge:
      "The site was exposed to strong coastal winds, making typical fire features impractical. Additionally, the client wanted a 'wabi-sabi' aesthetic that felt established from day one.",
    solution:
      "We sank the seating area two feet into the grade, creating a wind-sheltered conversation pit. A custom low-smoke concrete fire table became the anchor. We used reclaimed teak and board-formed concrete to retain warmth and texture, surrounding the patio with wind-tolerant coastal grasses.",
    mainImage: "/project_firepit_patio.png",
    galleryImages: [
      "/project_firepit_detail_1.png",
      "/project_firepit_detail_2.png",
    ],
  },
  {
    id: "vineyard-infinity",
    title: "Vineyard Infinity",
    location: "Napa Valley, CA",
    year: "2022",
    category: "Pool & Spa",
    services: ["Pool Design", "Water Features", "Terracing"],
    description:
      "A study in minimalism. This infinity pool serves as a mirror to the sky, creating a seamless visual transition between the manicured estate and the wild vineyards beyond.",
    challenge:
      "Integration. The client feared a 'blue blob' would distract from the gold and green hues of the vineyard. The pool needed to feel like a natural spring or a piece of modern art.",
    solution:
      "We selected a dark slate finish for the pool interior, turning the water into a deep, reflective black mirror rather than a bright turquoise. The coping is local limestone, perfectly color-matched to the vineyard soil. Native sedges were planted right to the water's edge to blur the boundary.",
    mainImage: "/project_poolside_modern.png",
    galleryImages: ["/project_pool_detail_1.png", "/project_pool_detail_2.png"],
  },
  {
    id: "highland-retreat",
    title: "Highland Retreat",
    location: "Aspen, CO",
    year: "2023",
    category: "Mountain Landscape",
    services: ["Native Planting", "Stone Masonry", "Erosion Control"],
    description:
      "A dialogue between rugged wilderness and modern architecture. This project aimed to ground a new luxury cabin into the mountainside, making it look as though it had always been there.",
    challenge:
      "The steep grade and harsh alpine climate required robust engineering that didn't look 'engineered'. The client wanted a wildflower meadow that could survive heavy snowfall.",
    solution:
      "We used massive local granite boulders to create terraced retaining walls that mimic the natural geology. Between them, we sowed a custom mix of high-altitude native wildflowers—lupine, columbine, and penstemon. A corten steel walkway cuts through the meadow, its rusted patina harmonizing with the autumn colors.",
    mainImage: "/project_highland_main.png",
    galleryImages: [
      "/project_highland_main.png",
      "/philosophy_nature_detail.png",
    ],
  },
  {
    id: "urban-oasis",
    title: "Urban Oasis",
    location: "New York, NY",
    year: "2024",
    category: "Rooftop Garden",
    services: ["Structural Reinforcement", "Irrigation", "Custom Fabrication"],
    description:
      "A sanctuary in the sky. This Tribeca rooftop terrace transforms a concrete slab into a lush, multi-room outdoor living space with skyline views.",
    challenge:
      "Weight restrictions and wind loads were the primary constraints. The client desired privacy from neighboring high-rises without blocking the sunset view.",
    solution:
      "We designed lightweight aluminum planters clad in board-formed concrete to minimize load. Tall ornamental grasses and multi-stemmed birch trees provide a permeable privacy screen that filters the wind. An ipe wood deck creates warmth underfoot, leading to a sunken lounge area.",
    mainImage: "/project_urban_main.png",
    galleryImages: ["/project_urban_main.png", "/project_firepit_detail_1.png"],
  },
];
