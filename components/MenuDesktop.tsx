"use client";

import cross from "@/public/images/icons/cross.svg";
import menuburger from "@/public/images/icons/navburger.svg";
import Image from "next/image";
import { useState } from "react";

export default function MenuDesktop() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  console.log(isOpen);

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
          <div className="bg-[url(/images/bgmenu.svg)] flex flex-col bg-cover w-[90%] h-[95%]  bg-no-repeat relative  ">
            <div className=" bg-[url(/images/bgcollagemenu.svg)] bg-contain w-screen h-screen bg-no-repeat bg-bottom-right  absolute "></div>
            <div
              id="filter"
              className=" bg-lightgrey/30 bg-contain inset-0 bg-no-repeat bg-bottom-right flex font-urbanist text-7xl   absolute "
            >
              <div className="   pl-5 w-full h-full  flex flex-col ">
                <ul className="flex flex-col justify-between gap-10 w-[60%] pt-5  ">
                  <li className=" py-6 px-32 border-b border-darkgrey/50">
                    <a
                      className="hover:text-darkgrey transition-all hover:pl-1 ease-in-out duration-300 p-5"
                      href="/home"
                    >
                      HOME
                    </a>{" "}
                  </li>
                  <li className=" border-b py-6 border-darkgrey/50 px-32 mr-40">
                    <a
                      className="hover:text-darkgrey transition-all hover:pl-1 ease-in-out duration-300 p-5"
                      href="/bio"
                    >
                      BIO
                    </a>
                  </li>
                  <li className=" border-b border-darkgrey/50 py-6 px-32 mr-60">
                    <a
                      className="hover:text-darkgrey transition-all hover:pl-1 ease-in-out duration-300 p-5"
                      href="/gallery/1D"
                    >
                      TXT
                    </a>
                  </li>
                  <li className=" border-b py-6 border-darkgrey/50 px-32 mr-40">
                    <a
                      className="hover:text-darkgrey transition-all hover:pl-1 ease-in-out duration-300 p-5"
                      href="/gallery/2D"
                    >
                      IMG
                    </a>
                  </li>
                  <li className=" py-6 px-32 border-b border-darkgrey/50">
                    <a
                      className="hover:text-darkgrey transition-all hover:pl-1 ease-in-out duration-300 p-5"
                      href="/gallery/3D"
                    >
                      OBJ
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
