"use client";
import Image from "next/image";
import line from "@/public/images/icons/line.svg";
import rectangle from "@/public/images/icons/rectangle.svg";
import cube from "@/public/images/icons/cube.svg";
import { usePathname } from "next/navigation";

export default function NavigationGal() {
  const pathname = usePathname();
  return (
    <div className="fixed bottom-16 md:bottom-16 lg:top-8 left-0 z-10 h-fit ">
      {pathname.includes("works") && (
        <div className="border border-l-0 border-darkgrey/60 flex w-[12rem] h-[3rem] md:w-[16.0625rem] md:h-[3.5rem] bg-lightgrey lg:bg-[#E0E0E0] lg:shadow-sm">
          <div className="md:w-[35%] w-1 "></div>
          <div className="flex md:w-[60%] w-full md:justify-around justify-evenly items-center">
            <a href="/gallery/3D">
              <div className=" w-8 h-8 md:w-11 md:h-11 relative  ">
                <Image
                  src={cube}
                  fill
                  alt="cube icon"
                  className="object-contain hover:scale-95 transition-all ease-out duration-75"
                />
              </div>
            </a>
            <a href="/gallery/1D">
              <div className=" w-8 h-8 md:w-11 md:h-11 relative ">
                <Image
                  src={line}
                  fill
                  alt="line icon"
                  className="object-contain hover:scale-95 transition-all ease-out duration-75"
                />
              </div>
            </a>
            <a href="/gallery/2D">
              <div className=" w-7 h-7 md:w-10 md:h-10 relative  ">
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
