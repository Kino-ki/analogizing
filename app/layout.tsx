import type { Metadata } from "next";
import "./globals.css";
import NavigationGal from "@/components/navigation/NavigationGal";
import Menu from "@/components/navigation/Menu";
import DesktopFooter from "@/components/DesktopFooter";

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
            <div className="fixed top-2 lg:top-8 left-0 z-20">
              <NavigationGal />
            </div>
            <div className="fixed lg:top-4 lg:right-1 z-10">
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
