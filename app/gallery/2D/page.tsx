import ImgDisplay from "@/components/ImgDisplay";
import { getimages } from "@/sanity/utils/getimages";
import { ProjectTypes } from "@/types/projectTypes";

export default async function ImgGallery() {
  const galleryData: ProjectTypes[] = await getimages();
  console.log("galleryData", galleryData);

  return (
    <div>
      <ImgDisplay galleryData={galleryData} />
    </div>
  );
}
