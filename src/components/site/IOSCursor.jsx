"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function IOSCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [hoveredRect, setHoveredRect] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      const target = e.target.closest("[data-magnetic]");
      if (target) {
        const rect = target.getBoundingClientRect();
        setHoveredRect({
          width: rect.width + 24,
          height: rect.height + 16,
          left: rect.left - 12,
          top: rect.top - 8,
        });
      } else {
        setHoveredRect(null);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const isHovering = hoveredRect !== null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[99999] bg-neutral-500/40 dark:bg-neutral-100/40 hidden md:block"
      animate={{
        x: isHovering ? hoveredRect.left : mousePosition.x - 8,
        y: isHovering ? hoveredRect.top : mousePosition.y - 8,
        width: isHovering ? hoveredRect.width : 16,
        height: isHovering ? hoveredRect.height : 16,
        borderRadius: isHovering ? 12 : 16,
      }}
      transition={{
        type: "spring",
        damping: 25,
        stiffness: 350,
        mass: 0.5,
      }}
    />
  );
}
