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
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!RectRef.current) return;

    if (RectRef.current) {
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
    }
  }, []);

  // ----------------touch event action---------------------------------

  useEffect(() => {
    if (!RectRef.current) return;

    const mm = gsap.matchMedia();

    // ---------- Scroll Animations ----------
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
            scrub: 5,
          },
        }
      );
    });

    // ---------- Hover / Touch Timeline ----------
    mm.add("(min-width: 1024px)", () => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .fromTo(
          RectRef.current,
          { attr: { x1: 0, x2: 400 } },
          { attr: { x1: 40, x2: 360 }, duration: 0.8, ease: "power3.inOut" }
        )
        .to(
          RectRef.current,
          {
            rotation: 110,
            transformOrigin: "50% 50%",
            duration: 3,
            ease: "elastic.out",
          },
          ">"
        );
    });

    mm.add("(max-width: 1023px)", () => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .fromTo(
          RectRef.current,
          { attr: { x1: 0, x2: 400 } },
          { attr: { x1: 40, x2: 360 }, duration: 3, ease: "elastic.out" }
        );
    });

    return () => mm.revert(); // cleanup on unmount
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
      <line
        ref={RectRef}
        x1="0"
        y1="200"
        x2="400"
        y2="200"
        stroke="black"
        strokeWidth="4"
      />
    </svg>
  );
}
