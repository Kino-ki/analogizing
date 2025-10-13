import { PortableTextBlock } from "next-sanity";

export type ProjectTypes = {
  _id: string;
  _createdAt: Date;
  order: number;
  title: string;
  slug: string;
  displayTitle: boolean;
  creationDate: string;
  categories: string;
  thumbnailImage: string;
  shortDescription: PortableTextBlock[];
};

export type ProjectBySlug = {
  _id: string;
  _createdAt: Date;
  order: number;
  title: string;
  slug: string;
  displayTitle: boolean;
  creationDate: string;
  categories: string;
  projectImage: string;
  longDescription: PortableTextBlock[];
  credits: PortableTextBlock[];
};
