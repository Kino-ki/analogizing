type MarqueeRowProps = {
  textArr: string[];
  hovered: boolean;
};

export default function MarqueeRow({ textArr, hovered }: MarqueeRowProps) {
  return (
    <div
      className={`flex gap-20 animate-marquee border-y border-darkgrey/30 py-2 text-base lg:text-xl transition-opacity ease-in-out delay-150 ${
        hovered ? "opacity-90" : "opacity-0"
      }`}
    >
      {textArr
        .concat(textArr)
        .concat(textArr)
        .map((t, i) => (
          <p key={i}>{t}</p>
        ))}
    </div>
  );
}
