"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

type HomeFigureProps = {
  hovered: boolean;
};

gsap.registerPlugin(ScrollTrigger);

export default function HomeRect({ hovered }: HomeFigureProps) {
  const lineRef = useRef<SVGRectElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!lineRef.current) return;

    if (lineRef.current) {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          lineRef.current,
          { attr: { x: 50, y: 50, width: 5, height: 5 } },
          {
            attr: { x: 50, y: 50, width: 300, height: 300 },
            duration: 3,
            ease: "power2.out",
            scrollTrigger: {
              trigger: lineRef.current,
              start: "top 80%",
              end: "top 50%",
              // markers: true,
              scrub: 2,
            },
          }
        );
      });
      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          lineRef.current,
          { attr: { x: 50, y: 50, width: 5, height: 5 } },
          {
            attr: { x: 50, y: 50, width: 300, height: 300 },
            duration: 3,
            ease: "power2.out",
            scrollTrigger: {
              trigger: lineRef.current,
              start: "top 70%",
              end: "top 40%",
              // markers: true,
              scrub: 8,
            },
          }
        );
      });
    }
  }, []);

  // ----------------touch event action---------------------------------

  useEffect(() => {
    if (!lineRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .fromTo(
          lineRef.current,
          {
            attr: { x: 50, y: 50, width: 300, height: 300 },
          },
          {
            attr: { x: 65, y: 65, width: 270, height: 270 }, // shrink
            duration: 0.5,
            ease: "power3.inOut",
          }
        )
        .to(
          lineRef.current,
          {
            rotation: 45, // degrees
            transformOrigin: "50% 50%", // rotate around center
            duration: 1,
            ease: "power2.out",
          },
          ">"
        );
    });
    mm.add("(max-width: 1023px)", () => {
      tlRef.current = gsap.timeline({ paused: true }).fromTo(
        lineRef.current,
        {
          attr: { x: 50, y: 50, width: 300, height: 300 },
        },
        {
          attr: { x: 65, y: 65, width: 270, height: 270 }, // shrink
          duration: 0.5,
          ease: "power3.inOut",
        }
      );
    });
  }, []);

  useEffect(() => {
    if (hovered) {
      tlRef.current?.play();
    } else {
      tlRef.current?.reverse();
    }
  }, [hovered]);
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      className=" lg:w-full h-full mx-auto "
    >
      <rect
        ref={lineRef}
        x="50"
        y="50"
        width="300"
        height="300"
        stroke="black"
        strokeWidth="4"
      />
    </svg>
  );
}
