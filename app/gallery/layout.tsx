import FiltersParent from "@/components/FiltersParent";


export default async function GalleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <div className="flex py-[5rem]">
      <section className=" w-[8%] ">
        <FiltersParent  />
      </section>
      <section className=" w-full ">{children} </section>
    </div>
  );
}
