"use client";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import { useEffect, useLayoutEffect, useState } from "react";
import { Tooltip } from "react-tooltip";
import lineimg from "@/public/images/line.svg";
import { HomeTypes } from "@/types/homemenuTypes";
import HomeItem from "./HomeItem";
import HomeLine from "./HomeLine";
import HomeRect from "./HomeRect";
import HomeCube from "./HomeCube";
import Image from "next/image";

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
        "  w-[60%] md:w-[50%]  lg:w-[70%] h-2/3 md:h-[75%] lg:h-[39%] ",
      divClass: "pt-10",
    },
    {
      href: "/gallery/2D",
      hoverKey: "img",
      textArr: img,
      FigureComponent: HomeRect,
      imagedivClass: "w-[60%] h-[100%] lg:w-[80%] xl:w-[70%]  ",
      divClass:
        "  lg:border-x lg:border-y-0 border-y border-linegrey/30  md:pb-0 pb-10 ",
    },
    {
      href: "/gallery/3D",
      hoverKey: "obj",
      textArr: obj,
      FigureComponent: HomeCube,
      imagedivClass:
        "h-[90%] w-2/3 lg:h-[55%] xl:h-[70%] lg:w-full xl:w-full overflow-visible  ",
      divClass: "",
    },
  ];
  const [ishovered, setIsHovered] = useState<string>("");
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [display, setDisplay] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  useLayoutEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      setDisplay(true);
    };
    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      setDisplay(false);
    };
  }, []);

  useEffect(() => {
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
      smoothTouch: 0.1,
      normalizeScroll: true,
    });
  }, []);
  const handleMouse = (e: string) => {
    setIsHovered(e);
  };
  const ClipboardCopy = async () => {
    try {
      await navigator.clipboard.writeText("analogizing@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  return (
    <div className="flex flex-col ">
      {/* ----------------------------------------------Landing -------------------------------------- */}
      <section className="h-[100svh] w-[100svw] flex flex-col justify-end bg-auto lg:bg-contain bg-center bg-no-repeat  relative">
        {display && (
          <Image
            src={isMobile ? mobilehomebg : desktophomebg}
            alt="home background"
            fill
            priority
            fetchPriority="high"
            className=" object-cover lg:object-contain z-0"
          />
        )}
        <div className="h-[100svh] w-[100svw] bg-lightgrey/10 flex lg:flex-col lg:justify-end z-10">
          <div className="flex lg:flex-row flex-col w-full justify-between py-20 lg:px-6 2xl:px-10  font-urbanist pb-[3rem] ">
            <div className=" flex flex-col w-full gap-8 lg-gap-4 xl:gap-6 justify-center">
              <h1 className="flex justify-center lg:justify-start md:text-8xl  text-7xl pt-1 pb-3 md:pb-4 lg:py-0 bg-lightgrey lg:bg-transparent">
                {" "}
                {h1}{" "}
              </h1>
              <h2 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl xl:px-6 2xl:px-10 py-2 lg:py-0 bg-lightgrey lg:bg-transparent w-[45%] md:w-[35%] lg:w-full flex ">
                <span className="lg:hidden w-[20%] h-[1px] my-auto bg-black "></span>{" "}
                {name}
              </h2>
            </div>
            <div className="flex flex-col justify-end w-full items-end lg:pb-0 pb-5 md:pb-10">
              <h3
                onClick={ClipboardCopy}
                data-tooltip-id="email"
                className="flex justify-end font-light text-2xl md:text-3xl  xl:text-4xl px-2 lg:px-0 w-[75%] md:w-1/2  xl:px-6 2xl:px-10 lg:bg-transparent lg:py-0 py-2  bg-lightgrey lg:text-darkgrey h-fit hover:underline cursor-pointer"
              >
                {email}
              </h3>
            </div>
          </div>
        </div>
        <Tooltip
          id="email"
          isOpen={copied}
          content="adresse copiée"
          place="top-end"
          style={{
            backgroundColor: "#D9D9D9",
            color: "#000000",
            fontFamily: "campton",
            borderRadius: "25px",
            fontSize: "1rem",
          }}
        />
      </section>
      <section className="h-[100svh] flex flex-col lg:flex-row overflow-hidden ">
        {/* ------------------------------------------------TXT ---------------------------------------------- */}
        {items.map((item, i) => (
          <HomeItem
            key={i}
            {...item}
            hovered={ishovered === item.hoverKey}
            onPointerMove={() => handleMouse(item.hoverKey)}
            onMouseLeave={() => handleMouse("")}
          />
        ))}
      </section>
    </div>
  );
}
