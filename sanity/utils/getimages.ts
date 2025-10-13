import { groq } from "next-sanity";
import { ProjectBySlug, ProjectTypes } from "@/types/projectTypes";
import { client } from "../client";

const options = { next: { revalidate: 30 } };

// GET ALL

export async function getimages(): Promise<ProjectTypes[]> {
  const res = await client.fetch(
    groq`*[_type == "2d"]  | order(order desc){
  _id,
  _createdAt,
  order,
  title,
  "slug"  : slug.current,
  displayTitle,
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

// GET details

export async function getimagedetails(): Promise<ProjectBySlug[]> {
  const res = await client.fetch(
    groq`*[_type == "2d"]  | order(order desc) {
  _id,
  _createdAt,
  order,
  title,
  "slug"  : slug.current,
  displayTitle,
  creationDate,
  categories,
  "projectImage" : projectImage.asset -> url,
  longDescription,
  credits,
        }`,
    {},
    options
  );

  return res;
}
// GET BY SLUG

export async function getimagebyslug(slug: string): Promise<ProjectBySlug[]> {
  const res = await client.fetch(
    groq`*[_type == "2d" && slug.current == $slug][0] {
  _id,
  _createdAt,
  title,
  "slug"  : slug.current,
  displayTitle,
  creationDate,
  categories,
  "projectImage" : projectImage.asset -> url,
  longDescription,
  credits,
        }`,
    {},
    options
  );

  return res;
}

export async function imglastupdate() {
  const res = await client.fetch(
    groq`*[_type == "2d"] | order(_updatedAt desc) {
      _updatedAt,
    } `,
    {},
    options
  );

  return res[0];
}
