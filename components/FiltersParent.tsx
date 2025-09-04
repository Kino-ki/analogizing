import FiltersDisplay from "./FiltersDisplay";
import {
  getimgfilters,
  getobjfilters,
  gettxtfilters,
} from "@/sanity/utils/getfilters";

export default async function FiltersParent() {
  const txtfilters: string[] = await gettxtfilters();
  const imgfilters: string[] = await getimgfilters();
  const objfilters: string[] = await getobjfilters();

  return (
    <div>
      <FiltersDisplay
        filters={{ txt: txtfilters, img: imgfilters, obj: objfilters }}
      />
    </div>
  );
}
