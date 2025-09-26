"use client";

import menuburger from "@/public/images/icons/navburger.svg";
import cross from "@/public/images/icons/cross.svg";
import Image from "next/image";
import { useEffect, useState } from "react";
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
      <section
        className={`${!pathname.includes("/home") && "bg-lightgrey"} w-full h-16 flex flex-col justify-center  `}
      >
        <div
          className={`flex ${pathname.includes("/biography") || pathname.includes("/gallery") ? "justify-between " : "justify-end"}  px-1`}
        >
          {(pathname.includes("/biography") ||
            pathname.includes("/gallery")) && (
            <div className="text-darkgrey flex lg:hidden items-center pt-4 md:text-xl">
              <span className="w-[2.5rem] md:w-[3rem] h-[1px] bg-darkgrey"></span>
              {pathname.includes("/biography")
                ? "bio"
                : pathname.includes("/gallery")
                  ? "galerie"
                  : ""}
            </div>
          )}
          <button
            type="button"
            onClick={openMenu}
            className="flex flex-col justify-end w-24 h-10 md:w-32  items-end relative cursor-pointer"
          >
            <Image src={menuburger} fill alt="burger icon" />
          </button>
        </div>
      </section>
      {isOpen && (
        <section className=" w-screen min-h-screen inset-0 z-50 fixed overflow-y-auto">
          <div className=" w-full h-full relative ">
            <Image
              src={bgimage}
              alt="menu background"
              fill
              priority
              fetchPriority="high"
              className=" object-cover -z-10 "
            />
            <div className="bg-darkgrey/30  w-full z-10 flex flex-col gap-6 md:gap-16">
              <button
                type="button"
                onClick={closeMenu}
                className="flex justify-end pr-5"
              >
                <Image
                  src={cross}
                  width={60}
                  height={60}
                  alt="cross"
                  className="opacity-90"
                />
              </button>
              <div className=" w-full md:h-full px-2 md:px-6 ">
                <ul className="  flex flex-col justify-start md:h-full  gap-4 md:gap-6  ">
                  {menuItems.map((item, i) => (
                    <li
                      className="bg-lightgrey focus:bg-darkgrey transition-colors ease-in-out py-6 md:py-8 shadow-2xl shadow-darkgrey "
                      key={i}
                    >
                      <a className="flex justify-center  " href={item.href}>
                        <p className="text-darkgrey font-urbanist uppercase tracking-wider font-semibold  text-6xl md:text-8xl">
                          {item.content}
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
