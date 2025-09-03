import { groq } from "next-sanity";
import { BioTypes } from "@/types/bioTypes";
import { client } from "../client";

export async function getbio(): Promise<BioTypes[]> {
  const options = { next: { revalidate: 30 } };

  const res = await client.fetch(
    groq`*[_type == "bio"] {
  // _id,
  // _createdAt,
  title,
  "firstImage" : firstImage.asset -> url,
  firstText,
  "secondImage" : secondImage.asset -> url,
  secondText,
  optionalText,
  email,
        }`,
    {},
    options
  );
  return res;
}
