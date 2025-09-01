import { groq } from "next-sanity";
import { ProjectTypes } from "@/types/projectTypes";
import { client } from "../client";

export async function gettexts(): Promise<ProjectTypes[]> {
  const options = { next: { revalidate: 30 } };

  const res = await client.fetch(
    groq`*[_type == "2d"] {
  _id,
  _createdAt
  title,
  slug,
  displayTitle,
  creationDate,
  categories,
  thumbnailImage,
  shortDescription,
  projectImage,
  longDescription,
  credits,
        }`,
    {},
    options
  );
  return res;
}
