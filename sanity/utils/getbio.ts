import { groq } from "next-sanity";
import { BioTypes } from "@/types/bioTypes";
import { client } from "../client";

export async function getbio(): Promise<BioTypes[]> {
  const options = { next: { revalidate: 30 } };

  const res = await client.fetch(
    groq`*[_type == "biography"] {
  _id,
  "firstImage" : firstImage.asset -> url,
  firstTextfr,
  firstTexteng,
  "secondImage" : secondImage.asset -> url,
  secondTextfr,
  secondTexteng,
  optionalTextfr,
  optionalTexteng,
  email,
        }`,
    {},
    options
  );

  return res;
}
