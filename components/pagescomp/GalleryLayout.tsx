"use client";
import { ProjectTypes } from "@/types/projectTypes";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import FiltersBar from "../FiltersBar";
import GalleryGrid from "./GalleryGrid";

type GalleryLayoutProps = {
  galleryData: ProjectTypes[];
  categories: string[];
  galleryType: string;
};

gsap.registerPlugin(ScrollTrigger);
export default function GalleryLayout({
  categories,
  galleryData,
  galleryType,
}: GalleryLayoutProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const filterRef = useRef<HTMLDivElement | null>(null);

  const allcategoriesMap: string[] = ["txt", "obj", "img"];
  useEffect(() => {
    if (!filterRef.current) return;
    if (filterRef.current) {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const st = ScrollTrigger.create({
          trigger: filterRef.current,
          start: "top 8.8%",
          end: "+=900%",
          pin: filterRef.current,
          // markers: true,
        });
        return () => {
          st.kill();
        };
      });

      mm.add("(max-width: 1023px)", () => {
        // Mobile/Tablet ScrollTrigger
        const st = ScrollTrigger.create({
          trigger: filterRef.current,
          start: "top 7.5%",
          end: "+=300%",
          pin: filterRef.current,
          // markers: true,
        });

        return () => {
          st.kill();
        };
      });
      return () => {
        mm.revert(); // kills everything when component unmounts
      };
    }
  }, []);

  const filteredArtworks = useMemo(() => {
    if (
      allcategoriesMap.includes(selectedCategory) ||
      selectedCategory === "all"
    )
      return galleryData;
    return galleryData.filter((w) =>
      Array.isArray(w.categories)
        ? w.categories.includes(selectedCategory)
        : w.categories === selectedCategory
    );
  }, [selectedCategory, galleryData]);

  return (
    <div id={galleryType} className="flex md:flex-row flex-col  md:py-[5rem] ">
      <section
        ref={filterRef}
        className=" lg:w-[3%] xl:w-[3%] md:w-[6%] w-full h-full z-20"
      >
        <FiltersBar
          selected={selectedCategory}
          onSelect={setSelectedCategory}
          categories={categories}
        />
      </section>
      <section className=" w-full pb-20 md:pb-10 pt-16 md:pt-0">
        <GalleryGrid artworks={filteredArtworks} galleryType={galleryType} />
      </section>
    </div>
  );
}
