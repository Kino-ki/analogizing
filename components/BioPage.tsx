"use client";
import { BioTypes } from "@/types/bioTypes";
import { useEffect } from "react";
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
  useEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });
    return () => {
      smoother.kill();
    };
  }, []);

  return (
    <div className=" text-2xl">
      {bioData ? (
        <div className="py-[5rem] overflow-hidden">
          <section className="h-[75svh] flex  w-[110svw] justify-between">
            {firstImage && (
              <div className=" w-[6%] flex ">
                <Image
                  src={firstImage}
                  alt="biography image 1"
                  width={2500}
                  height={1000}
                  className="object-cover object-bottom-right w-auto h-full  "
                />
              </div>
            )}
            {firstText && (
              <div className=" w-[35%] flex my-auto leading-9 ">
                <PortableText value={firstText} />
              </div>
            )}

            {firstImage && (
              <div className=" w-[54%]  ">
                <Image
                  src={firstImage}
                  alt="biography image 2"
                  width={2500}
                  height={1000}
                  className="object-cover object-bottom-left h-full  "
                />
              </div>
            )}
          </section>
          <section className=" flex justify-around px-[3.19rem]   pt-[2rem] h-fit ">
            <div className="w-[50%] pt-8 h-fit   flex justify-center">
              {secondImage && (
                <div className="w-[80%] flex justify-center">
                  <Image
                    src={secondImage}
                    width={600}
                    height={700}
                    alt="second bio image"
                    className="object-contain  "
                  />
                </div>
              )}
            </div>
            <div className="w-[50%] pr-[7rem] ">
              <div className="flex flex-col gap-20  h-full">
                <div className="flex justify-center">
                  {email && (
                    <div className="flex flex-col gap-1">
                      <p className="text-darkgrey text-xl">courriel:</p>
                      <p className="text-3xl">{email} </p>
                    </div>
                  )}
                </div>

                {secondText && (
                  <div>
                    <PortableText value={secondText} />
                  </div>
                )}
                {optionalText && (
                  <div className="  h-full flex flex-col justify-center pb-20 leading-10 px-10 ">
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
