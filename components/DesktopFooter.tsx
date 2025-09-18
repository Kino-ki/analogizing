"use client";

import insta from "@/public/images/icons/instagram.png";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DesktopFooter() {
  const pathname = usePathname();
  const isHome = pathname.includes("/home");
  return (
    <div
      className={` ${!isHome ? "fixed bottom-0" : "hidden"}  w-full  border-t bg-lightgrey border-darkgrey/80 flex justify-end px-5 md:px-10 overflow-hidden`}
    >
      <div className="flex gap-3 md:gap-5 py-2">
        <p className="text-sm  lg:text-base flex flex-col justify-center">
          analogizing@gmail.com
        </p>
        <a
          href={"https://www.instagram.com/ana.logizing/"}
          target="_blank"
          rel="external"
        >
          <Image src={insta} alt="instagram logo" width={30} height={30} />
        </a>
      </div>
    </div>
  );
}
