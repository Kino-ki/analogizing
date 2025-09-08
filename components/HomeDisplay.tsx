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
  const { h1, name, email, homebg } = homeData;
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
    <div className="flex flex-col">
      <section
        className="h-[100vh] flex flex-col justify-end  w-full bg-cover md:bg-contain bg-center bg-no-repeat "
        style={{ backgroundImage: `url(${homebg})` }}
      >
        <div className="flex justify-between px-10 font-urbanist pb-[3rem] ">
          <div className=" flex flex-col gap-8 justify-center ">
            <h1 className="text-8xl"> {h1} </h1>
            <h2 className="text-4xl px-10"> {name}</h2>
          </div>
          <h3 className="text-darkgrey flex flex-col justify-end text-4xl px-10">
            {email}
          </h3>
        </div>
      </section>
      <section className="h-[100vh] flex overflow-hidden">
        {/* ------------------------------------------------TXT ---------------------------------------------- */}
        <a
          id="txt"
          href="/gallery/1D"
          className="h-full  w-1/3 flex flex-col justify-between items-center py-10 overflow-hidden"
          data-speed="0.7"
          onMouseEnter={() => handleMouse("txt")}
          onMouseLeave={() => handleMouse("")}
        >
          <div
            className={`flex gap-20 animate-marquee ${ishovered === "txt" ? "opacity-90 delay-150 transition-opacity ease-in-out" : "opacity-0"}`}
          >
            {txt
              .concat(txt)
              .concat(txt)
              .map((t, i) => (
                <p key={i}>{t} </p>
              ))}
          </div>
          <Image src={lineimg} alt="line" width={4} />
          <div
            className={`flex gap-20 animate-marquee ${ishovered === "txt" ? "opacity-90 delay-150 transition-opacity ease-in-out" : "opacity-0"}`}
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
          className="h-full flex flex-col justify-between items-center border-x border-linegrey w-1/3 py-10 overflow-hidden"
          onMouseEnter={() => handleMouse("img")}
          onMouseLeave={() => handleMouse("")}
        >
          <div
            className={`flex gap-20 animate-marquee ${ishovered === "img" ? "opacity-90 delay-150 transition-opacity ease-in-out" : "opacity-0"}`}
          >
            {img
              .concat(img)
              .concat(img)
              .map((t, i) => (
                <p key={i}>{t} </p>
              ))}
          </div>
          <Image src={rectangleimg} alt="rectangle" width={300} />
          <div
            className={`flex gap-20 animate-marquee ${ishovered === "img" ? "opacity-90 delay-150 transition-opacity ease-in-out" : "opacity-0"}`}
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
          className=" h-full flex flex-col justify-between items-center w-1/3 py-10 overflow-hidden "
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
          <Image src={cubeimg} alt="cube" width={300} />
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
        </a>
      </section>
    </div>
  );
}
