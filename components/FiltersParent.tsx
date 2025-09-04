"use client";
import { useEffect, useState } from "react";
import FiltersDisplay from "./FiltersDisplay";
import {
  getimgfilters,
  getobjfilters,
  gettxtfilters,
} from "@/sanity/utils/getfilters";

type FiltersParentProps = {
  setSelectedFilter: React.Dispatch<React.SetStateAction<string>>;
};

export default function FiltersParent({
  setSelectedFilter,
}: FiltersParentProps) {
  const [filters, setFilters] = useState<{
    txt: string[];
    img: string[];
    obj: string[];
  } | null>(null);

  console.log(filters?.txt);

  useEffect(() => {
    async function loadFilters() {
      const txt = await gettxtfilters();
      console.log(txt);

      const img = await getimgfilters();
      const obj = await getobjfilters();
      setFilters({
        txt: [...txt, "txt"],
        img: [...img, "img"],
        obj: [...obj, "obj"],
      });
    }
    loadFilters();
  }, []);
  if (!filters) return <div></div>;

  return (
    <div>
      <FiltersDisplay filters={filters} setSelectedFilter={setSelectedFilter} />
    </div>
  );
}
