import BioPage from "@/components/pagescomp/BioPage";
import { getbio } from "@/sanity/utils/getbio";
import { BioTypes } from "@/types/bioTypes";

export default async function Bio() {
  const bioData: BioTypes[] = await getbio();

  return (
    <div>
      <BioPage bioData={bioData[0]} />
    </div>
  );
}
