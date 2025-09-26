import { biolastupdate } from "@/sanity/utils/getbio";
import { homelastupdate } from "@/sanity/utils/gethomemenu";
import { imglastupdate } from "@/sanity/utils/getimages";
import { objlastupdate } from "@/sanity/utils/getobjects";
import { txtlastupdate } from "@/sanity/utils/gettext";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://analogizing.art";

  const bioLatest = await biolastupdate();
  const homeLatest = await homelastupdate();
  const txtLatest = await txtlastupdate();
  const imgLatest = await imglastupdate();
  const objLatest = await objlastupdate();

  return [
    {
      url: baseUrl,
      lastModified: homeLatest?._updatedAt
        ? new Date(homeLatest._updatedAt)
        : new Date(),

      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/biography`,
      lastModified: bioLatest?._updatedAt
        ? new Date(bioLatest._updatedAt)
        : new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/gallery/1D`,
      lastModified: txtLatest?._updatedAt
        ? new Date(txtLatest._updatedAt)
        : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery/2D`,
      lastModified: imgLatest?._updatedAt
        ? new Date(imgLatest._updatedAt)
        : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery/3D`,
      lastModified: objLatest?._updatedAt
        ? new Date(objLatest._updatedAt)
        : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/works/1D`,
      lastModified: txtLatest?._updatedAt
        ? new Date(txtLatest._updatedAt)
        : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/works/2D`,
      lastModified: imgLatest?._updatedAt
        ? new Date(imgLatest._updatedAt)
        : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/works/3D`,
      lastModified: objLatest?._updatedAt
        ? new Date(objLatest._updatedAt)
        : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
