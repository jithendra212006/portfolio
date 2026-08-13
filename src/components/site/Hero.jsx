"use client";

import { motion } from "motion/react";
import TechStack from "./stack";
import Folder from "./Folder";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20 pb-20 sm:pt-25">
      <div
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[420px] w-[620px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--color-accent-soft)" }}
      />

      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/70 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur-xl"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Full Stack &amp; GenAI Engineer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease }}
            className="max-w-xl text-[clamp(2.25rem,5.2vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-foreground"
          >
            Software that thinks,{" "}
            <span
              className="italic text-muted-foreground"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              quietly.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            Systems, interfaces and AI that stay out of the way until the moment
            they&apos;re needed — then feel obvious.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease }}
            className="mt-12 flex flex-wrap items-end gap-x-16 gap-y-12"
          >
            <div>
              <TechStack />
            </div>

            <div className="flex flex-col items-center justify-center ml-5">
              <Folder
                color="#a4d4f4"
                size={1.2}
                label="Certifications"
                items={[
                  <a
                    key="1"
                    href="/python certificate.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="block h-full w-full"
                  >
                    <img
                      src="/python.png"
                      alt="Python Certificate"
                      className="h-full w-full rounded-[10px] object-cover"
                    />
                  </a>,
                  // <a
                  //   key="2"
                  //   href="/genai-certificate.pdf"
                  //   target="_blank"
                  //   rel="noopener noreferrer"
                  //   onClick={(e) => e.stopPropagation()}
                  //   className="block h-full w-full"
                  // >
                  //   <img
                  //     src="/genai.png"
                  //     alt="GenAI Certificate"
                  //     className="h-full w-full rounded-[10px] object-cover"
                  //   />
                  // </a>,
                  // <a
                  //   key="3"
                  //   href="/frontend-certificate.pdf"
                  //   target="_blank"
                  //   rel="noopener noreferrer"
                  //   onClick={(e) => e.stopPropagation()}
                  //   className="block h-full w-full"
                  // >
                  //   <img
                  //     src="/frontend.png"
                  //     alt="Frontend Certificate"
                  //     className="h-full w-full rounded-[10px] object-cover"
                  //   />
                  // </a>,
                ]}
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative mx-auto mt-16 w-full max-w-[560px] lg:max-w-[640px]"
        >
          <motion.img
            src="/boy.png"
            alt="Pixel art illustration of a developer coding"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            draggable={false}
            className="w-full pointer-events-none select-none transform-gpu"
          />
        </motion.div>
      </div>
    </section>
  );
}
