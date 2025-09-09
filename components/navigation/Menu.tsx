import { getmenu } from "@/sanity/utils/gethomemenu";
import DesktopMenu from "./MenuDesktop";
import { MenuTypes } from "@/types/homemenuTypes";
import MobileMenu from "./MenuMobile";

export default async function Menu() {
  const bgimage: MenuTypes[] = await getmenu();
  const { desktopmenuimage, mobilemenuimage } = bgimage[0];

  return (
    <div>
      <div className="hidden md:flex ">
        <DesktopMenu bgimage={desktopmenuimage} />
      </div>
      <div className="md:hidden">
        <MobileMenu bgimage={mobilemenuimage} />
      </div>
    </div>
  );
}
