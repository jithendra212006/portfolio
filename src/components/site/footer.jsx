"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// -----------------------------------------------------------------------

const AGENTS = [
  {
    name: "Scout",
    image: "/f1.png",
    message: "I found the first clue.",
  },
  {
    name: "Forge",
    image: "/f2.png",
    message: "Hope still burns.",
  },
  {
    name: "Quill",
    image: "/f3.png",
    message: "Every secret leaves a trail.",
  },
  {
    name: "Nova",
    image: "/f4.png",
    message: "I'll guard the path ahead.",
  },
  {
    name: "Rune",
    image: "/f5.png",
    message: "I've seen what's next.",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className={`${jakarta.className} w-full border-t border-neutral-200 bg-neutral-50 px-6 py-4 dark:border-neutral-800 dark:bg-neutral-950`}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        {/* Left */}
        <p className="flex flex-wrap items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
          <span className="text-pink-500">&#10022;</span>
          <span>&copy; {year} Jithendra</span>
          <span className="text-pink-500">&#10022;</span>
        </p>

        {/* Right */}
        <div className="flex items-end gap-0">
          {AGENTS.map((agent) => (
            <div
              key={agent.name}
              className="group relative flex flex-col items-center"
            >
              {/* Speech Bubble */}
              <div
                className="
          pointer-events-none
          absolute
          -top-16
          left-1/2
          w-40
          -translate-x-1/2
          scale-95
          rounded-xl
          bg-white
          px-3
          py-2
          text-center
          text-xs
          text-neutral-700
          shadow-lg
          opacity-0
          transition-all
          duration-300
          group-hover:-translate-y-2
          group-hover:scale-100
          group-hover:opacity-100
          dark:bg-neutral-900
          dark:text-neutral-200
        "
              >
                {agent.message}

                {/* Bubble Arrow */}
                <div
                  className="
            absolute
            left-1/2
            top-full
            h-3
            w-3
            -translate-x-1/2
            rotate-45
            bg-white
            dark:bg-neutral-900
          "
                />
              </div>

              {/* Character */}
              <img
                src={agent.image}
                alt={agent.name}
                className="
          h-16
          w-auto
          object-contain
          transition-all
          duration-300
          group-hover:-translate-y-2
          group-hover:scale-110
        "
              />

              {/* Name */}
              <span className="mt-0 text-xs font-medium text-neutral-500">
                {agent.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
