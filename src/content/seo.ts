import { collections, projectHref, type Project } from "./collections";
import type { Locale } from "./project";

const pages = {
  "": {
    sk: ["Ratrak — Vývoj softvéru a kreatívne technológie", "Lucia zo značky Ratrak vyvíja weby, softvér a interaktívne aplikácie. Spoznajte jej prácu pre klientov aj vlastné hry a kreatívne projekty."],
    en: ["Ratrak — Software & Creative Technology", "Explore Lucia’s work at Ratrak, from websites and custom software for clients to independent games, interactive applications and creative projects."],
  },
  studio: {
    sk: ["Studio — Vývoj softvéru a webov | Ratrak", "Softvér na mieru, webové stránky, hry a vzdelávacie aplikácie. Pozrite si vybrané projekty pre klientov a možnosti spolupráce s Ratrak."],
    en: ["Studio — Software and web development | Ratrak", "Explore client websites and work with Lucia on custom software, interactive simulations, educational applications or ongoing technical support."],
  },
  lab: {
    sk: ["Lab — Aplikácie, hry a experimenty | Ratrak", "Od osobných financií vo Finch po digitálneho spoločníka JIJI. Sledujte vývoj nezávislých aplikácií, hier a prototypov v Ratrak Lab."],
    en: ["Lab — Apps, games and experiments | Ratrak", "From personal finance in Finch to JIJI, a digital driving companion, discover the independent apps, games and prototypes taking shape in Ratrak Lab."],
  },
  "beyond-the-code": {
    sk: ["Beyond the code — Dizajn a autorská tvorba | Ratrak", "Obnova BMW E46, ilustrácie, typografia, výšivka a 3D modelovanie. Objavte autorské projekty Lucie mimo vývoja softvéru."],
    en: ["Beyond the code — Design and making | Ratrak", "Explore Lucia’s creative work beyond software, from restoring a BMW E46 to illustration, typography, embroidery and 3D modelling."],
  },
};

export function metadata(lang: Locale, path: string, project?: Project) {
  if (!project) {
    const [title, description] = pages[path as keyof typeof pages][lang];
    return { title, description };
  }
  const name = "name" in project ? project.name : project.title;
  const category = project.category[lang];
  return {
    title: `${name} — ${category} | Ratrak`,
    description: `${name} — ${project.description?.[lang] || category}`,
  };
}

export function indexablePaths(lang: Locale) {
  const paths = Object.keys(pages).map(page => `/${lang}/${page ? page + "/" : ""}`);
  for (const projects of Object.values(collections)) {
    for (const project of projects) {
      const href = projectHref(project, lang);
      if (project.navigation === "internal" && href) paths.push(href + "/");
    }
  }
  return paths;
}
