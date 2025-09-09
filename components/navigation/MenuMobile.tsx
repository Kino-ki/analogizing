"use client";

import menuburger from "@/public/images/icons/navburger.svg";
import Image from "next/image";
import { useState } from "react";

type MobileMenuProps = {
  bgimage: string;
};

export default function MobileMenu({ bgimage }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const openMenu = () => {
    setIsOpen(true);
  };
  const closeMenu = () => {
    setIsOpen(false);
  };
  return (
    <div>
      <section>
        <div onClick={openMenu}>
          <Image src={menuburger} width={128} height={100} alt="burger icon" />
        </div>
      </section>
      {isOpen && (
        <section
          className=" w-screen h-screen fixed inset-0 z-50 flex"
          style={{ backgroundImage: `url(${bgimage})` }}
        ></section>
      )}
    </div>
  );
}
