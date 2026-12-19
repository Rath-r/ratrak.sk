type Localized = { sk: string; en: string };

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

type Project = {
  id: string;
  name: string;
  description?: Localized;
  detail?: Localized;
  category: Localized;
  status: keyof typeof statuses;
  technologies?: string[];
  collaboration?: Localized;
  image?: { src: `/${string}`; width: number; height: number; alt: Localized };
  publicRepository?: `https://${string}`;
  publicApp?: `https://${string}`;
  started?: string;
  updated?: string;
  updates?: { date: string; text: Localized }[];
  currentlyBuilding: boolean;
  featured: boolean;
  published: boolean;
  order: number;
  nameAndStatusOnly?: boolean;
};

// Only add approved public URLs. Keep drafts unpublished regardless of status.
const projects: Project[] = [
  {
    id: "finch", name: "Finch", order: 10,
    category: { sk: "Softvér / Osobné financie", en: "Software / Personal finance" },
    description: {
      sk: "Aplikácia na správu osobných financií, rozpočtov a finančné plánovanie.",
      en: "An application for managing personal finances, budgets and financial planning.",
    },
    status: "development", currentlyBuilding: true, featured: false, published: true,
  },
  {
    id: "jiji", name: "JIJI", order: 20,
    category: { sk: "Hardvér / Softvér", en: "Hardware / Software" },
    description: {
      sk: "Interaktívny digitálny spoločník do auta s vlastnou osobnosťou a minihrami.",
      en: "An interactive digital driving companion with its own personality and minigames.",
    },
    status: "prototype", currentlyBuilding: true, featured: false, published: true,
  },
  {
    id: "brain-gremlins", name: "Brain Gremlins", order: 30,
    category: { sk: "Vývoj hier", en: "Game development" },
    description: {
      sk: "Spoločný herný projekt prepájajúci psychológiu, sebapoznávanie a gamifikáciu.",
      en: "A collaborative game project exploring psychology, self-discovery and gamification.",
    },
    status: "early", currentlyBuilding: true, featured: false, published: true,
  },
  {
    id: "medzi", name: "medzi", order: 40,
    category: { sk: "Webová aplikácia", en: "Web application" },
    description: {
      sk: "Minimalistický digitálny priestor na písanie a zachytávanie myšlienok.",
      en: "A minimalist digital space for writing and capturing thoughts.",
    },
    status: "experiment", currentlyBuilding: false, featured: true, published: true,
  },
  {
    id: "ratrak", name: "Ratrak.sk", order: 50,
    category: { sk: "Web / Kreatívne programovanie", en: "Web / Creative coding" },
    description: {
      sk: "Autorské interaktívne portfólio s vlastnou vizuálnou identitou a pixelovým maskotom.",
      en: "An independent interactive portfolio with its own visual identity and pixel-art mascot.",
    },
    status: "active", currentlyBuilding: false, featured: true, published: true,
  },
  {
    id: "theystoppedyou", name: "TheyStoppedYou", order: 60,
    category: { sk: "Nezávislý projekt", en: "Independent project" },
    nameAndStatusOnly: true,
    status: "development", currentlyBuilding: false, featured: false, published: true,
  },
];

export const labProjects = projects.filter(project => project.published === true)
  .sort((a, b) => a.order - b.order);
export const building = labProjects.filter(project => project.currentlyBuilding);
export const highlights = labProjects.filter(project => project.featured);
