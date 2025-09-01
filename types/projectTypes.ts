import { PortableTextBlock } from "next-sanity";

export type ProjectTypes = {
  _id: string;
  _createdAt: Date;
  title: string;
  slug: string;
  displayTitle: boolean;
  creationDate: string;
  categories: string;
  thumbnailImage: string;
  shortDescription: PortableTextBlock[];
  projectImage: string;
  longDescription: PortableTextBlock[];
  credits: string;
};
