import { gettexts } from "@/sanity/utils/gettext";

export default async function TxtPGallery() {
  const galleryData = await gettexts();
  console.log(galleryData);

  return <div>hello txt gallery</div>;
}
