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
  artworks: ProjectTypes[];
  galleryType: string;
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function GalleryGrid({
  artworks,
  galleryType,
}: TxtDisplayProps) {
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
    <div className=" w-full flex justify-center  ">
      <div className=" md:grid md:grid-cols-5 md:gap-[3rem] w-[95%] flex flex-col items-center gap-10  ">
        {artworks.map((data, i) => (
          <Link key={i} href={`/works/${galleryType}/#${data.slug}`}>
            <div
              onMouseEnter={() => handleMouseEnter(data._id)}
              onMouseLeave={handleMouseLeave}
              className="h-fit w-fit relative overflow-hidden"
            >
              <div className="w-[18.2794rem] h-[26.25rem] ">
                <Image
                  src={data.thumbnailImage}
                  // width={300}
                  // height={988}
                  fill
                  alt={data.title}
                />
              </div>
              <div
                className={` 
              absolute inset-0 bg-lightgrey/95 flex items-start justify-start p-4 
              transform transition-transform duration-200 ease-in-out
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
