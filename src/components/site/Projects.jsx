"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const PROJECTS = [
  {
    title: "AI Code Reviewer",
    tags: ["Next.js", "Gemini", "MongoDB"],
    image: "/AI.png",
    tint: "#F3F3F3",
    points: [
      "Reviews code with AI.",
      "Inline suggestions.",
      "Authentication with Clerk.",
    ],
  },
  {
    title: "Satya Constructions",
    tags: ["Client", "SEO", "CMS"],
    image: "/home.png",
    tint: "#FAF6F0",
    points: [
      "Premium company website.",
      "Project gallery.",
      "Optimized performance.",
    ],
  },
];

function Card({ project, index }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);

  return (
    <div
      ref={ref}
      // CHANGED: Moved from top-32 to top-28 to save vertical space
      className="sticky top-28 flex h-screen items-center justify-center md:top-24"
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        style={{ scale, y }}
        className={`grid w-[92%] max-w-7xl overflow-hidden rounded-[32px] border border-neutral-200 bg-white shadow-2xl dark:border-white/10 dark:bg-neutral-800 dark:shadow-[0_0_40px_rgba(0,0,0,0.8)] md:grid-cols-2 md:rounded-[40px] ${
          index % 2 ? "md:[&>div:first-child]:order-2" : ""
        }`}
      >
        {/* CHANGED: Shrunk mobile image height to h-44 (176px) */}
        <div
          className="relative flex h-44 overflow-hidden sm:h-64 md:h-auto"
          style={{ background: project.tint }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* CHANGED: Tighter padding (p-5) on mobile */}
        <div className="flex flex-col justify-center p-5 md:p-14">
          <div className="mb-3 flex flex-wrap gap-2 md:mb-5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border px-2.5 py-0.5 text-[10px] font-medium dark:border-neutral-700 md:px-3 md:py-1 md:text-xs"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CHANGED: Smaller title on mobile (text-2xl) */}
          <h2 className="text-2xl font-bold tracking-tight md:text-5xl">
            {project.title}
          </h2>

          {/* CHANGED: Tighter line height, smaller text, and smaller gaps on mobile */}
          <ul className="mt-4 space-y-2 text-[13px] leading-snug text-neutral-600 dark:text-neutral-300 md:mt-8 md:space-y-4 md:text-base">
            {project.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 md:gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500 md:mt-2 md:h-2 md:w-2"></span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* CHANGED: Smaller buttons with tighter padding on mobile */}
          <div className="mt-6 flex flex-wrap gap-2 md:mt-10 md:gap-3">
            <button className="rounded-full bg-black px-4 py-2 text-[11px] font-medium text-white dark:bg-white dark:text-black md:px-5 md:py-3 md:text-sm">
              Live Demo
            </button>
            <button className="flex items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] font-medium dark:border-neutral-700 md:px-5 md:py-3 md:text-sm">
              <SiGithub size={14} className="md:h-4 md:w-4" />
              Github
            </button>
            <button className="flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-medium md:px-5 md:py-3 md:text-sm">
              Case Study
              <ArrowUpRight size={14} className="md:h-4 md:w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="work"
      className={`${jakarta.className} relative pt-20`}
      style={{
        height: `calc(${PROJECTS.length * 100}vh + 120px)`,
      }}
    >
      {/* CHANGED: Moved from top-24 to top-20 to pull the text higher up the screen */}
      <div className="sticky top-20 z-10 mx-auto mb-4 max-w-7xl px-6 md:top-12">
        <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-neutral-400 md:text-xs">
          SELECTED WORK
        </p>
      </div>

      {PROJECTS.map((project, index) => (
        <Card key={project.title} project={project} index={index} />
      ))}
    </section>
  );
}
