import TxtDisplay from "@/components/txt/TxtGalleryDisplay";
import { gettexts } from "@/sanity/utils/gettext";
import { ProjectTypes } from "@/types/projectTypes";

export default async function TxtPGallery() {
  const galleryData: ProjectTypes[] = await gettexts();

  return (
    <div>
      <TxtDisplay galleryData={galleryData} />
    </div>
  );
}
