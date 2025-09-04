"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Filters = {
  txt: string[];
  img: string[];
  obj: string[];
};

type FiltersDisplayProps = {
  filters: Filters;
};
export default function FiltersDisplay({ filters }: FiltersDisplayProps) {
  const [filtertext, setFilterText] = useState<string[]>([]);
  const pathname = usePathname();

  const PATH_MAP: Record<string, keyof Filters> = {
    "1": "txt",
    "2": "img",
    "3": "obj",
  };

  const CATEGORY_MAP: Record<string, string> = {
    poetry: "poésie",
    translation: "traduction littéraire",
    essays: "essais",
  };

  useEffect(() => {
    const foundKey = Object.keys(PATH_MAP).find((key) =>
      pathname.includes(key)
    );

    if (foundKey) {
      setFilterText(filters[PATH_MAP[foundKey]]);
    }
  }, [pathname]);

  return (
    <div className="flex justify-end w-full h-[70svh]  text-darkgrey ">
      <div className="flex flex-col gap-[2rem] pt-8 justify-start text-xl  border-r w-8 border-darkgrey  items-center">
        <p className="-rotate-90 hover:text-black transition-colors ease-in-out duration-150 ">
          toto
        </p>
        {filtertext.map((categoryname, i) => (
          <div key={i}>
            <p className=" -rotate-90 py-6 hover:text-black transition-colors ease-in-out duration-150">
              {categoryname}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
