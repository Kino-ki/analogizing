"use client";
import { BioTypes } from "@/types/bioTypes";
import { useEffect, useRef, useState } from "react";
import { PortableText } from "next-sanity";
import Image from "next/image";
import gsap from "gsap";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { Tooltip } from "react-tooltip";

type BioPageProps = {
  bioData: BioTypes;
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function BioPage({ bioData }: BioPageProps) {
  const {
    firstImage,
    firstTextfr,
    firstTexteng,
    secondImage,
    secondTextfr,
    secondTexteng,
    optionalTextfr,
    optionalTexteng,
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
          end: "bottom 83%",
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
  const [copied, setCopied] = useState<boolean>(false);

  const ClipboardCopy = async () => {
    try {
      await navigator.clipboard.writeText("analogizing@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };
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
                  priority
                  fetchPriority="high"
                  className="lg:object-cover object-contain lg:object-bottom-right w-auto h-full pointer-events-none "
                />
              </div>
            )}
            <div
              id="stop-parallax"
              className="flex flex-col my-auto gap-5  lg:w-[35%] lg:px-0 px-5 md:px-10"
            >
              {firstTextfr && (
                <div className="  flex w-[85%] lg:w-full xl:leading-9 text-start">
                  <PortableText value={firstTextfr} />
                </div>
              )}
              {/* <span className="w-[75%] mx-auto h-[1px] my-4 bg-darkgrey/30"></span> */}

              {firstTexteng && (
                <div className="  flex justify-end xl:leading-9 text-end text-[#191919] ">
                  <div className="w-[90%] lg:w-full">
                    <PortableText value={firstTexteng} />
                  </div>
                </div>
              )}
            </div>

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
                  priority
                  fetchPriority="high"
                  className="object-cover object-bottom-left h-full pointer-events-none "
                />
              )}
            </div>
          </section>

          <section className="flex lg:hidden ">
            {email && (
              <div className="flex flex-col gap-6 w-full ">
                <p className="text-darkgrey text-xl md:text-2xl flex items-center">
                  <span className="w-[2.5rem] md:w-[5rem] h-[1px] bg-darkgrey"></span>{" "}
                  courriel:
                </p>
                <div className="border shadow-lg mx-2 md:mx-8 border-darkgrey/80 flex py-5  justify-center">
                  <p
                    onClick={ClipboardCopy}
                    data-tooltip-id="home-email"
                    className=" text-xl md:text-2xl "
                  >
                    {email}{" "}
                  </p>
                </div>
              </div>
            )}
          </section>
          <section className="lg:hidden flex justify-start  px-5 md:px-10  ">
            <div className="flex flex-col gap-5 justify-center pt-10 md:pt-20">
              {optionalTextfr && (
                <div className="  h-full lg:hidden flex w-[85%]  lg:leading-8 xl:leading-10  ">
                  <PortableText value={optionalTextfr} />
                </div>
              )}
              {/* <span className="w-[75%] mx-auto h-[1px] my-4 bg-darkgrey/30"></span> */}

              {optionalTexteng && (
                <div className="  h-full lg:hidden flex justify-end  lg:leading-8 xl:leading-10  text-end">
                  <div className="w-[90%]">
                    <PortableText value={optionalTexteng} />
                  </div>
                </div>
              )}
            </div>
          </section>
          <section className=" flex flex-col gap-10 pt-[2rem] lg:flex-row lg:justify-around lg:px-[3.19rem]  lg:pt-[3rem] xl:pt-[5rem] h-fit ">
            <div className="lg:w-[50%] pt-8 h-fit   flex justify-center">
              {secondImage && (
                <div className=" w-[80%] md:w-[80%] xl:w-[90%] md:h-[90svh] flex justify-center">
                  <Image
                    src={secondImage}
                    width={1000}
                    height={900}
                    priority
                    fetchPriority="high"
                    alt="second bio image"
                    className=" object-contain pointer-events-none "
                  />
                </div>
              )}
            </div>
            <div className=" px-5 md:px-10  lg:px-0 lg:w-[60%] lg:pr-[5rem] 2xl:pr-[7rem] ">
              <div className="flex flex-col lg:gap-12 xl:gap-20  h-full">
                <div className="lg:flex hidden justify-center">
                  {email && (
                    <div className="flex flex-col gap-1">
                      <p className="text-darkgrey xl:text-xl">courriel:</p>
                      <p
                        onClick={ClipboardCopy}
                        data-tooltip-id="home-email"
                        className=" lg:text-xl xl:text-3xl cursor-pointer hover:underline "
                      >
                        {email}{" "}
                      </p>
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-5">
                  {secondTextfr && (
                    <div className="">
                      <PortableText value={secondTextfr} />
                    </div>
                  )}
                  {/* <span className="w-[50%] mx-auto h-[1px] my-2 bg-darkgrey/30"></span> */}

                  {secondTexteng && (
                    <div className="text-end text-[#191919] ">
                      <PortableText value={secondTexteng} />
                    </div>
                  )}
                </div>
                <div className="hidden lg:flex pt-10 flex-col gap-5 ">
                  {optionalTextfr && (
                    <div className="  h-full  lg:leading-8  px-10 md:px-0">
                      <PortableText value={optionalTextfr} />
                    </div>
                  )}
                  {/* <span className="w-[50%] mx-auto h-[1px] my-2 bg-darkgrey/30"></span> */}

                  {optionalTexteng && (
                    <div className="  h-full   text-end lg:leading-8  px-10 md:px-0 text-[#191919] ">
                      <PortableText value={optionalTexteng} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
          <Tooltip
            id="home-email"
            isOpen={copied}
            content="adresse copiée"
            place="top-end"
            style={{
              backgroundColor: "#D9D9D9",
              color: "#000000",
              fontFamily: "campton",
              borderRadius: "25px",
              fontSize: "1rem",
            }}
          />
        </div>
      ) : (
        <div>données non disponibles</div>
      )}
    </div>
  );
}
