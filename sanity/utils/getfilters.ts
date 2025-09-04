import { groq } from "next-sanity";
import { client } from "../client";

const options = { next: { revalidate: 30 } };

export async function gettxtfilters(): Promise<string[]> {
  const res: string[] = await client.fetch(
    groq`array::unique(*[_type == "1d"].categories[])[defined(@)] `,
    {},
    options
  );

  return res;
}
export async function getimgfilters(): Promise<string[]> {
  const res: string[] = await client.fetch(
    groq`array::unique(*[_type == "2d"].categories[])[defined(@)]  `,
    {},
    options
  );

  return res;
}
export async function getobjfilters(): Promise<string[]> {
  const res: string[] = await client.fetch(
    groq`array::unique(*[_type == "3d"].categories[])[defined(@)] `,
    {},
    options
  );

  return res;
}
