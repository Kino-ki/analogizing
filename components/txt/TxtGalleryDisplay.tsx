"use client";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import { useEffect, useState } from "react";
import { ProjectTypes } from "@/types/projectTypes";
import { PortableText } from "next-sanity";
import Image from "next/image";
import Link from "next/link";

type TxtDisplayProps = {
  galleryData: ProjectTypes[];
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function TxtDisplay({ galleryData }: TxtDisplayProps) {
  const [isHovered, setIsHovered] = useState<string | null>(null);
  useEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });
    return () => smoother.kill();
  }, []);

  const handleMouseEnter = (id: string) => {
    setIsHovered(id);
  };

  const handleMouseLeave = () => {
    setIsHovered(null);
  };

  return (
    <div className="   w-full flex justify-center ">
      <div className=" grid grid-cols-5 gap-[3rem] w-[90%] ">
        {galleryData.map((data, i) => (
          <Link key={i} href={`/works/1D/#${data.slug}`}>
            <div
              onMouseEnter={() => handleMouseEnter(data._id)}
              onMouseLeave={handleMouseLeave}
              className="h-fit w-fit relative overflow-hidden"
            >
              <Image
                src={data.thumbnailImage}
                width={300}
                height={988}
                alt={data.title}
              />
              <div
                className={`
              absolute inset-0 bg-lightgrey/95 flex items-start justify-start p-4 
              transform transition-transform duration-200 ease-initial
              ${isHovered === data._id ? "translate-x-0" : "-translate-x-full"}
            `}
              >
                <div className="flex flex-col justify-start gap-8 ">
                  {data.title && data.displayTitle ? (
                    <h2 className="capitalize font-urbanist text-4xl">
                      {data.title}
                    </h2>
                  ) : (
                    <div></div>
                  )}
                  <div className="text-xl capitalize">
                    <PortableText value={data.shortDescription} />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
