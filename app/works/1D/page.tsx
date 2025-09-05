import NavigationGal from "@/components/NavigationGal";
import WorksDetailsDisplay from "@/components/WorksDetailsDisplay";
import { gettextdetails } from "@/sanity/utils/gettext";
import { ProjectBySlug } from "@/types/projectTypes";

export default async function TxtWorksList() {
  const worksData: ProjectBySlug[] = await gettextdetails();

  return (
    <div className="flex flex-col">
      <WorksDetailsDisplay data={worksData} />
    </div>
  );
}
