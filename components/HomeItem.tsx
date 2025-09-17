"use client";

import MarqueeRow from "./MarqueeRow";

type HomeItemProps = {
  href: string;
  hoverKey: string;
  textArr: string[];
  FigureComponent?: React.ComponentType<{ hovered: boolean }>;
  divClass?: string;
  imageClass?: string;
  imagedivClass?: string;
  hovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
};

export default function HomeItem({
  href,
  textArr,
  divClass,
  imagedivClass,
  FigureComponent,
  hovered,
  onMouseEnter,
  onMouseLeave,
}: HomeItemProps) {
  return (
    <a
      href={href}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`flex flex-col justify-end  lg:justify-between items-center lg:w-1/3  lg:h-full h-1/3 lg:py-10  overflow-hidden ${divClass} `}
    >
      <MarqueeRow textArr={textArr} hovered={hovered} />
      <div
        className={`relative flex  flex-col justify-center items-center ${imagedivClass ? imagedivClass : "w-[40%]  md:w-1/3 lg:w-1/2 h-4/5"}`}
      >
        {FigureComponent && <FigureComponent hovered={hovered} />}
      </div>
      <div className="hidden lg:flex">
        <MarqueeRow textArr={textArr} hovered={hovered} />
      </div>
    </a>
  );
}
