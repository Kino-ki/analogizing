import TxtDisplay from "@/components/TxtDisplay";
import { gettexts } from "@/sanity/utils/gettext";
import { ProjectTypes } from "@/types/projectTypes";

export default async function TxtPGallery() {
  const galleryData: ProjectTypes[] = await gettexts();
  console.log("typeof galleryData", Array.isArray(galleryData));
  console.log("galleryData", galleryData);

  return (
    <div>
      <TxtDisplay galleryData={galleryData} />
    </div>
  );
}
