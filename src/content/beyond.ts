import type { ImageMetadata } from "astro";

type Localized = { sk: string; en: string };
type Artwork = {
  src: ImageMetadata; // Import from src/assets. Astro reads the original dimensions.
  alt: Localized;
  caption?: Localized;
};

type Entry = {
  id: string;
  title: string;
  type: "project" | "collection";
  category: Localized;
  description: Localized;
  detail?: Localized;
  status?: Localized;
  cover?: Artwork;
  gallery?: Artwork[];
  updates?: { date: string; text: Localized }[];
  featured: boolean;
  published: boolean;
  order: number;
};

export const introduction = {
  sk: "Autorské projekty z oblasti automobilovej kultúry, vizuálneho dizajnu a fyzickej tvorby.",
  en: "Independent creative projects exploring automotive culture, visual design and physical making.",
};

const entries: Entry[] = [
  {
    id: "e46",
    title: "E46 — Garage diaries",
    type: "project",
    category: { sk: "Automobilová kultúra", en: "Automotive" },
    description: {
      sk: "Dlhodobý automobilový projekt. Úpravy, renovácia, individuálne riešenia a postupné budovanie vlastného charakteru auta.",
      en: "An ongoing automotive project exploring modifications, restoration, custom solutions and the development of the car's individual character.",
    },
    featured: true, published: true, order: 10,
  },
  {
    id: "thorns-and-lilies",
    title: "Thorns & Lilies",
    type: "project",
    category: { sk: "Dizajn polepov", en: "Livery design" },
    description: {
      sk: "Autorský koncept polepu pre BMW E36, kombinujúci botanické motívy a automobilový dizajn.",
      en: "An original BMW E36 livery concept combining botanical motifs with automotive design.",
    },
    featured: false, published: false, order: 20,
  },
  {
    id: "graphic-explorations",
    title: "Graphic explorations",
    type: "collection",
    category: { sk: "Vizuálny dizajn", en: "Visual design" },
    description: {
      sk: "Vizuálne identity, ilustrácie, grafické návrhy a experimenty s rôznymi formami dizajnu.",
      en: "Visual identities, illustrations, graphic work and experiments with different forms of design.",
    },
    featured: false, published: true, order: 30,
  },
  {
    id: "digital-to-physical",
    title: "From digital to physical",
    type: "collection",
    category: { sk: "Fyzická tvorba", en: "Making" },
    description: {
      sk: "Výšivka, potlač, 3D modelovanie a experimenty s prenášaním digitálnych návrhov do fyzického sveta.",
      en: "Embroidery, printing, 3D modelling and experiments in bringing digital designs into the physical world.",
    },
    featured: false, published: true, order: 40,
  },
];

export const creativeWork = entries.filter(entry => entry.published === true)
  .sort((a, b) => a.order - b.order);
export const featuredWork = creativeWork.filter(entry => entry.featured);
