"use client";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import { useEffect } from "react";
import { ProjectTypes } from "@/types/projectTypes";
import { PortableText } from "next-sanity";
import Image from "next/image";

type TxtDisplayProps = {
  galleryData: ProjectTypes[];
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function TxtDisplay({ galleryData }: TxtDisplayProps) {
  useEffect(() => {
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });
  }, []);

  return (
    <div className="   w-full flex justify-center ">
      <div className=" grid grid-cols-4 gap-[3rem] w-[90%] ">
        {galleryData.map((data, i) => (
          <div key={i}>
            <Image
              src={data.thumbnailImage}
              width={300}
              height={988}
              alt="image"
            />
            <PortableText value={data.shortDescription} />
          </div>
        ))}
      </div>
    </div>
  );
}
