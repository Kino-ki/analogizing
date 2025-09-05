"use client";
import { ProjectTypes } from "@/types/projectTypes";
import FiltersBar from "./FiltersBar";
import GalleryGrid from "./GalleryGrid";
import { useMemo, useState } from "react";

type GalleryLayoutProps = {
  galleryData: ProjectTypes[];
  categories: string[];
  galleryType: string;
};

export default function GalleryLayout({
  categories,
  galleryData,
  galleryType,
}: GalleryLayoutProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const allcategoriesMap: string[] = ["txt", "obj", "img"];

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
    <div id={galleryType} className="flex py-[5rem]">
      <section className=" w-[3%]  ">
        <FiltersBar
          selected={selectedCategory}
          onSelect={setSelectedCategory}
          categories={categories}
        />
      </section>
      <section className=" w-full ">
        <GalleryGrid artworks={filteredArtworks} galleryType={galleryType} />
      </section>
    </div>
  );
}
