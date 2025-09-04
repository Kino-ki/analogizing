import TxtDetailsDisplay from "@/components/txt/TxtDetailsDisplay";
import { gettextdetails } from "@/sanity/utils/gettext";
import { ProjectBySlug } from "@/types/projectTypes";

export default async function TxtWorksList() {
  const worksData: ProjectBySlug[] = await gettextdetails();
  console.log("worksData", worksData);

  return (
    <div>
      <TxtDetailsDisplay data={worksData} />
    </div>
  );
}
