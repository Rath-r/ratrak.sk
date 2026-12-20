import type { Localized, ProjectContent } from "./project";

type Entry = ProjectContent & {
  title: string;
  type: "project" | "collection";
  description: Localized;
  status?: Localized;
};

export const introduction = {
  sk: "Autorské projekty z oblasti automobilovej kultúry, vizuálneho dizajnu a fyzickej tvorby.",
  en: "Independent creative projects exploring automotive culture, visual design and physical making.",
};

const entries: Entry[] = [
  {
    id: "e46",
    navigation: "internal",
    title: "E46 — Garage diaries",
    type: "project",
    category: { sk: "Automobilová kultúra", en: "Automotive" },
    detail: {
      sk: "Dlhodobý automobilový projekt postavený na BMW E46 325i z roku 2001. Zameriava sa na postupnú obnovu, úpravy a individualizáciu vozidla, pričom spája technické učenie, dizajn a vlastnú tvorbu.\n\nProjekt dokumentuje cestu od drobných opráv a vizuálnych úprav až po experimentovanie s elektronikou a vlastnými technologickými riešeniami.",
      en: "My 2001 BMW E46 325i is a long-term project. As I gradually restore, modify and personalise the car, I’m learning new technical skills and putting my own designs into practice.\n\nI’m documenting the process, from small repairs and visual changes to experiments with electronics and technology of my own design.",
    },
    description: {
      sk: "Dlhodobý automobilový projekt. Úpravy, renovácia, individuálne riešenia a postupné budovanie vlastného charakteru auta.",
      en: "An ongoing automotive project exploring modifications, restoration, custom solutions and the development of the car's individual character.",
    },
    featured: true, published: true, order: 10,
  },
  {
    id: "thorns-and-lilies",
    navigation: "listing",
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
    navigation: "internal",
    title: "Graphic explorations",
    type: "collection",
    category: { sk: "Vizuálny dizajn", en: "Visual design" },
    detail: {
      sk: "Kolekcia autorských vizuálnych experimentov zameraných na grafický dizajn, ilustráciu, typografiu a vizuálnu identitu.\n\nPriestor na skúmanie rôznych štýlov, techník a možností vizuálnej komunikácie mimo bežných softvérových projektov.",
      en: "This collection brings together my experiments in graphic design, illustration, typography and visual identity.\n\nIt gives me room to try different styles and techniques and explore ways of communicating visually outside my usual software projects.",
    },
    description: {
      sk: "Vizuálne identity, ilustrácie, grafické návrhy a experimenty s rôznymi formami dizajnu.",
      en: "Visual identities, illustrations, graphic work and experiments with different forms of design.",
    },
    featured: false, published: true, order: 30,
  },
  {
    id: "digital-to-physical",
    navigation: "internal",
    title: "From digital to physical",
    type: "collection",
    category: { sk: "Fyzická tvorba", en: "Making" },
    detail: {
      sk: "Experimenty na rozhraní digitálnej a fyzickej tvorby. Projekt skúma možnosti prenášania vlastných návrhov do reálnych objektov prostredníctvom strojového vyšívania, potlače, 3D modelovania a ďalších výrobných techník.\n\nZameriava sa na celý proces od digitálneho návrhu až po jeho fyzickú realizáciu.",
      en: "These experiments explore how digital designs become physical objects. I’m trying out machine embroidery, printing, 3D modelling and other fabrication techniques to bring my designs into the physical world.\n\nI’m interested in the whole process, from the first digital design to the finished object.",
    },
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
