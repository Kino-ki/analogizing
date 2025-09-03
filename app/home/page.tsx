"use client";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import lineimg from "@/public/images/line.svg";
import cubeimg from "@/public/images/cube.svg";
import rectangleimg from "@/public/images/rectangle.svg";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function HomePgae() {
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
      <section className="h-[100vh] flex flex-col justify-end  w-full bg-[url(/images/bghome.svg)] bg-contain bg-center bg-no-repeat ">
        <div className="flex justify-between px-10 font-urbanist">
          <div className=" flex flex-col gap-8 justify-center pb-[5rem] ">
            <h1 className="text-8xl">Analogizing</h1>
            <h2 className="text-4xl px-10"> Loïs Crémier</h2>
          </div>
          <h3 className="text-darkgrey flex flex-col justify-center text-4xl px-10">
            analogizing@gmail.com
          </h3>
        </div>
      </section>
      <section className="h-[100vh] flex">
        <Link
          href="/gallery/1D"
          className="h-full  w-1/3 flex flex-col justify-center items-center"
        >
          <Image src={lineimg} alt="line" width={4} />
        </Link>
        <div className="h-full flex flex-col justify-center items-center border-x border-linegrey w-1/3">
          <Link href="/gallery/2D">
            <Image src={rectangleimg} alt="rectangle" width={300} />
          </Link>
        </div>
        <div className="h-full flex flex-col justify-center items-center w-1/3">
          <Link href="/gallery/3D">
            <Image src={cubeimg} alt="cube" width={300} />
          </Link>
        </div>
      </section>
    </div>
  );
}
