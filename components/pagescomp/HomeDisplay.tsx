"use client";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import { useEffect, useState } from "react";
import Image from "next/image";
import lineimg from "@/public/images/line.svg";
import cubeimg from "@/public/images/cube.svg";
import rectangleimg from "@/public/images/rectangle.svg";
import { HomeTypes } from "@/types/homemenuTypes";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

type HomeDisplayProps = {
  homeData: HomeTypes;
  txt: string[];
  img: string[];
  obj: string[];
};

export default function HomeDisplay({
  homeData,
  txt,
  img,
  obj,
}: HomeDisplayProps) {
  const { h1, name, email, desktophomebg, mobilehomebg } = homeData;
  const [ishovered, setIsHovered] = useState<string>("");
  console.log(ishovered);

  useEffect(() => {
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });
  }, []);
  const handleMouse = (e: string) => {
    setIsHovered(e);
  };

  return (
    <div className="flex flex-col ">
      {/* ----------------------------------------------Landing -------------------------------------- */}
      <section
        className="h-[100svh] w-[100svw] flex flex-col justify-end bg-cover lg:bg-contain bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${desktophomebg})` }}
      >
        <div className="h-full w-full bg-lightgrey/10 flex lg:flex-col lg:justify-end ">
          <div className="flex lg:flex-row flex-col w-full justify-between py-20 lg:px-10 font-urbanist pb-[3rem] ">
            <div className=" flex flex-col w-full gap-8 justify-center">
              <h1 className="flex justify-center lg:justify-start md:text-8xl  text-7xl pt-1 pb-3 md:pb-4 lg:py-0 bg-lightgrey lg:bg-transparent">
                {" "}
                {h1}{" "}
              </h1>
              <h2 className="text-xl md:text-2xl lg:text-4xl lg:px-10 py-2 lg:py-0 bg-lightgrey lg:bg-transparent w-[45%] md:w-[35%] lg:w-full flex ">
                <span className="lg:hidden w-[20%] h-[1px] my-auto bg-black "></span>{" "}
                {name}
              </h2>
            </div>
            <h3 className="text-darkgrey flex flex-col justify-end lg:text-4xl lg:px-10">
              {email}
            </h3>
          </div>
        </div>
      </section>
      <section className="h-[100vh] flex flex-col lg:flex-row overflow-hidden ">
        {/* ------------------------------------------------TXT ---------------------------------------------- */}
        <a
          id="txt"
          href="/gallery/1D"
          className="  lg:w-1/3 lg:h-full h-1/3 flex flex-col lg:justify-between items-center py-10 overflow-hidden"
          data-speed="0.7"
          onMouseEnter={() => handleMouse("txt")}
          onMouseLeave={() => handleMouse("")}
        >
          <div
            className={`flex gap-20 animate-marquee ${ishovered === "txt" ? "opacity-90 delay-150 transition-opacity ease-in-out" : "opacity-50"}`}
          >
            {txt
              .concat(txt)
              .concat(txt)
              .map((t, i) => (
                <p key={i}>{t} </p>
              ))}
          </div>
          <div className="rotate-90 lg:rotate-0 ">
            <Image src={lineimg} alt="line" width={3} />
          </div>
          <div
            className={` hidden lg:flex gap-20  animate-marquee ${ishovered === "txt" ? "opacity-90 delay-150 transition-opacity ease-in-out" : "opacity-0"}`}
          >
            {txt
              .concat(txt)
              .concat(txt)
              .map((t, i) => (
                <p key={i}>{t} </p>
              ))}
          </div>
        </a>
        {/* ------------------------------------------------IMG ---------------------------------------------- */}
        <a
          href="/gallery/2D"
          data-speed="0.8"
          className="flex flex-col justify-between items-center border-y lg:border-x border-linegrey lg:w-1/3 lg:h-full h-1/3 py-10 overflow-hidden"
          onMouseEnter={() => handleMouse("img")}
          onMouseLeave={() => handleMouse("")}
        >
          <div
            className={`flex gap-20  animate-marquee ${ishovered === "img" ? "opacity-90 delay-150 transition-opacity ease-in-out" : "opacity-50"}`}
          >
            {img
              .concat(img)
              .concat(img)
              .map((t, i) => (
                <p key={i}>{t} </p>
              ))}
          </div>
          <div className="bg-red-100 w-1/2 lg:h-full  ">
            <Image
              src={rectangleimg}
              alt="rectangle"
              width={100}
              className="object-contain "
            />
          </div>
          <div
            className={` hidden lg:flex gap-20 animate-marquee ${ishovered === "img" ? "opacity-90 delay-150 transition-opacity ease-in-out" : "opacity-0"}`}
          >
            {img
              .concat(img)
              .concat(img)
              .map((t, i) => (
                <p key={i}>{t} </p>
              ))}
          </div>
        </a>
        {/* ------------------------------------------------OBJ ---------------------------------------------- */}
        <a
          data-speed="0.9"
          href="/gallery/3D"
          className="  flex flex-col justify-between items-center lg:w-1/3 lg:h-full h-1/3 py-10 overflow-hidden "
          onMouseEnter={() => handleMouse("obj")}
          onMouseLeave={() => handleMouse("")}
        >
          <div
            className={`flex gap-20 animate-marquee ${ishovered === "obj" ? "opacity-90 delay-150 transition-opacity ease-in-out" : "opacity-0"}`}
          >
            {obj
              .concat(obj)
              .concat(obj)
              .map((t, i) => (
                <p key={i}>{t} </p>
              ))}
          </div>
          <div className="w-1/2">
            <Image src={cubeimg} alt="cube" width={100} />
          </div>
          <div
            className={` hidden lg:flex gap-20 animate-marquee ${ishovered === "obj" ? "opacity-90 delay-150 transition-opacity ease-in-out" : "opacity-0"}`}
          >
            {obj
              .concat(obj)
              .concat(obj)
              .map((t, i) => (
                <p key={i}>{t} </p>
              ))}
          </div>
        </a>
      </section>
    </div>
  );
}
