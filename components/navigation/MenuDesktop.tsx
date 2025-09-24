"use client";

import cross from "@/public/images/icons/cross.svg";
import menuburger from "@/public/images/icons/navburger.svg";
import Image from "next/image";
import { useEffect, useState } from "react";

type MenuItem = {
  href: string;
  content: string;
};
type DesktopMenuProps = {
  bgimage: string;
  menuItems: MenuItem[];
};

export default function DesktopMenu({ bgimage, menuItems }: DesktopMenuProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const openMenu = () => {
    setIsOpen(true);
  };
  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => document.body.classList.remove("overflow-hidden");
  }, [isOpen]);
  return (
    <div className="relative">
      <section>
        <div onClick={openMenu}>
          <Image src={menuburger} width={128} height={100} alt="burger icon" />
        </div>
      </section>
      {isOpen && (
        <section className=" w-screen h-screen fixed inset-0 z-50 flex justify-between backdrop-blur-lg overflow-y-auto ">
          <div className="bg-lightgrey flex flex-col  w-[90%] h-[95%]  ">
            <div className=" h-screen w-1/2 absolute right-0 bottom-0  ">
              <Image
                src={bgimage}
                alt="background menu image"
                fill
                priority
                fetchPriority="high"
                className="   object-contain xl:object-cover 2xl:object-bottom-right lg:object-cover "
              />{" "}
            </div>
            <div
              id="filter"
              className=" bg-lightgrey/30 w-[95svw] inset-0 flex font-urbanist text-7xl z-10   absolute "
            >
              <div className="   pl-5 w-full h-full  flex flex-col ">
                <ul className="flex flex-col justify-between w-[58%] pt-16 gap-10">
                  {menuItems.map((item, i) => (
                    <li
                      key={i}
                      className="border-b border-darkgrey/50  hover:border-black/50 pb-5 transition-colors"
                    >
                      <a className="  " href={item.href}>
                        {" "}
                        <p className=" transition-colors text-darkgrey hover:text-black uppercase tracking-wider  px-40 ">
                          {item.content}{" "}
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="w-[58%]">
                  <h3 className="font-urbanist text-end font-extralight text-[#191919] lg:text-4xl xl:text-6xl px-10 ">
                    Analogizing
                  </h3>
                </div>
              </div>
            </div>
          </div>
          <div
            className="flex flex-col  items-center justify-start pr-10 z-50 "
            onClick={closeMenu}
          >
            <Image src={cross} alt="cross" width={100} height={100} />
          </div>
        </section>
      )}
    </div>
  );
}
