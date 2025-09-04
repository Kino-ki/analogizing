"use client";

import FiltersParent from "@/components/FiltersParent";
import { useState } from "react";

export default function GalleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  console.log(selectedFilter);

  return (
    <div className="flex py-[5rem]">
      <section className=" w-[5%] ">
        <FiltersParent setSelectedFilter={setSelectedFilter} />
      </section>
      <section className=" w-full ">{children} </section>
    </div>
  );
}
