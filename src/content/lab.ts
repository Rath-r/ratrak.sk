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
    detail: {
      sk: "Finch je osobná aplikácia na správu financií, ktorá vznikla z potreby nahradiť vlastné excelovské tabuľky jednoduchším a prehľadnejším nástrojom. Projekt sa zameriava na evidenciu príjmov, výdavkov, účtov a rozpočtov s dôrazom na zrozumiteľný prehľad o finančnej situácii.\n\nVizuálna identita aplikácie spája tmavú farebnú paletu s pixel-art estetikou.",
      en: "I started Finch to replace my Excel spreadsheets with a simpler way to manage my finances. The app focuses on tracking income, expenses, accounts and budgets so I can see where I stand at a glance.\n\nThe visual design pairs a dark palette with pixel art.",
    },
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
    detail: {
      sk: "JIJI je malý digitálny spoločník navrhovaný pre interiér automobilu. Spája programovanie, elektroniku, pixel-art animácie a interaktívnu osobnosť.\n\nProjekt experimentuje s vlastným správaním postavičky, náladami, animáciami a jednoduchými minihrami. Súčasťou vývoja je aj návrh fyzickej integrácie zariadenia do interiéru BMW E46.",
      en: "JIJI is a small digital companion designed for the inside of a car. It brings together programming, electronics and pixel animation to give the character an interactive personality.\n\nI’m experimenting with how JIJI behaves, expresses different moods and moves, as well as with simple minigames. I’m also designing how the device will fit into the interior of a BMW E46.",
    },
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
    detail: {
      sk: "Brain Gremlins je pripravovaná nezávislá hra, ktorá vzniká v spolupráci s kamarátkou a prepája psychológiu, sebapoznávanie a herné mechaniky.\n\nHráč prostredníctvom malých postavičiek, úloh a postupného objavovania herného sveta pomáha drakovi, ktorý sa snaží nájsť vlastný smer. Projekt skúma možnosti, ako spracovať psychologické témy hravou a prístupnou formou.",
      en: "Brain Gremlins is an indie game I’m developing with a friend. Together we’re exploring how game mechanics can bring psychology and self-discovery into play.\n\nAs players meet small characters, take on tasks and gradually explore the game world, they help a dragon find its own way. We’re looking for playful, accessible ways to approach psychological themes.",
    },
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
    detail: {
      sk: "Ratrak.sk je autorské portfólio a digitálny priestor zastrešujúci moju profesionálnu prácu, nezávislý vývoj a kreatívne projekty.\n\nWeb je zároveň experimentom s minimalistickým dizajnom, pixel-art estetikou a nenápadnými interaktívnymi prvkami. Jeho súčasťou je vlastný animovaný maskot, ktorý ukrýva niekoľko prekvapení pre zvedavých návštevníkov.",
      en: "Ratrak.sk is my portfolio and a digital home for my professional work, independent software development and creative projects.\n\nThe site is also an experiment in minimalist design, pixel art and subtle interactions. Its animated mascot has a few surprises for curious visitors.",
    },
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
