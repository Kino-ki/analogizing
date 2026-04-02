"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import ScrollSmoother from "gsap/dist/ScrollSmoother";

type HomeFigureProps = {
  hovered: boolean;
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function HomeCube({ hovered }: HomeFigureProps) {
  const upperrightRef = useRef<SVGUseElement | null>(null);
  const middlerightRef = useRef<SVGUseElement | null>(null);
  const upperUpRef = useRef<SVGUseElement | null>(null);
  const secondUpperUpRef = useRef<SVGUseElement | null>(null);
  const bottomDownref = useRef<SVGUseElement | null>(null);
  const middleLeftRef = useRef<SVGUseElement | null>(null);
  const cubeRef = useRef<SVGSVGElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  useEffect(() => {
    if (!cubeRef.current) return;

    const mm = gsap.matchMedia();

    // ---------- Scroll Animations ----------
    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cubeRef.current,
          start: "20% 65%",
          end: "top 25%",
          scrub: 5,
          toggleActions: "play pause none reverse",
          // markers: true,pm run dev
        },
      });

      tl.fromTo(
        upperrightRef.current,
        { attr: { x: 200 } },
        { attr: { x: 101 }, duration: 2.5, ease: "power2.out" }
      )
        .fromTo(
          upperUpRef.current,
          { attr: { y: 0 } },
          { attr: { y: 88 }, duration: 3, ease: "power2.out" },
          "<"
        )
        .fromTo(
          secondUpperUpRef.current,
          { attr: { y: 40 } },
          { attr: { y: 100 }, duration: 2, ease: "power2.out" },
          "<"
        )
        .fromTo(
          bottomDownref.current,
          { attr: { y: 200 } },
          { attr: { y: 136 }, duration: 3, ease: "power2.out" },
          "<"
        )
        .fromTo(
          middlerightRef.current,
          { attr: { x: 230 } },
          { attr: { x: 122 }, duration: 1.5, ease: "power2.out" },
          "<"
        );
    });

    mm.add("(max-width: 1023px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cubeRef.current,
          start: "top 80%",
          end: "80% bottom",
          scrub: 1,
          // markers: true,
        },
      });

      tl.fromTo(
        upperrightRef.current,
        { attr: { x: 200 } },
        { attr: { x: 101 }, ease: "power2.out" }
      )
        .fromTo(
          upperUpRef.current,
          { attr: { y: 20 } },
          { attr: { y: 88 }, ease: "power2.out" },
          "<"
        )
        .fromTo(
          secondUpperUpRef.current,
          { attr: { y: 40 } },
          { attr: { y: 100 }, ease: "power2.out" },
          "<"
        )
        .fromTo(
          bottomDownref.current,
          { attr: { y: 200 } },
          { attr: { y: 136 }, ease: "power2.out" },
          "<"
        )
        .fromTo(
          middlerightRef.current,
          { attr: { x: 230 } },
          { attr: { x: 122 }, ease: "power2.out" },
          "<"
        );
    });

    return () => mm.revert(); // cleanup everything on unmount
  }, []);

  useEffect(() => {
    const upperRight = upperrightRef.current;
    const upperUp = upperUpRef.current;
    const secondUpperUp = secondUpperUpRef.current;
    const bottomDown = bottomDownref.current;
    const middleLeft = middleLeftRef.current;

    if (
      !upperRight ||
      !upperUp ||
      !secondUpperUp ||
      !bottomDown ||
      !middleLeft
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .to(upperRight, { x: 29, duration: 1, ease: "power2.out" }, 0)
        .to(upperUp, { y: -48, duration: 1.5, ease: "power2.out" }, 0)
        .to(
          secondUpperUp,
          { y: -40, duration: 0.3, ease: "power2.out" },
          0
        )
        .to(bottomDown, { y: 29, duration: 0.8, ease: "power2.out" }, 0)
        .to(middleLeft, { x: -30, duration: 0.5, ease: "power2.out" }, 0);
    });

    mm.add("(max-width: 1023px)", () => {
      tlRef.current = gsap
        .timeline({ paused: true })
        .to(upperRight, { x: 52, duration: 2, ease: "power2.out" }, 0)
        .to(upperUp, { y: -38, duration: 1, ease: "power2.out" }, 0)
        .to(
          secondUpperUp,
          { y: -30, duration: 1.5, ease: "power2.out" },
          0
        )
        .to(bottomDown, { y: 20, duration: 0.5, ease: "power2.out" }, 0)
        .to(middleLeft, { x: -30, duration: 0.5, ease: "power2.out" }, 0);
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
      ref={cubeRef}
      viewBox="0 0 250 250"
      className=" scale-125 lg:scale-150 overflow-visible"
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
            strokeWidth={1}
            transform="skewY(30)"
          />
          <rect
            width="21"
            height="24"
            fill="#E5E5E5"
            stroke="#191919"
            strokeWidth={1}
            transform="skewY(-30) translate(21 24.3)"
          />
          <rect
            width="21"
            height="21"
            fill="#E5E5E5"
            stroke="#191919"
            strokeWidth={1.5}
            transform="scale(1.41,.81) rotate(45) translate(0 -21)"
          />
        </g>
      </defs>
      {/* -------------bottom -------------------------- */}
      <use xlinkHref="#cube" x="101" y="112" />
      <use xlinkHref="#cube" x="80" y="124" />
      <use ref={middlerightRef} xlinkHref="#cube" x="122" y="124" />
      <use ref={bottomDownref} xlinkHref="#cube" x="101" y="136" />

      {/* -------------TOP -------------------------- */}

      <use ref={upperUpRef} xlinkHref="#cube" x="101" y="88" />
      <use ref={secondUpperUpRef} xlinkHref="#cube" x="80" y="100" />
      <use ref={middleLeftRef} xlinkHref="#cube" x="122" y="100" />
      <use ref={upperrightRef} xlinkHref="#cube" x="101" y="112" />
    </svg>
  );
}
