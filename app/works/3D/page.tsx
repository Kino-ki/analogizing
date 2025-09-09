import WorksDetailsDisplay from "@/components/pagescomp/WorksDetailsDisplay";
import { getobjectdetails } from "@/sanity/utils/getobjects";
import { ProjectBySlug } from "@/types/projectTypes";

export default async function TxtWorksList() {
  const worksData: ProjectBySlug[] = await getobjectdetails();

  return (
    <div>
      <WorksDetailsDisplay data={worksData} />
    </div>
  );
}
