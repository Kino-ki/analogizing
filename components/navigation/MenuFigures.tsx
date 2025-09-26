"use client";

type MenuFiguresProps = {
  itemHovered: string | null;
};

export default function MenuFigures({ itemHovered }: MenuFiguresProps) {
  return (
    <div>
      {itemHovered?.toLowerCase() === "txt" && (
        <svg
          viewBox="0 0 400 400"
          className="w-[90%] xl:w-full overflow-visible rotate-[1.91rad]"
        >
          <line
            x1="0"
            y1="200"
            x2="400"
            y2="200"
            stroke="black"
            strokeWidth="4"
          />
        </svg>
      )}
      {itemHovered?.toLowerCase() === "img" && (
        <svg
          viewBox="0 0 400 400"
          fill="none"
          className=" lg:w-full h-full mx-auto overflow-visible"
        >
          <rect
            x="50"
            y="50"
            width="300"
            height="300"
            stroke="black"
            strokeWidth="4"
          />
        </svg>
      )}

      {itemHovered?.toLowerCase() === "obj" && (
        <svg
          viewBox="0 0 250 250"
          className=" scale-125 lg:scale-150 h-full w-full   "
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
                strokeWidth={2}
                transform="skewY(30)"
              />
              <rect
                width="21"
                height="24"
                fill="#E5E5E5"
                stroke="#191919"
                transform="skewY(-30) translate(21 24.3)"
              />
              <rect
                width="21"
                height="21"
                fill="#E5E5E5"
                stroke="#191919"
                strokeWidth={2}
                transform="scale(1.41,.81) rotate(45) translate(0 -21)"
              />
            </g>
          </defs>
          {/* -------------bottom -------------------------- */}
          <use href="#cube" x="101" y="112" />
          <use href="#cube" x="80" y="124" />
          <use href="#cube" x="122" y="124" />
          <use href="#cube" x="101" y="136" />
          <use href="#cube" x="59" y="136" />
          <use href="#cube" x="143" y="136" />
          <use href="#cube" x="122" y="148" />
          <use href="#cube" x="80" y="148" />
          <use href="#cube" x="101" y="160" />

          {/* -------------middle -------------------------- */}

          <use href="#cube" x="101" y="88" />
          <use href="#cube" x="80" y="100" />
          <use href="#cube" x="122" y="100" />
          <use href="#cube" x="101" y="112" />
          <use href="#cube" x="59" y="112" />
          <use href="#cube" x="143" y="112" />
          <use href="#cube" x="122" y="124" />
          <use href="#cube" x="80" y="124" />
          <use href="#cube" x="101" y="136" />

          {/* -------------upper -------------------------- */}

          <use href="#cube" x="101" y="64" />
          <use href="#cube" x="80" y="76" />
          <use href="#cube" x="122" y="76" />
          <use href="#cube" x="101" y="88" />
          <use href="#cube" x="59" y="88" />
          <use href="#cube" x="143" y="88" />
          <use href="#cube" x="122" y="100" />
          <use href="#cube" x="80" y="100" />
          <use href="#cube" x="101" y="112" />
        </svg>
      )}
    </div>
  );
}
