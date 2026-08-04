"use client";

import { useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Caveat } from "next/font/google";
import {
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiNextdotjs,
} from "react-icons/si";
import { FaHtml5, FaCss3Alt } from "react-icons/fa";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"],
});

const STACK = [
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Express", icon: SiExpress, color: "#000000", darkColor: "#FFFFFF" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339939" },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#000000",
    darkColor: "#FFFFFF",
  },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
];

function StackIcon({ item, mouseX, mouseY }) {
  const ref = useRef(null);
  const bounds = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updateBounds = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        bounds.current = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      }
    };

    updateBounds();
    window.addEventListener("resize", updateBounds);
    window.addEventListener("scroll", updateBounds);
    return () => {
      window.removeEventListener("resize", updateBounds);
      window.removeEventListener("scroll", updateBounds);
    };
  }, []);

  // CHANGED: Increased the radius so the mouse affects 3-4 icons at once, creating a wave
  const DISTANCE_LIMIT = 150;
  // CHANGED: Increased the strength so they push further away
  const REPULSION_STRENGTH = 0.8;

  const xSync = useTransform(() => {
    if (mouseX.get() === Infinity) return 0;
    const dx = mouseX.get() - bounds.current.x;
    const dy = mouseY.get() - bounds.current.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < DISTANCE_LIMIT) {
      const force = (DISTANCE_LIMIT - distance) / DISTANCE_LIMIT;
      return -dx * force * REPULSION_STRENGTH;
    }
    return 0;
  });

  const ySync = useTransform(() => {
    if (mouseY.get() === Infinity) return 0;
    const dx = mouseX.get() - bounds.current.x;
    const dy = mouseY.get() - bounds.current.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < DISTANCE_LIMIT) {
      const force = (DISTANCE_LIMIT - distance) / DISTANCE_LIMIT;
      return -dy * force * REPULSION_STRENGTH;
    }
    return 0;
  });

  // CHANGED: Lowered damping and increased mass slightly for a more "fluid/bouncy" feel
  const springConfig = { damping: 15, stiffness: 300, mass: 0.8 };
  const x = useSpring(xSync, springConfig);
  const y = useSpring(ySync, springConfig);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-neutral-200/60 transition-all first:ml-0 -ml-3 hover:z-10 dark:bg-neutral-900 dark:ring-neutral-800"
    >
      <item.icon
        className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
        style={{ color: item.color }}
      />

      <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 scale-0 rounded-md bg-neutral-900 px-2 py-1 text-xs text-white opacity-0 transition-all group-hover:scale-100 group-hover:opacity-100 dark:bg-white dark:text-neutral-900">
        {item.name}
      </span>
    </motion.div>
  );
}

export default function TechStack() {
  const mouseX = useMotionValue(Infinity);
  const mouseY = useMotionValue(Infinity);

  return (
    <section
      className="flex w-full items-start py-4"
      onMouseMove={(e) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }}
      onMouseLeave={() => {
        mouseX.set(Infinity);
        mouseY.set(Infinity);
      }}
    >
      <div className="flex flex-col items-start gap-3">
        {/* REMOVED ml-5 here so it aligns perfectly with the paragraph */}
        <h3
          className={`${caveat.className} text-2xl text-neutral-400 dark:text-neutral-500`}
        >
          My stack
        </h3>

        {/* ADDED flex-wrap so icons gracefully drop to a new line on tiny phones */}
        <div className="flex flex-wrap items-center">
          {STACK.map((item) => (
            <StackIcon
              key={item.name}
              item={item}
              mouseX={mouseX}
              mouseY={mouseY}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
