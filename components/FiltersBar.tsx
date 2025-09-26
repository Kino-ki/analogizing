"use client";

type FiltersDisplayProps = {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
};
export default function FiltersBar({
  categories,
  selected,
  onSelect,
}: FiltersDisplayProps) {
  const pageCategory = categories[categories.length - 1]?.toLowerCase();

  const handleFilter = (e: string) => {
    const filterInput = e.toLowerCase();
    onSelect(filterInput === pageCategory ? "all" : filterInput);
  };

  return (
    <div>
      <div className="md:flex hidden justify-end w-full h-[70svh]  text-darkgrey ">
        <div className="  flex flex-col justify-start text-base border-r w-8 border-darkgrey/50   items-end ">
          <div className="flex gap-[2rem] pb-8 origin-right md:-rotate-90  ">
            {categories.map((category, i) => (
              <div key={i} className=" flex   ">
                <button
                  type="button"
                  value={category}
                  onClick={() => handleFilter(category)}
                  className={[
                    "tracking-widest leading-5 pt-2 text-nowrap font-urbanist font-n transition-colors ease-in-out duration-150 hover:text-black cursor-pointer",
                    // Active if explicitly selected, OR if we're in "all" mode and this is the page's "All" label
                    category.toLowerCase() === selected.toLowerCase() ||
                    (selected === "all" &&
                      category.toLowerCase() === pageCategory)
                      ? "text-black"
                      : "",
                  ].join(" ")}
                >
                  {category}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="md:hidden w-full flex justify-evenly h-full shadow-xs text-darkgrey  bg-lightgrey py-3">
        {categories.toReversed().map((category, i) => (
          <div key={i} className=" flex   ">
            <button
              type="button"
              value={category}
              onClick={() => handleFilter(category)}
              className={[
                "tracking-widest leading-5 pt-2 text-base font-normal text-nowrap font-urbanist transition-colors ease-in-out duration-150 hover:text-black",
                // Active if explicitly selected, OR if we're in "all" mode and this is the page's "All" label
                category.toLowerCase() === selected.toLowerCase() ||
                (selected === "all" && category.toLowerCase() === pageCategory)
                  ? "text-black"
                  : "",
              ].join(" ")}
            >
              {category}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
