import { PortableTextBlock } from "next-sanity";

export type BioTypes = {
  _id: string;
  firstImage: string;
  firstTextfr: PortableTextBlock[];
  firstTexteng: PortableTextBlock[];
  secondImage: string;
  secondTextfr: PortableTextBlock[];
  secondTexteng: PortableTextBlock[];
  optionalTextfr: PortableTextBlock[];
  optionalTexteng: PortableTextBlock[];
  email: string;
};
