import WorksDetailsDisplay from "@/components/pagescomp/WorksDetailsDisplay";
import { getimagedetails } from "@/sanity/utils/getimages";
import { ProjectBySlug } from "@/types/projectTypes";

export default async function TxtWorksList() {
  const worksData: ProjectBySlug[] = await getimagedetails();

  return (
    <div>
      <WorksDetailsDisplay data={worksData} />
    </div>
  );
}
