import { groq } from "next-sanity";
import { ProjectTypes } from "@/types/projectTypes";
import { client } from "../client";

export async function gettexts(): Promise<ProjectTypes[]> {
  const options = { next: { revalidate: 30 } };

  const res = await client.fetch(
    groq`*[_type == "3d"] {
  _id,
  _createdAt
  title,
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
