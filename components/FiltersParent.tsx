import FiltersDisplay from "./FiltersDisplay";
import {
  getimgfilters,
  getobjfilters,
  gettxtfilters,
} from "@/sanity/utils/getfilters";

type FiltersParentProps = {
  setSelectedFilter: React.Dispatch<React.SetStateAction<string>>;
};

export default async function FiltersParent({
  setSelectedFilter,
}: FiltersParentProps) {
  const txt: string[] = await gettxtfilters();
  const txtfilters: string[] = [...txt, "txt"];
  const img: string[] = await getimgfilters();
  const imgfilters: string[] = [...img, "img"];

  const obj: string[] = await getobjfilters();
  const objfilters: string[] = [...obj, "obj"];

  console.log(txtfilters);

  return (
    <div>
      <FiltersDisplay
        filters={{ txt: txtfilters, img: imgfilters, obj: objfilters }}
        setSelectedFilter={setSelectedFilter}
      />
    </div>
  );
}
