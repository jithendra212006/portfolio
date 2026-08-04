"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, ArrowUpRight, ChevronRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { id: "about", label: "About", type: "panel" },
  { id: "work", label: "Work", type: "scroll" },
  { id: "contact", label: "Contact", type: "scroll" },
  { id: "resume", label: "Resume", type: "link", url: "/resume.pdf" },
];

const panelTransition = { duration: 0.35, ease: [0.22, 1, 0.36, 1] };

function AboutPanel() {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
      <img
        src="/profile2.jpeg"
        alt="Jithendra"
        className="h-32 w-32 flex-shrink-0 rounded-2xl object-cover sm:h-36 sm:w-36"
      />
      <div className="flex-1">
        <p className="text-sm leading-relaxed text-muted-foreground">
          I design and build calm, fast products — from full-stack React/Next.js
          systems to GenAI-powered tools people actually enjoy using.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Currently deep in Generative AI integration — prompt engineering,
          embeddings, and shipping AI features into real Next.js apps.
        </p>

        <p
          className="mt-4 -rotate-2 text-3xl text-foreground"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          Jithendra
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=jithendra.mudigonda@gmail.com&su=Portfolio%20Inquiry"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="h-3.5 w-3.5" />
            hello@jithendra.dev
          </a>

          <a
            href="https://www.linkedin.com/in/jithendra-mudigonda-932397327/"
            target="_blank"
            rel="noreferrer"
            data-cursor
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

const PANEL_CONTENT = {
  about: <AboutPanel />,
};

export default function Navbar() {
  const [openPanel, setOpenPanel] = useState(null);
  const scrollRef = useRef(null);
  const [showArrow, setShowArrow] = useState(true);

  // Checks if the user has scrolled to the end of the links
  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      // Hide the arrow if we are within 10px of the right edge
      setShowArrow(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  // Run once on mount and listen for window resizes
  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const handleLinkClick = (link) => () => {
    if (link.type === "link") {
      window.open(link.url, "_blank");
      return;
    }

    if (link.type === "scroll") {
      setOpenPanel(null);
      document
        .getElementById(link.id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setOpenPanel((prev) => (prev === link.id ? null : link.id));
  };

  return (
    <>
      <AnimatePresence>
        {openPanel && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={panelTransition}
            onClick={() => setOpenPanel(null)}
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4">
        <motion.nav
          layout
          transition={panelTransition}
          className="pointer-events-auto mt-4 inline-flex max-w-[calc(100vw-2rem)] flex-col items-stretch overflow-hidden rounded-[28px] border border-border/80 bg-background/95 shadow-[var(--shadow-lift)] backdrop-blur-xl"
        >
          <motion.div
            layout="position"
            className="flex w-full items-center justify-between gap-2 px-3 py-2"
          >
            {/* Scrollable Links Container */}
            <div
              ref={scrollRef}
              onScroll={checkScroll}
              className="flex flex-1 items-center gap-1 overflow-x-auto whitespace-nowrap [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] sm:[mask-image:none] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              <a
                href="#top"
                data-cursor
                className="mr-1 flex items-center gap-1.5 rounded-full px-2 py-1.5 text-sm font-semibold tracking-tight hover:text-foreground sm:gap-2 sm:px-3"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-accent" />
                Jithendra
              </a>

              <span className="mx-1 hidden h-4 w-px shrink-0 bg-border sm:block" />

              {LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={handleLinkClick(link)}
                  data-cursor
                  className={`relative rounded-full px-2.5 py-1.5 text-sm transition-colors duration-300 sm:px-3 ${
                    openPanel === link.id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {openPanel === link.id && (
                    <motion.span
                      layoutId="active-pill"
                      transition={panelTransition}
                      className="absolute inset-0 rounded-full bg-accent/20"
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </button>
              ))}
            </div>

            {/* Slide Indicator Arrow */}
            <div
              className={`flex shrink-0 items-center justify-center transition-opacity duration-300 sm:hidden ${
                showArrow ? "opacity-100" : "opacity-0"
              }`}
            >
              <ChevronRight
                size={16}
                className="animate-pulse text-muted-foreground"
              />
            </div>

            {/* Theme Toggle Divider */}
            <div className="flex shrink-0 items-center gap-1 pl-1">
              <span className="mx-1 h-4 w-px bg-border" />
              <ThemeToggle />
            </div>
          </motion.div>

          <AnimatePresence initial={false} mode="popLayout">
            {openPanel && (
              <motion.div
                key={openPanel}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={panelTransition}
              >
                <div className="w-[min(560px,88vw)] border-t border-border/60 px-6 py-6">
                  {PANEL_CONTENT[openPanel]}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </header>
    </>
  );
}
