"use client";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import { useEffect } from "react";
import Image from "next/image";
import lineimg from "@/public/images/line.svg";
import cubeimg from "@/public/images/cube.svg";
import rectangleimg from "@/public/images/rectangle.svg";
import { HomeTypes } from "@/types/homemenuTypes";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

type HomeDisplayProps = {
  homeData: HomeTypes;
};

export default function HomeDisplay({ homeData }: HomeDisplayProps) {
  console.log(homeData);

  const { h1, name, email, homebg } = homeData;

  useEffect(() => {
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });
  }, []);

  return (
    <div className="flex flex-col">
      <section
        className="h-[100vh] flex flex-col justify-end  w-full  bg-contain bg-center bg-no-repeat "
        style={{ backgroundImage: `url(${homebg})` }}
      >
        <div
          className="flex justify-between px-10 font-urbanist pb-[3rem] "
          //   data-speed="0.9"
        >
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
        <a
          href="/gallery/1D"
          className="h-full  w-1/3 flex flex-col justify-center items-center"
          data-speed="0.7"
        >
          <Image src={lineimg} alt="line" width={4} />
        </a>
        <div className="h-full flex flex-col justify-center items-center border-x border-linegrey w-1/3">
          <a href="/gallery/2D" data-speed="0.8">
            <Image src={rectangleimg} alt="rectangle" width={300} />
          </a>
        </div>
        <div className="h-full flex flex-col justify-center items-center w-1/3">
          <a data-speed="0.9" href="/gallery/3D">
            <Image src={cubeimg} alt="cube" width={300} />
          </a>
        </div>
      </section>
    </div>
  );
}
