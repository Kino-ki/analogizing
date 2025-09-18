"use client";
import { ProjectBySlug } from "@/types/projectTypes";
import { PortableText } from "next-sanity";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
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
      smoothTouch: 0.1,
      normalizeScroll: true,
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
      <div className=" flex flex-col gap-20  h-fit py-[6rem] lg:py-[8.5rem] md:px-10  lg:gap-[10rem]  lg:pl-[2.5rem]  xl:gap-[20rem] xl:px-[5.5rem]  ">
        {data ? (
          data.map((work, index) => (
            <section
              key={index}
              id={work.slug}
              ref={(el) => {
                sectionsRef.current[index] = el;
              }}
              className="flex flex-col  py-5 lg:flex-row lg:justify-between  lg:h-fit"
            >
              <div className="text-col flex flex-col md:h-auto lg:gap-5 xl:gap-8 items-start w-full xl:w-1/2">
                {work.title && work.displayTitle ? (
                  <h2 className="font-urbanist capitalize text-[3rem]">
                    {work.title}{" "}
                  </h2>
                ) : (
                  <div className="h-[3rem] "></div>
                )}
                <div className="flex md:flex-row justify-between w-full lg:px-0 px-3 lg:flex-col">
                  {work.categories && (
                    <div className="flex xl:hidden justify-end lg:pb-5 categoriy-stick">
                      <p className="text-xl text-darkgrey my-auto text-end flex  items-center  ">
                        <span className="bg-darkgrey lg:hidden h-[1px] lg:w-[3rem] ">
                          {" "}
                        </span>
                        {work.categories}
                        {"  "}
                      </p>
                    </div>
                  )}
                  {work.creationDate ? (
                    <p className="text-2xl font-urbanist lg:text-start md:text-end   xl:px-3">
                      {" "}
                      {work.creationDate}{" "}
                    </p>
                  ) : (
                    <p className="h-[2rem] "></p>
                  )}
                </div>
                <div className="lg:hidden flex py-10">
                  {work.projectImage && (
                    <div className="relative h-[90svh] w-[90svw] lg:h-[90svh] lg:w-[35rem] xl:h-[53rem] xl:w-[37rem] flex justify-end  ">
                      <Image
                        src={work.projectImage}
                        alt={work.title}
                        fill
                        className="object-contain   "
                      />
                    </div>
                  )}
                </div>

                {work.longDescription ? (
                  <div className="lg:text-lg xl:text-xl">
                    <PortableText value={work.longDescription} />
                  </div>
                ) : (
                  <div className="h-auto"></div>
                )}
                {work.credits ? (
                  <div className="pt-5 lg:text-xl lg:pt-0 xl:text-2xl text-darkgrey">
                    <p className="underline underline-offset-2">Credits: </p>
                    <PortableText value={work.credits} />
                  </div>
                ) : (
                  <div className="h-auto"></div>
                )}
              </div>
              <div className="lg:flex hidden sticky-image justify-end  w-1/2 ">
                {work.categories && (
                  <div className="xl:flex hidden justify-end h-20 categoriy-stick">
                    <p className="text-xl text-darkgrey my-auto text-end flex items-center  ">
                      {" "}
                      {work.categories}
                      {"  "}
                      <span className="bg-darkgrey h-[1px] lg:w-[3rem] ">
                        {" "}
                      </span>
                    </p>
                  </div>
                )}
                {work.projectImage ? (
                  <div className="relative h-[90svh] w-[90svw] lg:h-[90svh] lg:w-[35rem] xl:h-[90svh] xl:w-[37rem] flex  ">
                    <Image
                      src={work.projectImage}
                      alt={work.title}
                      fill
                      className="object-contain  object-top-left "
                    />
                  </div>
                ) : (
                  <div className=" h-[90svh] w-[90svw] lg:h-[90svh] lg:w-[35rem] xl:h-[90svh] xl:w-[37rem] flex flex-col justify-end  bg-darkgrey/10 ">
                    <p className="font-urbanist text-9xl opacity-20 flex py-3 px-1">
                      Image non disponible
                    </p>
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
