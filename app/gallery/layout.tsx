import Filters from "@/components/Filters";

export default function GalleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex py-[5rem]">
      <section className=" w-1/11 ">
        <Filters />
      </section>
      <section className=" w-full ">{children} </section>
    </div>
  );
}
