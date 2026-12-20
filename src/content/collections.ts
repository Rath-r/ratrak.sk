import { labProjects } from "./lab";
import { creativeWork } from "./beyond";
import type { Locale } from "./project";

export const collections = { lab: labProjects, "beyond-the-code": creativeWork };
export type Collection = keyof typeof collections;
export type Project = (typeof collections)[Collection][number];

export function projectHref(project: Project, lang: Locale) {
  if (!project.published || ("nameAndStatusOnly" in project && project.nameAndStatusOnly)) return;
  if (project.navigation === "external") return project.publicApp;
  if (project.navigation === "internal") {
    const parent = "name" in project ? "lab" : "beyond-the-code";
    return `/${lang}/${parent}/${project.id}`;
  }
}
