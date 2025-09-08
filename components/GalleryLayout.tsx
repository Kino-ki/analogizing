"use client";
import { ProjectTypes } from "@/types/projectTypes";
import FiltersBar from "./FiltersBar";
import GalleryGrid from "./GalleryGrid";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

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
        className=" md:w-[3%] w-full bg-red-50 h-full z-20 "
      >
        <FiltersBar
          selected={selectedCategory}
          onSelect={setSelectedCategory}
          categories={categories}
        />
      </section>
      <section className=" w-full py-[7rem]  ">
        <GalleryGrid artworks={filteredArtworks} galleryType={galleryType} />
      </section>
    </div>
  );
}
