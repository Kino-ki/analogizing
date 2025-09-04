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
  setSelectedFilter: React.Dispatch<React.SetStateAction<string>>;
};
export default function FiltersDisplay({
  setSelectedFilter,
  filters,
}: FiltersDisplayProps) {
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
      <div className=" pt-8 pb-60 flex flex-col justify-center text-base  border-r w-8 border-darkgrey  items-center">
        <div className="flex gap-[3rem] -rotate-90 pt-5   ">
          {filtertext.map((categoryname, i) => (
            <div key={i} className=" flex  ">
              <button
                type="button"
                value={categoryname}
                onClick={() => setSelectedFilter(categoryname)}
                className="   tracking-widest leading-5 pt-2  hover:text-black transition-colors ease-in-out duration-150"
              >
                {categoryname}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
