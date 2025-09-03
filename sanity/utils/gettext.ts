import { groq } from "next-sanity";
import { ProjectBySlug, ProjectTypes } from "@/types/projectTypes";
import { client } from "../client";

const options = { next: { revalidate: 30 } };
// GET ALL
export async function gettexts(): Promise<ProjectTypes[]> {
  const res = await client.fetch(
    groq`*[_type == "1d"] {

  title,
  "slug"  : slug.current,
  creationDate,
  categories,
  "thumbnailImage" : thumbnailImage.asset -> url,
  shortDescription,

        }`,
    {},
    options
  );
  return res;
}

// GET BY SLUG

export async function gettextbyslug(slug: string): Promise<ProjectBySlug> {
  const res = await client.fetch(
    groq`*[_type == "1d" && slug.current == $slug[0] ] {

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
