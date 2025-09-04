export default async function WorksPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex ">
      <section className=" ">{children} </section>
    </div>
  );
}
