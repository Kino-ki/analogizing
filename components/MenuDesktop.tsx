"use client";

import cross from "@/public/images/icons/cross.svg";
import menuburger from "@/public/images/icons/navburger.svg";
import { MenuTypes } from "@/types/homemenuTypes";
import Image from "next/image";
import { useState } from "react";

type DesktopMenuProps = {
  bgimage: MenuTypes;
};

export default function DesktopMenu({ bgimage }: DesktopMenuProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { menuimage } = bgimage;

  const openMenu = () => {
    setIsOpen(true);
  };
  const closeMenu = () => {
    setIsOpen(false);
  };
  return (
    <div className="">
      <section>
        <div onClick={openMenu}>
          <Image src={menuburger} width={128} height={100} alt="burger icon" />
        </div>
      </section>
      {isOpen && (
        <section className=" w-screen h-screen fixed inset-0 z-50 flex justify-between  backdrop-blur-lg ">
          <div className="bg-lightgrey flex flex-col  w-[90%] h-[95%]  relative  ">
            <div
              className=" w-screen h-screen absolute bg-no-repeat bg-bottom-right  bg-contain "
              style={{ backgroundImage: `url(${menuimage})` }}
            >
              {" "}
            </div>
            <div
              id="filter"
              className=" bg-lightgrey/30 bg-contain inset-0 bg-no-repeat bg-bottom-right flex font-urbanist text-7xl   absolute "
            >
              <div className="   pl-5 w-full h-full  flex flex-col ">
                <ul className="flex flex-col justify-between w-[58%] pt-16 gap-10  ">
                  <li className="border-b border-darkgrey/50  hover:border-darkgrey pb-5 transition-all ease-in-out duration-300">
                    <a
                      className="transition-all hover:line-through ease-in-out duration-300 "
                      href="/home"
                    >
                      <p className="  px-32 ">HOME</p>
                    </a>{" "}
                  </li>
                  <li className="border-b border-darkgrey/50 hover:border-darkgrey transition-all ease-in-out duration-300">
                    <a
                      className="hover:line-through  transition-all ease-in-out duration-300 "
                      href="/biography"
                    >
                      <p className="  px-32 mr-40">BIO</p>
                    </a>
                  </li>
                  <li className="border-b border-darkgrey/50 hover:border-darkgrey transition-all ease-in-out duration-300">
                    <a
                      className="hover:line-through  transition-all ease-in-out duration-300 "
                      href="/gallery/1D"
                    >
                      <p className="   px-32 mr-60">TXT</p>
                    </a>
                  </li>
                  <li className="border-b border-darkgrey/50 hover:border-darkgrey transition-all ease-in-out duration-300">
                    <a
                      className="hover:line-through  transition-all ease-in-out duration-300 "
                      href="/gallery/2D"
                    >
                      <p className="  px-32 mr-40">IMG</p>
                    </a>
                  </li>
                  <li className="border-b border-darkgrey/50 hover:border-darkgrey transition-all ease-in-out duration-300">
                    <a
                      className="hover:line-through  transition-all ease-in-out duration-300 "
                      href="/gallery/3D"
                    >
                      <p className="  px-32 ">OBJ</p>
                    </a>
                  </li>
                </ul>
                <h3 className="font-urbanist mx-auto font-extralight text-darkgrey text-6xl px-10 ">
                  Analogizing
                </h3>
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
