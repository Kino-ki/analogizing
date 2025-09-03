import type { Metadata } from "next";
import "./globals.css";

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
      <body className="font-campton md:text-2xl ">
        <div id="smooth-wrapper relative">
          <header className="fixed top-0 right-3">burger menu</header>
          <div id="smooth-content">
            <main>{children}</main>
          </div>
          <footer className="fixed bottom-0"></footer>
        </div>
      </body>
    </html>
  );
}
