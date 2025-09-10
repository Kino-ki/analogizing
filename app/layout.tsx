import type { Metadata } from "next";
import "./globals.css";
import NavigationGal from "@/components/navigation/NavigationGal";
import Menu from "@/components/navigation/Menu";
import DesktopFooter from "@/components/Desktop Footer";
import FiltersBar from "@/components/FiltersBar";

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
            <div className="fixed lg:top-4 lg:right-1 z-40">
              <Menu />
            </div>
          </header>
          <div id="smooth-content">
            <main className="">{children}</main>
          </div>
          <footer className="">
            <DesktopFooter />{" "}
          </footer>
        </div>
      </body>
    </html>
  );
}
