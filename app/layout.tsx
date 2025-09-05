import type { Metadata } from "next";
import "./globals.css";
import NavigationGal from "@/components/NavigationGal";
import MenuDesktop from "@/components/MenuDesktop";

export const metadata: Metadata = {
  title: "Analogizing",
  description: "Analogizing artist portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-campton md:text-2xl relative ">
        <div id="smooth-wrapper relative">
          <header className="">
            <div className="fixed top-8 left-0 z-40">
              <NavigationGal />
            </div>
            <div className="fixed top-4 right-1 z-40">
              <MenuDesktop />
            </div>
          </header>
          <div id="smooth-content">
            <main>{children}</main>
          </div>
          <footer className="fixed bottom-0"></footer>
        </div>
      </body>
    </html>
  );
}
