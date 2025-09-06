"use client";
import { ProjectBySlug } from "@/types/projectTypes";
import { PortableText } from "next-sanity";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import categoryline from "@/public/images/icons/categoryline.svg";
type WorksDetailsDisplayProps = {
  data: ProjectBySlug[];
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function WorksDetailsDisplay({
  data,
}: WorksDetailsDisplayProps) {
  const pathname = usePathname();
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });

    sectionsRef.current.forEach((section) => {
      if (!section) return;

      const img = section.querySelector<HTMLElement>(".sticky-image");
      const textCol = section.querySelector<HTMLElement>(".text-col");

      if (img && textCol) {
        ScrollTrigger.create({
          trigger: img,
          start: "top 3%",
          endTrigger: textCol,
          end: "bottom bottom",
          pin: img,
          pinSpacing: false,
          // markers: true,
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      smoother.kill();
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const smoother = ScrollSmoother.get();
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        if (smoother) {
          // tell ScrollSmoother to handle the scroll
          smoother.scrollTo(el, true); // (target, smooth)
        } else {
          // fallback if smoother not ready
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  }, [pathname]);

  return (
    <div className="flex flex-col">
      <div className=" flex flex-col gap-[20rem] px-[5.5rem] h-fit py-[8.5rem] ">
        {data ? (
          data.map((work, index) => (
            <section
              key={index}
              id={work.slug}
              ref={(el) => {
                sectionsRef.current[index] = el;
              }}
              className="flex justify-between h-fit"
            >
              <div className="text-col flex flex-col  h-auto gap-8 items-start w-1/2">
                {work.title && work.displayTitle ? (
                  <h2 className="font-urbanist capitalize text-[3rem]">
                    {work.title}{" "}
                  </h2>
                ) : (
                  <div className="h-[3rem] "></div>
                )}
                {work.creationDate ? (
                  <p className="text-2xl font-urbanist px-5">
                    {" "}
                    {work.creationDate}{" "}
                  </p>
                ) : (
                  <p className="h-[2rem] "></p>
                )}
                {work.longDescription ? (
                  <div className="text-2xl">
                    <PortableText value={work.longDescription} />
                  </div>
                ) : (
                  <div className="h-auto"></div>
                )}
                {work.credits ? (
                  <div className="text-2xl text-darkgrey">
                    <PortableText value={work.credits} />
                  </div>
                ) : (
                  <div className="h-auto"></div>
                )}
              </div>
              <div className="flex  sticky-image">
                {work.categories && (
                  <div className="flex gap-1 h-20 categoriy-stick">
                    <p className="text-xl text-darkgrey my-auto text-nowrap ">
                      {" "}
                      {work.categories}{" "}
                    </p>
                    <div className="my-auto">
                      <Image
                        src={categoryline}
                        width={100}
                        height={10}
                        alt="categoryline"
                      />
                    </div>
                  </div>
                )}
                {work.projectImage && (
                  <div className="relative h-[53rem] w-[40rem] flex  ">
                    <Image
                      src={work.projectImage}
                      alt={work.title}
                      fill
                      className="object-contain  "
                    />
                  </div>
                )}
              </div>
            </section>
          ))
        ) : (
          <p>Données non disponibles</p>
        )}
      </div>
    </div>
  );
}
