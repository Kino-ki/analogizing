"use client";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import { useEffect, useRef, useState } from "react";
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
  const boxRefs = useRef<Record<string, HTMLDivElement | null>>({});
  useEffect(() => {
    const smoother = ScrollSmoother.create({
      smooth: 1.5,
      effects: true,
      smoothTouch: 0.1,
      normalizeScroll: true,
    });
    return () => smoother.kill();
  }, []);
  useEffect(() => {
    if (!isHovered) return;

    // animate hovered card in
    const box = boxRefs.current[isHovered];
    if (box) {
      gsap.to(box, {
        x: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    }

    // animate all others out
    Object.entries(boxRefs.current).forEach(([id, el]) => {
      if (id !== isHovered && el) {
        gsap.to(el, {
          x: "-100%",
          duration: 0.3,
          delay: 0.1,
          ease: "power2.in",
        });
      }
    });
  }, [isHovered]);

  const handleMouseEnter = (id: string) => {
    setIsHovered(id);
  };

  const handleMouseLeave = (id: string) => {
    const box = boxRefs.current[id];
    if (box) {
      gsap.to(box, {
        x: "-100%",
        duration: 0.3,
        delay: 0.2,
        ease: "power2.inOut",
      });
    }
    setIsHovered(null);
  };

  return (
    <div className=" w-full flex justify-center ">
      <div className=" flex flex-col items-center gap-10  md:grid grid-cols-2 md:gap-[3rem] md:w-[85%] lg:grid-cols-3 lg:w-[90%]  xl:grid-cols-4 2xl:grid-cols-5  xl:w-[95%]    ">
        {artworks.map((data, i) => (
          <Link key={i} href={`/works/${galleryType}/#${data.slug}`}>
            <div
              onPointerMove={() => handleMouseEnter(data._id)}
              onMouseLeave={() => handleMouseLeave(data._id)}
              className="h-fit w-fit relative overflow-hidden"
            >
              <div className="w-[18.2794rem] h-[26.25rem] relative ">
                {data.thumbnailImage ? (
                  <Image
                    priority
                    fetchPriority="high"
                    src={data.thumbnailImage}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    alt={data.title}
                    className="object-cover"
                  />
                ) : (
                  <div className="flex flex-col justify-start gap-8 border border-linegrey/30 h-full p-3">
                    {data.title && data.displayTitle ? (
                      <h2 className="capitalize font-urbanist md:text-3xl text-4xl">
                        {data.title}
                      </h2>
                    ) : (
                      <div></div>
                    )}
                    <div className="text-lg capitalize">
                      <PortableText value={data.shortDescription} />
                    </div>
                  </div>
                )}
              </div>
              {data.thumbnailImage && (
                <div
                  ref={(el) => {
                    boxRefs.current[data._id] = el;
                  }}
                  className={` 
              absolute inset-0 bg-lightgrey/95 flex items-start justify-start p-4 -translate-x-full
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
                    {data.shortDescription && (
                      <div className="md:text-base first-letter:capitalize">
                        <PortableText value={data.shortDescription} />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
