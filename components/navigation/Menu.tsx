import { getmenu } from "@/sanity/utils/gethomemenu";
import DesktopMenu from "./MenuDesktop";
import { MenuTypes } from "@/types/homemenuTypes";
import MobileMenu from "./MenuMobile";

export default async function Menu() {
  const bgimage: MenuTypes[] = await getmenu();
  const { desktopmenuimage, mobilemenuimage } = bgimage[0];

  const menuItems = [
    {
      href: "/home",
      content: "home",
    },
    {
      href: "/biography",
      content: "bio",
    },
    {
      href: "/gallery/1D",
      content: "txt",
    },
    {
      href: "/gallery/2D",
      content: "img",
    },
    {
      href: "/gallery/3D",
      content: "obj",
    },
  ];

  return (
    <div>
      <div className="hidden lg:flex ">
        <DesktopMenu menuItems={menuItems} bgimage={desktopmenuimage} />
      </div>
      <div className="lg:hidden w-screen ">
        <MobileMenu bgimage={mobilemenuimage} menuItems={menuItems} />
      </div>
    </div>
  );
}
