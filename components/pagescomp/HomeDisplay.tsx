"use client";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import { useEffect, useState } from "react";
import lineimg from "@/public/images/line.svg";
import cubeimg from "@/public/images/cube.svg";
import rectangleimg from "@/public/images/rectangle.svg";
import { HomeTypes } from "@/types/homemenuTypes";
import HomeItem from "../HomeItem";
import HomeLine from "../HomeLine";
import HomeRect from "../HomeRect";
import HomeCube from "../HomeCube";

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

  const items = [
    {
      href: "/gallery/1D",
      hoverKey: "txt",
      textArr: txt,
      imageSrc: lineimg,
      imagewidth: 3,
      FigureComponent: HomeLine,
      imagedivClass:
        "  w-[40%] md:w-[30%] lg:w-[70%] h-2/3 md:h-[75%] lg:h-[39%]",
      imageClass: "",
      speed: "0.7",
    },
    {
      href: "/gallery/2D",
      hoverKey: "img",
      textArr: img,
      imageSrc: rectangleimg,
      imagewidth: 300,
      FigureComponent: HomeRect,
      divClass: "  lg:border-x border-linegrey/30",
      speed: "0.8",
    },
    {
      href: "/gallery/3D",
      hoverKey: "obj",
      textArr: obj,
      FigureComponent: HomeCube,
      imagedivClass: "lg:w-full ",
      divClass: "",
      speed: "0.9",
    },
  ];
  const [ishovered, setIsHovered] = useState<string>("");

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
        {items.map((item, i) => (
          <HomeItem
            key={i}
            {...item}
            hovered={ishovered === item.hoverKey}
            onMouseEnter={() => handleMouse(item.hoverKey)}
            onMouseLeave={() => handleMouse("")}
          />
        ))}
      </section>
    </div>
  );
}
