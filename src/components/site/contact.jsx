"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { Icon } from "@iconify/react";
import { Caveat } from "next/font/google";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Contact() {
  const email = "yourmail@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    alert("Email copied!");
  };

  return (
    <section
      id="contact"
      className={`${jakarta.className} border-t border-neutral-200 bg-neutral-50 px-6 py-24 dark:border-neutral-800 dark:bg-neutral-950`}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        {/* Top Label */}
        <p className="text-xs uppercase tracking-[0.35em] text-neutral-400">
          CONTACT
        </p>

        {/* Status Badge */}
        <div className="mt-8 rounded-full border border-pink-300 px-5 py-2 text-sm text-neutral-600 dark:text-neutral-300">
          <span className="mr-2 text-pink-500">●</span>
          Open to internships, collaborations & exciting projects.
        </div>

        {/* Heading */}
        <h2 className="text-center text-5xl font-bold leading-[1.15] md:text-7xl">
          Let&apos;s build something
          <br />
          <span
            className={`${caveat.className} inline-block pt-2 pr-2 bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 bg-clip-text text-transparent`}
          >
            thoughtful
          </span>{" "}
          together
        </h2>

        {/* Email */}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=jithendra.mudigonda@gmail.com&su=Portfolio%20Inquiry"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 inline-flex items-center gap-3 rounded-full border border-neutral-200 bg-white px-6 py-3 transition-all duration-300 hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
        >
          <span>jithendra.mudigonda@gmail.com</span>
        </a>

        {/* Social */}
        <p className="mt-16 text-xs uppercase tracking-[0.35em] text-neutral-400">
          ALSO FIND ME ON
        </p>

        <div className="mt-6 flex items-center gap-5">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/jithendra-mudigonda-932397327/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
          >
            <Icon icon="logos:linkedin-icon" width="20" />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/jithendra212006"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
          >
            <Icon
              icon="mdi:github"
              className="text-black dark:text-white"
              width={20}
            />
          </a>

          {/* LeetCode */}
          <a
            href="https://leetcode.com/u/Jithendra21/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
          >
            <Icon icon="simple-icons:leetcode" width="20" />
          </a>
        </div>
      </div>
    </section>
  );
}
