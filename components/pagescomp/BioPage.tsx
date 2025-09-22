"use client";
import { BioTypes } from "@/types/bioTypes";
import { useEffect, useRef } from "react";
import { PortableText } from "next-sanity";
import Image from "next/image";
import gsap from "gsap";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

type BioPageProps = {
  bioData: BioTypes;
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function BioPage({ bioData }: BioPageProps) {
  const {
    firstImage,
    firstText,
    secondImage,
    secondText,
    optionalText,
    email,
  } = bioData;

  const imgRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
      normalizeScroll: true,
    });

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      imgRef.current.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 9%",
          endTrigger: "#stop-parallax",
          end: "-5% 80%",
          pin: true,
          pinSpacing: true,
          scrub: 2,
          // markers: true,
        });
      });
    });

    return () => {
      smoother.kill();
      mm.kill();
    };
  }, []);

  return (
    <div className=" lg:text-lg xl:text-xl pb-10 lg:pb-12 xl:pb-20 ">
      <h1 className="text-lightgrey">Biography</h1>
      {bioData ? (
        <div className="py-[5rem] lg:py-[3rem]  lg:overflow-hidden">
          <section className=" flex flex-col gap-10 md:gap-20 lg:flex-row  lg:w-[110svw] lg:justify-between">
            {firstImage && (
              <div
                ref={(el) => {
                  if (el && !imgRef?.current.includes(el)) {
                    imgRef?.current.push(el);
                  }
                }}
                className=" lg:w-[6%] flex lg:h-[75svh] parallax"
              >
                <Image
                  src={firstImage}
                  alt="biography image 1"
                  width={2500}
                  height={1000}
                  className="lg:object-cover object-contain lg:object-bottom-right w-auto h-full  "
                />
              </div>
            )}
            {firstText && (
              <div className=" w-[80%] lg:w-[35%] flex my-auto lg:px-0 px-10 md:px-16  xl:leading-9 ">
                <PortableText value={firstText} />
              </div>
            )}

            <div
              ref={(el) => {
                if (el && !imgRef?.current.includes(el)) {
                  imgRef?.current.push(el);
                }
              }}
              className="  w-[54%] hidden lg:flex lg:h-[75svh] parallax"
            >
              {firstImage && (
                <Image
                  src={firstImage}
                  alt="biography image 2"
                  width={2500}
                  height={1000}
                  className="object-cover object-bottom-left h-full  "
                />
              )}
            </div>
          </section>

          <section className="flex lg:hidden pt-10 md:pt-20">
            {email && (
              <div className="flex flex-col gap-6 w-full ">
                <p className="text-darkgrey text-xl md:text-2xl flex items-center">
                  <span className="w-[2.5rem] md:w-[5rem] h-[1px] bg-darkgrey"></span>{" "}
                  courriel:
                </p>
                <div className="border shadow-lg mx-2 md:mx-8 border-darkgrey/80 flex py-5  justify-center">
                  <p className=" text-xl md:text-2xl ">{email} </p>
                </div>
              </div>
            )}
          </section>
          <section className="lg:hidden flex justify-start w-[80%] px-10 md:px-16  ">
            {optionalText && (
              <div className="  h-full lg:hidden flex flex-col justify-center pt-10 md:pt-20 lg:leading-8 xl:leading-10  ">
                <PortableText value={optionalText} />
              </div>
            )}
          </section>
          <section className=" flex flex-col gap-10 pt-[2rem] lg:flex-row lg:justify-around lg:px-[3.19rem]  lg:pt-[1rem] xl:pt-[2rem] h-fit ">
            <div
              id="stop-parallax"
              className="lg:w-[50%] pt-8 h-fit   flex justify-center"
            >
              {secondImage && (
                <div className=" w-[80%] md:w-[80%] lg:w-[80%] md:h-[90svh] flex justify-center">
                  <Image
                    src={secondImage}
                    width={1000}
                    height={900}
                    alt="second bio image"
                    className=" object-contain  "
                  />
                </div>
              )}
            </div>
            <div className=" px-10 md:px-24 lg:px-0 lg:w-[50%] lg:pr-[7rem] ">
              <div className="flex flex-col lg:gap-12 xl:gap-20  h-full">
                <div className="lg:flex hidden justify-center">
                  {email && (
                    <div className="flex flex-col gap-1">
                      <p className="text-darkgrey xl:text-xl">courriel:</p>
                      <p className=" lg:text-xl xl:text-3xl">{email} </p>
                    </div>
                  )}
                </div>

                {secondText && (
                  <div className="">
                    <PortableText value={secondText} />
                  </div>
                )}
                {optionalText && (
                  <div className="  h-full hidden lg:flex flex-col justify-center pb-20  lg:leading-8 xl:leading-10 px-10 ">
                    <PortableText value={optionalText} />
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div>données non disponibles</div>
      )}
    </div>
  );
}
