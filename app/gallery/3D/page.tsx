import GalleryLayout from "@/components/pagescomp/GalleryLayout";
import { getobjfilters } from "@/sanity/utils/getfilters";
import { getobjects } from "@/sanity/utils/getobjects";
import { ProjectTypes } from "@/types/projectTypes";

export default async function TxtGalleryLayout() {
  const galleryData: ProjectTypes[] = await getobjects();

  const obj: string[] = await getobjfilters();
  const objfilters: string[] = [...obj, "obj"];

  return (
    <div>
      <h1 className="text-lightgrey h-1">gallery</h1>

      <GalleryLayout
        categories={objfilters}
        galleryData={galleryData}
        galleryType="3D"
      />
    </div>
  );
}
