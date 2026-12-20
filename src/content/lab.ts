import type { ProjectContent } from "./project";

export const labCopy = {
  sk: {
    heading: "Priestor pre experimenty.",
    intro: "Vlastné aplikácie, hry, technologické experimenty a nápady v rôznych štádiách vývoja.",
    link: "Preskúmať Lab",
    repository: "Verejný repozitár",
    application: "Otvoriť aplikáciu",
  },
  en: {
    heading: "A space for experiments.",
    intro: "Independent applications, games, technology experiments and ideas at different stages of development.",
    link: "Explore the Lab",
    repository: "Public repository",
    application: "Open application",
  },
};

export const statuses = {
  development: { sk: "Vo vývoji", en: "In development" },
  prototype: { sk: "Prototyp", en: "Prototype" },
  early: { sk: "Začiatok vývoja", en: "Early development" },
  experiment: { sk: "Experiment", en: "Experiment" },
  active: { sk: "V aktívnom vývoji", en: "Active development" },
};

type Project = ProjectContent & {
  name: string;
  status: keyof typeof statuses;
  started?: string;
  updated?: string;
  currentlyBuilding: boolean;
  nameAndStatusOnly?: boolean;
};

// Only add approved public URLs. Keep drafts unpublished regardless of status.
const projects: Project[] = [
  {
    id: "finch", name: "Finch", order: 10,
    navigation: "internal",
    category: { sk: "Softvér / Osobné financie", en: "Software / Personal finance" },
    description: {
      sk: "Aplikácia na správu osobných financií, rozpočtov a finančné plánovanie.",
      en: "An application for managing personal finances, budgets and financial planning.",
    },
    status: "development", currentlyBuilding: true, featured: false, published: true,
  },
  {
    id: "jiji", name: "JIJI", order: 20,
    navigation: "internal",
    category: { sk: "Hardvér / Softvér", en: "Hardware / Software" },
    description: {
      sk: "Interaktívny digitálny spoločník do auta s vlastnou osobnosťou a minihrami.",
      en: "An interactive digital driving companion with its own personality and minigames.",
    },
    status: "prototype", currentlyBuilding: true, featured: false, published: true,
  },
  {
    id: "brain-gremlins", name: "Brain Gremlins", order: 30,
    navigation: "internal",
    category: { sk: "Vývoj hier", en: "Game development" },
    description: {
      sk: "Spoločný herný projekt prepájajúci psychológiu, sebapoznávanie a gamifikáciu.",
      en: "A collaborative game project exploring psychology, self-discovery and gamification.",
    },
    status: "early", currentlyBuilding: true, featured: false, published: true,
  },
  {
    id: "medzi", name: "medzi", order: 40,
    navigation: "external",
    publicApp: "https://medzi.ratrak.sk",
    category: { sk: "Webová aplikácia", en: "Web application" },
    description: {
      sk: "Minimalistický digitálny priestor na písanie a zachytávanie myšlienok.",
      en: "A minimalist digital space for writing and capturing thoughts.",
    },
    status: "experiment", currentlyBuilding: false, featured: true, published: true,
  },
  {
    id: "ratrak", name: "Ratrak.sk", order: 50,
    navigation: "internal",
    category: { sk: "Web / Kreatívne programovanie", en: "Web / Creative coding" },
    description: {
      sk: "Autorské interaktívne portfólio s vlastnou vizuálnou identitou a pixelovým maskotom.",
      en: "An independent interactive portfolio with its own visual identity and pixel-art mascot.",
    },
    status: "active", currentlyBuilding: false, featured: true, published: true,
  },
  {
    id: "theystoppedyou", name: "TheyStoppedYou", order: 60,
    navigation: "listing",
    category: { sk: "Nezávislý projekt", en: "Independent project" },
    nameAndStatusOnly: true,
    status: "development", currentlyBuilding: false, featured: false, published: true,
  },
];

export const labProjects = projects.filter(project => project.published === true)
  .sort((a, b) => a.order - b.order);
export const building = labProjects.filter(project => project.currentlyBuilding);
export const highlights = labProjects.filter(project => project.featured);
