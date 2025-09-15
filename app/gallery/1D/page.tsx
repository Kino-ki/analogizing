import GalleryLayout from "@/components/pagescomp/GalleryLayout";
import { gettxtfilters } from "@/sanity/utils/getfilters";
import { gettextbyslug, gettexts } from "@/sanity/utils/gettext";
import { ProjectTypes } from "@/types/projectTypes";

export default async function TxtGalleryLayout() {
  const galleryData: ProjectTypes[] = await gettexts();
  const txt: string[] = await gettxtfilters();
  const txtfilters: string[] = [...txt, "txt"];
  // const txtslug = await gettextbyslug(slug);

  console.log(txt);

  return (
    <div>
      <h1 className="text-lightgrey h-1">gallery</h1>

      <GalleryLayout
        categories={txtfilters}
        galleryData={galleryData}
        galleryType="1D"
      />
    </div>
  );
}
