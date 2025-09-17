"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

type HomeFigureProps = {
  hovered: boolean;
};

gsap.registerPlugin(ScrollTrigger);

export default function HomeLine({ hovered }: HomeFigureProps) {
  const lineRef = useRef<SVGLineElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!lineRef.current) return;

    if (lineRef.current) {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1023px)", () => {
        gsap.fromTo(
          lineRef.current,
          { attr: { x1: 190, x2: 210 } },
          {
            attr: { x1: 0, x2: 400 },
            duration: 3,
            ease: "power2.out",
            scrollTrigger: {
              trigger: lineRef.current,
              start: "top 80%",
              end: "top 50%",
              // markers: true,
              scrub: 10,
            },
          }
        );
      });
    }
  }, []);

  useEffect(() => {
    if (!lineRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .to(lineRef.current, {
          attr: { x1: 40, x2: 360 },
          duration: 0.8,
          ease: "power3.inOut",
        })
        .to(
          lineRef.current,
          {
            rotation: 110, // degrees
            transformOrigin: "160px", // rotate around center
            duration: 3,
            ease: "elastic.out",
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
    <svg viewBox="0 0 400 400" className="lg:w-[90%] xl:w-full">
      <line
        ref={lineRef}
        x1="0"
        y1="150"
        x2="400"
        y2="150"
        stroke="black"
        strokeWidth="4"
      />
    </svg>
  );
}
