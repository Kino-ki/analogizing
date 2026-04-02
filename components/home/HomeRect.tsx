"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";

type HomeFigureProps = {
  hovered: boolean;
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function HomeRect({ hovered }: HomeFigureProps) {
  const lineRef = useRef<SVGRectElement | null>(null);
  const hoverGroupRef = useRef<SVGGElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!lineRef.current) return;

    const mm = gsap.matchMedia();

    // ---------- Scroll Animations ----------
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
            scrub: 8,
          },
        }
      );
    });

    return () => mm.revert(); // cleanup on unmount
  }, []);

  useEffect(() => {
    const hoverGroup = hoverGroupRef.current;
    if (!hoverGroup) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .to(hoverGroup, {
          scale: 0.9,
          transformOrigin: "50% 50%",
          svgOrigin: "200 200",
          duration: 0.5,
          ease: "power3.inOut",
        })
        .to(
          hoverGroup,
          {
            rotation: 45,
            transformOrigin: "50% 50%",
            svgOrigin: "200 200",
            duration: 1,
            ease: "power2.out",
          },
          ">"
        );
    });

    mm.add("(max-width: 1023px)", () => {
      tlRef.current = gsap.timeline({ paused: true }).to(hoverGroup, {
        scale: 0.9,
        transformOrigin: "50% 50%",
        svgOrigin: "200 200",
        duration: 0.5,
        ease: "power3.inOut",
      });
    });

    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
      mm.revert();
    };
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
      className=" lg:w-full h-full mx-auto overflow-visible"
    >
      <g ref={hoverGroupRef}>
        <rect
          ref={lineRef}
          x="50"
          y="50"
          width="300"
          height="300"
          stroke="black"
          strokeWidth="4"
        />
      </g>
    </svg>
  );
}
