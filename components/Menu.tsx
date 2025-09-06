import { getmenu } from "@/sanity/utils/gethomemenu";
import DesktopMenu from "./MenuDesktop";
import { MenuTypes } from "@/types/homemenuTypes";

export default async function Menu() {
  const bgimage: MenuTypes[] = await getmenu();
  return (
    <div>
      <div>
        <DesktopMenu bgimage={bgimage[0]} />
      </div>
    </div>
  );
}
