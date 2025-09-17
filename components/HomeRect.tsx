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
      mm.add("(min-width: 1023px)", () => {
        gsap.fromTo(
          lineRef.current,
          { attr: { x: 150, y: 150, width: 5, height: 5 } },
          {
            attr: { x: 150, y: 150, width: 300, height: 300 },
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
    }
  }, []);

  useEffect(() => {
    if (!lineRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1023px)", () => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .to(lineRef.current, {
          attr: { x: 165, y: 165, width: 270, height: 270 }, // shrink
          duration: 0.5,
          ease: "power3.inOut",
        })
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
  }, []);

  useEffect(() => {
    if (hovered) {
      tlRef.current?.play();
    } else {
      tlRef.current?.reverse();
    }
  }, [hovered]);
  return (
    <svg viewBox="0 0 600 600" fill="none" className="w-full h-auto mx-auto ">
      <rect
        ref={lineRef}
        x="150"
        y="150"
        width="301.62"
        height="301.62"
        stroke="black"
        strokeWidth="4"
      />
    </svg>
  );
}
