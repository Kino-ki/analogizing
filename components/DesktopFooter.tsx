"use client";

import insta from "@/public/images/icons/instagram.png";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Tooltip } from "react-tooltip";

export default function DesktopFooter() {
  const pathname = usePathname();
  const isHome = pathname.includes("/home");
  const [copied, setCopied] = useState(false);

  const ClipboardCopy = async () => {
    try {
      await navigator.clipboard.writeText("analogizing@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  return (
    <div
      className={` ${!isHome ? "fixed bottom-0" : "hidden"}  w-full  border-t bg-lightgrey border-darkgrey/80 flex justify-end px-5 md:px-10 overflow-hidden`}
    >
      <div className="flex gap-3 md:gap-5 py-2">
        <button
          onClick={ClipboardCopy}
          type="button"
          aria-label="Copy email address to clipboard"
          data-tooltip-id="email"
          className="text-sm  lg:text-base flex flex-col justify-center hover:underline cursor-pointer"
        >
          analogizing@gmail.com
        </button>
        <a
          href={"https://www.instagram.com/ana.logizing/"}
          target="_blank"
          rel="external"
        >
          <Image src={insta} alt="instagram logo" width={30} height={30} />
        </a>
      </div>
      <Tooltip
        id="email"
        isOpen={copied}
        content="adresse copiée"
        place="top-end"
        style={{
          backgroundColor: "#D9D9D9",
          color: "#000000",
          fontFamily: "campton",
          borderRadius: "25px",
          fontSize: "1rem",
        }}
      />
    </div>
  );
}
