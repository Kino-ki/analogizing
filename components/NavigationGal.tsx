"use client";
import Image from "next/image";
import line from "@/public/images/icons/line.svg";
import rectangle from "@/public/images/icons/rectangle.svg";
import cube from "@/public/images/icons/cube.svg";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function NavigationGal() {
  const pathname = usePathname();
  return (
    <div>
      {pathname.includes("works") && (
        <div className="border border-l-0 border-black flex w-[16.0625rem] h-[3.5rem] bg-[#E0E0E0] shadow-sm">
          <div className="w-[35%]  "></div>
          <div className="flex w-[60%] justify-around items-center">
            <a href="/gallery/3D">
              <div className="w-11 h-11 relative  ">
                <Image
                  src={cube}
                  fill
                  alt="cube icon"
                  className="object-contain hover:scale-95 transition-all ease-out duration-75"
                />
              </div>
            </a>
            <a href="/gallery/1D">
              <div className="w-11 h-11 relative ">
                <Image
                  src={line}
                  fill
                  alt="line icon"
                  className="object-contain hover:scale-95 transition-all ease-out duration-75"
                />
              </div>
            </a>
            <a href="/gallery/2D">
              <div className="w-10 h-10 relative  ">
                <Image
                  src={rectangle}
                  fill
                  alt="rectangle icon"
                  className="object-contain hover:scale-95 transition-all ease-out duration-75"
                />
              </div>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
