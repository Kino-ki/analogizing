import { groq } from "next-sanity";
import { client } from "../client";
import { HomeTypes, MenuTypes } from "@/types/homemenuTypes";

const options = { next: { revalidate: 30 } };

export async function gethome(): Promise<HomeTypes[]> {
  const res = await client.fetch(
    groq`*[_type == "home"] {
    _id,
    "desktophomebg" : desktophomebg.asset -> url ,
    "mobilehomebg" : mobilehomebg.asset -> url ,
    h1,
    name,
    email,
        }`,
    {},
    options
  );
  return res;
}

export async function getmenu(): Promise<MenuTypes[]> {
  const res = await client.fetch(
    groq`*[_type == "home"] {
   _id,
  "desktopmenuimage": desktopmenuimage.asset -> url ,
  "mobilemenuimage": mobilemenuimage.asset -> url ,
        }`,
    {},
    options
  );
  return res;
}

export async function homelastupdate() {
  const res = await client.fetch(
    groq`*[_type == "home"]  {
        _updatedAt,
      } `,
    {},
    options
  );

  return res[0];
}
