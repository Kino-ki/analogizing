import type { Metadata } from "next";
import "./globals.css";
import NavigationGal from "@/components/navigation/NavigationGal";
import Menu from "@/components/navigation/Menu";
import DesktopFooter from "@/components/DesktopFooter";
import { Analytics } from "@vercel/analytics/next";
import "react-tooltip/dist/react-tooltip.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://analogizing.art"),
  title: "Analogizing Portfolio | Creative Reseach Translation ",
  description:
    "Analogizing is Loïs Crémier's portfolio of visual arts, research and translation.",
  icons: {
    icon: "/images/icons/favicon.svg",
  },
  keywords: [
    "montreal",
    "france",
    "art",
    "portfolio",
    "visual arts",
    "arts visuels",
    "quebec",
    "research",
    "recherche",
    "collage",
    "collages",
    "photo",
    "photography",
    "photographie",
    "translation",
    "traduction",
    "analogizing",
  ],
  alternates: {
    canonical: "https://analogizing.art",
  },
  openGraph: {
    title: "Analogizing Portfolio | Creative Reseach Translation",
    description:
      " Analogizing is Loïs Crémier's portfolio of visual arts, research and translation.",
    type: "website",
    url: "https://analogizing.art",
    images: [
      {
        url: "https://analogizing.art/images/og-image.png",
        width: 1500,
        height: 1500,
        alt: "Analogizing Portfolio | Creative Research Translation",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="63kVKzQ2edxBr-HDnaK2jLXsuNqAkVG184aN1WyNR5E"
        />
      </head>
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
