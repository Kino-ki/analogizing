"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";

type HomeFigureProps = {
  hovered: boolean;
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function HomeLine({ hovered }: HomeFigureProps) {
  const RectRef = useRef<SVGLineElement | null>(null);
  const hoverGroupRef = useRef<SVGGElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!RectRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        RectRef.current,
        { attr: { x1: 190, x2: 210 } },
        {
          attr: { x1: 0, x2: 400 },
          duration: 3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: RectRef.current,
            start: "top 80%",
            end: "top 50%",
            // markers: true,
            scrub: 10,
          },
        }
      );
    });
    mm.add("(max-width: 1023px)", () => {
      gsap.fromTo(
        RectRef.current,
        { attr: { x1: 190, x2: 210 } },
        {
          attr: { x1: 0, x2: 400 },
          duration: 3,
          ease: "elastic.out",
          scrollTrigger: {
            trigger: RectRef.current,
            start: "top 60%",
            end: "top 30%",
            // markers: true,
            scrub: 5,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const hoverGroup = hoverGroupRef.current;
    if (!hoverGroup) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .to(hoverGroup, {
          scaleX: 0.8,
          transformOrigin: "50% 50%",
          svgOrigin: "200 200",
          duration: 0.8,
          ease: "power3.inOut",
        })
        .to(
          hoverGroup,
          {
            rotation: 110,
            transformOrigin: "50% 50%",
            svgOrigin: "200 200",
            duration: 3,
            ease: "elastic.out",
          },
          ">"
        );
    });

    mm.add("(max-width: 1023px)", () => {
      tlRef.current = gsap.timeline({ paused: true }).to(hoverGroup, {
        scaleX: 0.8,
        transformOrigin: "50% 50%",
        svgOrigin: "200 200",
        duration: 3,
        ease: "elastic.out",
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
    <svg viewBox="0 0 400 400" className="w-[90%] xl:w-full overflow-visible">
      <g ref={hoverGroupRef}>
        <line
          ref={RectRef}
          x1="0"
          y1="200"
          x2="400"
          y2="200"
          stroke="black"
          strokeWidth="4"
        />
      </g>
    </svg>
  );
}
