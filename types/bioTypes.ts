import { PortableTextBlock } from "next-sanity";

export type BioTypes = {
  _id: string;
  _createdAt: Date;
  title: string;
  firstImage: string;
  firstText: PortableTextBlock[];
  secondImage: string;
  secondText: PortableTextBlock[];
  optionalText: PortableTextBlock[];
  email: string;
};
