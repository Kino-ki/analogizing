import { groq } from "next-sanity";
import { ProjectBySlug, ProjectTypes } from "@/types/projectTypes";
import { client } from "../client";

const options = { next: { revalidate: 30 } };

// GET ALL

export async function getobjects(): Promise<ProjectTypes[]> {
  const res = await client.fetch(
    groq`*[_type == "3d"] {
  // _id,
  // _createdAt
  title,
  "slug"  : slug.current,
  displayTitle,
  creationDate,
  categories,
  "thumbnailImage" : thumbnailImageImage.asset -> url,
  shortDescription,
        }`,
    {},
    options
  );
  return res;
}

// GET BY SLUG

export async function getobjectsbyslug(slug: string): Promise<ProjectBySlug> {
  const res = await client.fetch(
    groq`*[_type == "3d" && slug.current == $slug[0] ] {
  // _id,
  // _createdAt
  title,
  "slug"  : slug.current,
  displayTitle,
  creationDate,
  categories,
  "projectImage" : projectImage.asset -> url,
  longDescription,
  credits,
        }`,
    { slug },
    options
  );

  return res;
}
