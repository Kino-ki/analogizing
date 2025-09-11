import GalleryLayout from "@/components/pagescomp/GalleryLayout";
import { getimgfilters } from "@/sanity/utils/getfilters";
import { getimages } from "@/sanity/utils/getimages";
import { ProjectTypes } from "@/types/projectTypes";

export default async function TxtGalleryLayout() {
  const galleryData: ProjectTypes[] = await getimages();
  const img: string[] = await getimgfilters();
  const imgfilters: string[] = [...img, "img"];

  return (
    <div>
      <h1 className="text-lightgrey h-1">gallery</h1>

      <GalleryLayout
        categories={imgfilters}
        galleryData={galleryData}
        galleryType="2D"
      />
    </div>
  );
}
