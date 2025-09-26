import { groq } from "next-sanity";
import { BioTypes } from "@/types/bioTypes";
import { client } from "../client";

const options = { next: { revalidate: 30 } };
export async function getbio(): Promise<BioTypes[]> {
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

export async function biolastupdate () {
  const res = await client.fetch(
    groq`*[_type == "biography"]  {
      _updatedAt,
    } `,
    {},
    options
  );
  return res[0];
}

