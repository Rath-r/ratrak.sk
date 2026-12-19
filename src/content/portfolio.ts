type Localized = { sk: string; en: string };

type Project = {
  id: string;
  name: string;
  description?: Localized;
  category: string;
  status: "live" | "archived" | "in-development";
  year?: number;
  technologies?: string[];
  contribution?: Localized;
  url?: string;
  image?: { src: `/${string}`; alt: Localized; width: number; height: number };
  featured: boolean;
  published: boolean;
  order: number;
};

// Build-time data only. Keep drafts unpublished until approved.
const projects: Project[] = [
  {
    id: "mhsoul",
    name: "mhsoul.sk",
    category: "Web Design & development",
    status: "live",
    published: true,
    featured: true,
    order: 10,
    url: "https://mhsoul.sk",
    description: {
      sk: "Webstránka pre firmu na prenájom áut a dopravné služby. Stránka obsahuje informace o službách, vozovom parku a kontaktné údaje.",
      en: "Website for a car rental and transportation services company. The site contains information about services, vehicle fleet, and contact details."
    }
  },
  {
    id: "prihlbokompotoku",
    name: "prihlbokompotoku.sk",
    category: "Web Design & development",
    status: "live",
    published: true,
    featured: true,
    order: 20,
    url: "https://prihlbokompotoku.sk",
    description: {
      sk: "Webstránka pre tinyhouse ubytovanie v krásnej prírode. Jednoduchý dizajn s galériou a rezervačným systémom.",
      en: "Website for a tiny house accommodation in beautiful nature. Simple design with gallery and booking system."
    }
  },
  {
    id: "pokojno",
    name: "pokojno.sk",
    category: "Web Design & development",
    status: "live",
    published: true,
    featured: true,
    order: 30,
    url: "https://pokojno.sk",
    description: {
      sk: "Webstránka pre konferenciu o mindfulness a duševnom zdraví. Obsahuje program, informácie o rečníkoch a možností registrace.",
      en: "Website for a conference on mindfulness and mental health. Contains program, speaker information, and registration options."
    }
  },
  {
    id: "lahkost",
    name: "lahkost.sk",
    category: "Web Design & development",
    status: "live",
    published: true,
    featured: true,
    order: 40,
    url: "https://lahkost.sk",
    description: {
      sk: "Prezentačná webstránka pre občianske združenie. Stránka obsahuje informácie o aktivitách, projektoch a možností zapojenia sa.",
      en: "Presentation website for a non-profit organization. The site contains information about activities, projects, and ways to get involved."
    }
  },
  {
    id: "saorsa",
    name: "saorsa.sk",
    category: "Web Design & development",
    status: "archived",
    published: false,
    featured: false,
    order: 50,
    description: {
      sk: "Jednoduchá prezentačná webstránka pre firmu zameranú na svadobné výzdoby. Postavená na mieru s dôrazom na čistý dizajn a rýchlosť načítania.",
      en: "Simple presentation website for a company specializing in wedding decorations. Built to order with a focus on clean design and fast loading."
    }
  },
  {
    id: "moderneploty",
    name: "moderneploty.sk",
    category: "Web Design & development",
    status: "archived",
    published: false,
    featured: false,
    order: 60
  },
];

const published = projects.filter(project => project.published === true)
  .sort((a, b) => a.order - b.order);

export const featured = published.filter(project => project.featured && project.status !== "archived");
export const otherWork = published.filter(project => !project.featured && project.status !== "archived");
export const archive = published.filter(project => project.status === "archived");
