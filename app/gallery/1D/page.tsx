import TxtDisplay from "@/components/txt/TxtGalleryDisplay";
import { gettexts } from "@/sanity/utils/gettext";
import { ProjectTypes } from "@/types/projectTypes";

export default async function TxtGallery() {
  const galleryData: ProjectTypes[] = await gettexts();
        const txt = await gettxtfilters();
  

  return (
    <div>
      <TxtDisplay galleryData={galleryData} />
    </div>
  );
}
