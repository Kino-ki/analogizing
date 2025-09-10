"use client";

import menuburger from "@/public/images/icons/navburger.svg";
import cross from "@/public/images/icons/mobilemenucross.svg";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

type MenuItem = {
  href: string;
  content: string;
};

type MobileMenuProps = {
  bgimage: string;
  menuItems: MenuItem[];
};

export default function MobileMenu({ bgimage, menuItems }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const pathname = usePathname();
  const openMenu = () => {
    setIsOpen(true);
  };
  const closeMenu = () => {
    setIsOpen(false);
  };
  return (
    <div>
      <section
        className={`${!pathname.includes("/home") && "bg-lightgrey"} w-full h-12 flex flex-col justify-center `}
      >
        <div className="flex justify-end px-1" onClick={openMenu}>
          <Image src={menuburger} width={100} height={100} alt="burger icon" />
        </div>
      </section>
      {isOpen && (
        <section
          className=" w-screen h-screen fixed inset-0 bg-cover "
          style={{ backgroundImage: `url(${bgimage})` }}
        >
          <div className="bg-lightgrey/30 md:bg-lightgrey/20 w-full h-full flex flex-col gap-10 md:gap-16">
            <div onClick={closeMenu} className="flex justify-end p-5">
              <Image src={cross} width={50} height={50} alt="cross" />
            </div>
            <div className=" w-full md:h-full px-2 ">
              <ul className="  flex flex-col justify-start md:h-full  gap-4 md:gap-6  ">
                {menuItems.map((item, i) => (
                  <li
                    className="bg-lightgrey py-6 md:py-10 shadow-2xl shadow-darkgrey "
                    key={i}
                  >
                    <a className="flex justify-center  " href={item.href}>
                      <p className="text-6xl">{item.content}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
