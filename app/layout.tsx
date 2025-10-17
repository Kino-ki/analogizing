import type { Metadata } from "next";
import "./globals.css";
import NavigationGal from "@/components/navigation/NavigationGal";
import Menu from "@/components/navigation/Menu";
import DesktopFooter from "@/components/DesktopFooter";
import { Analytics } from "@vercel/analytics/next";
import "react-tooltip/dist/react-tooltip.css";

export const metadata: Metadata = {
  title: "Analogizing Portfolio | Creative Reseach Translation ",
  description:
    "Discover the work of Analogizing, a multidisciplinary artist in Montreal exploring collage, poetry, translation, and sculpture.",
  alternates: {
    canonical: "https://analogizing.art",
  },
  openGraph: {
    title: "Analogizing Portfolio | Creative Reseach Translation",
    description:
      "Analogizing is an artist based in Montreal whose practice spans collage, poetry, translation, and sculpture. Explore a portfolio that blends languages, forms, and identities into unique contemporary art.",
  },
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
            <div className="">
              <NavigationGal />
            </div>
            <div className="fixed lg:top-4 lg:right-1 z-10">
              <Menu />
            </div>
          </header>
          <div id="smooth-content">
            <main className="">
              {children}
              
              <Analytics />
            </main>
          </div>
          <footer className="">
            <DesktopFooter />{" "}
          </footer>
        </div>
      </body>
    </html>
  );
}
