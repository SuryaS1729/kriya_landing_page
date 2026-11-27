"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RoughNotation } from "react-rough-notation";
import { recoleta } from "@/fonts";

const scrollContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const scrollItem = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const Kriya = () => <span className="font-instrument text-xl font-medium italic text-cyan-800">kriya</span>;

export default function Story() {
  const [showGitaHighlight, setShowGitaHighlight] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) setShowGitaHighlight(true);
  }, [prefersReducedMotion]);

  return (
    <section id="story" className="px-6 pt-28 md:pt-36">
      <motion.div
        className="mx-auto max-w-[680px] selection:bg-blue-900/70 selection:text-white"
        variants={scrollContainer}
        initial={prefersReducedMotion ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.p variants={scrollItem} className="mb-4 text-center font-space-mono text-[11px] uppercase tracking-[0.22em] text-cyan-800/70">
          Why it exists
        </motion.p>
        <motion.h2 variants={scrollItem} className={`${recoleta.className} mb-10 text-center text-3xl text-gray-900 md:text-[2.5rem]`}>
          The story behind <span className="font-instrument italic text-cyan-800">kriya ...</span>
        </motion.h2>
        <div className="space-y-5 font-source-serif text-[18px] leading-[1.75] text-gray-700">
          <motion.p variants={scrollItem}>
            The seed for <Kriya /> was first inspired by{" "}
            <a href="https://x.com/ash1sh0kumar" target="_blank" rel="noopener noreferrer" className="text-cyan-800 hover:underline">
              @ash1sh0kumar
            </a>
            &apos;s Gitasay, and later, the{" "}
            <a href="https://x.com/indiainpixels" target="_blank" rel="noopener noreferrer" className="text-cyan-800 hover:underline">
              @indiainpixels
            </a>{" "}
            Hackathon reaffirmed my belief that many Indians today are seeking to reconnect with their roots. There’s an Indic
            renaissance quietly unfolding, a growing curiosity to understand our own philosophies in a modern context.
          </motion.p>
          <motion.p variants={scrollItem}>
            The goal was simple: to make the Bhagavad Gita accessible to everyone, especially millennials and Gen Z who are in
            the most active, fast-paced phases of their lives, on their phones, in a clean and modern interface.
          </motion.p>

          <motion.p variants={scrollItem} className="font-semibold italic text-cyan-800">
            <span className="font-instrument text-xl font-semibold text-cyan-800">kriya</span> means action.
          </motion.p>

          <motion.p variants={scrollItem}>
            In many Indian households, there&apos;s a subtle hesitation around reading ancient scriptures, as if they&apos;re
            meant only for one&apos;s post-retirement years, something to turn to after the rush of life has passed. I&apos;ve
            always disagreed with that.
          </motion.p>
          <motion.p variants={scrollItem}>
            Krishna and Arjuna didn&apos;t have their dialogue at leisure on a swing in their backyard. It happened on the
            battlefield of Kurukshetra, amidst action, confusion, and moral conflict.
          </motion.p>
          <motion.p
            variants={scrollItem}
            className="text-[20px] font-medium text-gray-900"
            onAnimationComplete={(definition) => {
              if (definition === "show") setShowGitaHighlight(true);
            }}
          >
            <RoughNotation type="underline" show={showGitaHighlight} color="#F0B078" strokeWidth={2} padding={2} animationDuration={1200} multiline>
              The Gita isn&apos;t meant to be read when life is calm, but when it&apos;s at its most chaotic.
            </RoughNotation>
          </motion.p>
          <motion.p variants={scrollItem}>
            That&apos;s what <Kriya /> stands for: bringing the wisdom of the Gita into the most actionable phase of your life. To
            not just read it, but to live it as you take on your own daily battles.
          </motion.p>
          <motion.p variants={scrollItem} className="pt-2 text-right font-instrument text-2xl italic text-[#2b4971]">
            — Surya
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
