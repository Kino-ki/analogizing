"use client";

import Image, { StaticImageData } from "next/image";
import MarqueeRow from "./MarqueeRow";
import { useEffect, useState } from "react";

type HomeItemProps = {
  href: string;
  hoverKey: string;
  textArr: string[];
  imageSrc: StaticImageData;
  //   imagewidth: number;
  divClass?: string;
  imageClass?: string;
  imagedivClass?: string;
  //   speed: string;
  hovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
};

export default function HomeItem({
  href,
  hoverKey,
  textArr,
  imageSrc,
  //   imagewidth,
  divClass,
  imagedivClass,
  //   speed,
  hovered,
  onMouseEnter,
  onMouseLeave,
}: HomeItemProps) {
  const [isDesktop, setIsDesktop] = useState(false);
  console.log(isDesktop);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);
  return (
    <a
      href={href}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`flex flex-col justify-end  lg:justify-between items-center lg:w-1/3  lg:h-full h-1/3 lg:py-10  overflow-hidden ${divClass} `}
    >
      <MarqueeRow textArr={textArr} hovered={hovered} />
      <div
        // {...(isDesktop ? { "data-speed": speed } : {})}
        className={`relative  bg-red-300  ${imagedivClass ? imagedivClass : "w-[40%]  md:w-1/3 lg:w-1/2 h-4/5"}`}
      >
        <Image
          src={imageSrc}
          alt={hoverKey}
          fill
          className="object-contain object-bottom-left  lg:object-center"
        />
      </div>
      <div className="hidden lg:flex">
        <MarqueeRow textArr={textArr} hovered={hovered} />
      </div>
    </a>
  );
}
