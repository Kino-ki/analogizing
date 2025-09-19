"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type HomeFigureProps = {
  hovered: boolean;
};

export default function HomeCube({ hovered }: HomeFigureProps) {
  const upperrightRef = useRef(null);
  const middlerightRef = useRef(null);
  const upperUpRef = useRef(null);
  const secondUpperUpRef = useRef(null);
  const bottomDownref = useRef(null);
  const cubeRef = useRef(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  useEffect(() => {
    if (!cubeRef.current) return;

    if (cubeRef.current) {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: cubeRef.current,
            start: "20% 65%",
            end: "top 25%",
            // markers: true,
            scrub: 10,
          },
        });
        tl.fromTo(
          upperrightRef.current,
          { attr: { x: 200 } },
          {
            attr: { x: 143 },
            duration: 2.5,
            ease: "power2.out",
          }
        );
        tl.fromTo(
          upperUpRef.current,
          { attr: { y: 0 } },
          {
            attr: { y: 76 },
            duration: 4,
            ease: "power2.out",
          },
          "<"
        );
        tl.fromTo(
          secondUpperUpRef.current,
          { attr: { y: 40 } },
          {
            attr: { y: 88 },
            duration: 2,
            ease: "power2.out",
          },
          "<"
        );
        tl.fromTo(
          bottomDownref.current,
          { attr: { y: 200 } },
          {
            attr: { y: 136 },
            duration: 3,
            ease: "power2.out",
          },
          "<"
        );
        tl.fromTo(
          middlerightRef.current,
          { attr: { x: 230 } },
          {
            attr: { x: 122 },
            duration: 1.5,
            ease: "power2.out",
          },
          "<"
        );
      });
      mm.add("(max-width: 1023px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: cubeRef.current,
            start: "top 80%",
            end: "80% bottom",
            // markers: true,
            scrub: 1,
          },
        });
        tl.fromTo(
          upperrightRef.current,
          { attr: { x: 200 } },
          {
            attr: { x: 143 },
            // duration: 1,
            ease: "power2.out",
          }
        );
        tl.fromTo(
          upperUpRef.current,
          { attr: { y: 20 } },
          {
            attr: { y: 76 },
            // duration: 1,
            ease: "power2.out",
          },
          "<"
        );
        tl.fromTo(
          secondUpperUpRef.current,
          { attr: { y: 40 } },
          {
            attr: { y: 88 },
            // duration: 1,
            ease: "power2.out",
          },
          "<"
        );
        tl.fromTo(
          bottomDownref.current,
          { attr: { y: 200 } },
          {
            attr: { y: 136 },
            // duration: 1,
            ease: "power2.out",
          },
          "<"
        );
        tl.fromTo(
          middlerightRef.current,
          { attr: { x: 230 } },
          {
            attr: { x: 122 },
            // duration: 1,
            ease: "power2.out",
          },
          "<"
        );
      });
    }
  }, []);

  // ----------------touch event action---------------------------------

  useEffect(() => {
    if (!cubeRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .fromTo(
          upperrightRef.current,
          { attr: { x: 143 } },
          {
            attr: { x: 200 },
            duration: 2.5,
            ease: "power2.out",
          },
          0
        )
        .fromTo(
          upperUpRef.current,
          {
            attr: { y: 76 },
          },
          {
            attr: { y: 0 },
            duration: 4,
            ease: "power2.out",
          },
          0
        )
        .fromTo(
          secondUpperUpRef.current,
          {
            attr: { y: 88 },
          },
          { attr: { y: 40 }, duration: 2, ease: "power2.out" },
          0
        )
        .fromTo(
          bottomDownref.current,
          {
            attr: { y: 136 },
          },
          { attr: { y: 200 }, duration: 3, ease: "power2.out" },
          0
        );

      return () => mm.revert();
    });
  }, []);
  useEffect(() => {
    if (!tlRef.current) return;
    if (hovered) {
      tlRef.current?.play();
    } else {
      tlRef.current?.reverse();
    }
  }, [hovered]);
  return (
    <svg
      ref={cubeRef}
      viewBox="0 0 250 250"
      className=" scale-125 lg:scale-100 overflow-visible"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
    >
      <defs>
        <g id="cube" className="opacity-95">
          <rect
            width="21"
            height="24"
            fill="#E5E5E5"
            stroke="#191919"
            strokeWidth={2}
            transform="skewY(30)"
          />
          <rect
            width="21"
            height="24"
            fill="#E5E5E5"
            stroke="#191919"
            transform="skewY(-30) translate(21 24.3)"
          />
          <rect
            width="21"
            height="21"
            fill="#E5E5E5"
            stroke="#191919"
            strokeWidth={2}
            transform="scale(1.41,.81) rotate(45) translate(0 -21)"
          />
        </g>
      </defs>
      {/* -------------bottom -------------------------- */}
      <use xlinkHref="#cube" x="101" y="112" />
      <use xlinkHref="#cube" x="80" y="124" />
      <use xlinkHref="#cube" x="122" y="124" />
      <use xlinkHref="#cube" x="101" y="136" />

      <use ref={bottomDownref} xlinkHref="#cube" x="59" y="136" />
      <use xlinkHref="#cube" x="143" y="136" />
      <use xlinkHref="#cube" x="122" y="148" />
      <use xlinkHref="#cube" x="80" y="148" />
      <use xlinkHref="#cube" x="101" y="160" />

      {/* -------------middle -------------------------- */}

      <use xlinkHref="#cube" x="101" y="88" />
      <use xlinkHref="#cube" x="80" y="100" />
      <use xlinkHref="#cube" x="122" y="100" />
      <use xlinkHref="#cube" x="101" y="112" />
      <use xlinkHref="#cube" x="59" y="112" />
      <use xlinkHref="#cube" x="143" y="112" />
      {/*  */}
      <use ref={middlerightRef} xlinkHref="#cube" x="122" y="124" />
      {/*  */}
      <use xlinkHref="#cube" x="80" y="124" />
      <use xlinkHref="#cube" x="101" y="136" />

      {/* -------------upper -------------------------- */}

      <use xlinkHref="#cube" x="101" y="64" />
      <use ref={upperUpRef} xlinkHref="#cube" x="80" y="76" />
      <use xlinkHref="#cube" x="122" y="76" />
      <use ref={secondUpperUpRef} xlinkHref="#cube" x="101" y="88" />
      <use xlinkHref="#cube" x="59" y="88" />
      {/*  */}
      <use ref={upperrightRef} xlinkHref="#cube" x="143" y="88" />
      {/*  */}
      <use xlinkHref="#cube" x="122" y="100" />
      <use xlinkHref="#cube" x="80" y="100" />
      <use xlinkHref="#cube" x="101" y="112" />
    </svg>
  );
}
