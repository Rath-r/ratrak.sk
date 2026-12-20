import type { ImageMetadata } from "astro";

export type Locale = "sk" | "en";
export type Localized = Record<Locale, string>;
export type Artwork = {
  src: ImageMetadata;
  alt: Localized;
  caption?: Localized;
};

export type ProjectContent = {
  id: string;
  navigation: "internal" | "external" | "listing";
  category: Localized;
  description?: Localized;
  detail?: Localized;
  collaboration?: Localized;
  cover?: Artwork;
  gallery?: Artwork[];
  technologies?: string[];
  tools?: string[];
  materials?: string[];
  updates?: {
    date: string;
    title: Localized;
    description: Localized;
    images?: Artwork[];
  }[];
  publicRepository?: `https://${string}`;
  publicApp?: `https://${string}`;
  related?: string[]; // IDs in the same collection
  featured: boolean;
  published: boolean;
  order: number;
};
