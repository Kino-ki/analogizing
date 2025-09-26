"use client";

import { useEffect, useState } from "react";

export function useMousePosition(isOpen: boolean) {
  const [yPosition, setYPosition] = useState({ y: 0 });

  useEffect(() => {
    if (isOpen) {
      const updateMousePosition = (event: MouseEvent) => {
        setYPosition({ y: event.clientY });
      };

      window.addEventListener("mousemove", updateMousePosition);

      return () => {
        window.removeEventListener("mousemove", updateMousePosition);
      };
    }
  }, [isOpen]);

  return yPosition;
}
