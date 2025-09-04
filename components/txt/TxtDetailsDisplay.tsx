"use client";
import { ProjectBySlug } from "@/types/projectTypes";
import { PortableText } from "next-sanity";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

type TxtDetailsDisplayProps = {
  data: ProjectBySlug[];
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function TxtDetailsDisplay({ data }: TxtDetailsDisplayProps) {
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
          start: "top 4%",
          endTrigger: textCol,
          end: "bottom bottom",
          pin: img,
          pinSpacing: false,
          markers: true,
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
    <div className=" flex flex-col gap-[20rem] px-[5.5rem] h-fit py-[8.5rem] ">
      {data ? (
        data.map((work, index) => (
          <section
            key={index}
            id={work.slug}
            ref={(el) => (sectionsRef.current[index] = el)}
            className="flex justify-between"
          >
            <div className="text-col flex flex-col h-full gap-8 items-start w-1/2">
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
            <div className="flex">
              {work.categories && (
                <p className="text-xl text-darkgrey">
                  {" "}
                  {work.categories}_______{" "}
                </p>
              )}
              {work.projectImage && (
                <div className="sticky-image relatives">
                  <Image
                    src={work.projectImage}
                    alt={work.title}
                    width={600}
                    height={10}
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
  );
}
