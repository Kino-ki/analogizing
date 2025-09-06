import { BioTypes } from "@/types/bioTypes";
import { PortableText } from "next-sanity";
import Image from "next/image";

type BioPageProps = {
  bioData: BioTypes;
};

export default function BioPage({ bioData }: BioPageProps) {
  const {
    firstImage,
    firstText,
    secondImage,
    secondText,
    optionalText,
    email,
  } = bioData;
  return (
    <div className="py-[5rem]">
      <section
        className="h-[75svh] bg-contain bg-no-repeat flex  px-[9%] "
        // style={{
        //   backgroundImage: `url(${firstImage}) , url(${firstImage})`,
        //   backgroundPosition: "-96% top, 116% top",
        //   backgroundRepeat: "no-repeat, no-repeat",
        // }}
      >
        <Image
          src={firstImage}
          alt="biography image 1"
          width={800}
          height={100}
        />
        <div className=" w-[55%]  my-auto ">
          <PortableText value={firstText} />
        </div>
      </section>
    </div>
  );
}
