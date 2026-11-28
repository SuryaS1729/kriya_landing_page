"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { RoughNotation } from "react-rough-notation";
import DownloadButtons from "@/components/DownloadButtons";
import { recoleta } from "@/fonts";
import { GITHUB_URL, LOGO_URL } from "@/lib/constants";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const [showAnnotation, setShowAnnotation] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setShowAnnotation(true);
      return;
    }
    // Fallback in case onAnimationComplete doesn't fire (e.g. background tab).
    // Container stagger finishes ~1.06s, so 1.5s keeps sequencing intact.
    const t = setTimeout(() => setShowAnnotation(true), 1500);
    return () => clearTimeout(t);
  }, [prefersReducedMotion]);

  return (
    <div className="relative w-full bg-cover bg-center bg-[url('/assets/9.webp')] md:bg-[url('/assets/6.webp')]">
      <div aria-hidden="true" className="absolute inset-0 hidden bg-white/30 md:block" />
      <div aria-hidden="true" className="absolute right-0 top-0 h-[45%] w-[85%] bg-gradient-to-bl from-white/70 via-white/35 to-transparent md:hidden" />
      {/* Mirror wash on the left so the dark bird marks don't pull focus from the title. */}
      <div aria-hidden="true" className="absolute left-0 top-0 h-[40%] w-[60%] bg-gradient-to-br from-white/75 via-white/40 to-transparent md:hidden" />

      <nav className="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-[1100px] items-center justify-end gap-5 px-6 py-5 font-space-mono text-[12px] tracking-wide text-[#2b4971]/80">
        <a href="#how-it-works" className="hidden transition-colors hover:text-[#2b4971] sm:inline">
          how it works
        </a>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#2b4971]">
          github
        </a>
        <Link href="/donate" className="rounded-full border border-[#2b4971]/20 bg-white/40 px-3 py-1 backdrop-blur-sm transition-colors hover:bg-white/70 hover:text-[#2b4971]">
          support
        </Link>
      </nav>

      <div className="relative mx-auto flex min-h-screen max-w-[1100px] flex-col items-center justify-center p-6 pt-30 md:pt-6">
        <div className="w-full max-w-[980px] overflow-hidden md:rounded-3xl md:border md:border-gray-500/10 md:bg-white/[0.14] md:p-10 md:shadow-2xl md:shadow-black/10 md:backdrop-blur-sm">
          <main className="z-50 flex w-full flex-col items-center justify-center gap-8 md:flex-row md:gap-24">
            <motion.div
              className="w-full max-w-[450px] text-center md:w-[50%] md:text-left"
              variants={container}
              initial={prefersReducedMotion ? "show" : "hidden"}
              animate="show"
              onAnimationComplete={() => setShowAnnotation(true)}
            >
              <motion.div variants={item} className="mb-6 flex items-center justify-center text-3xl font-semibold md:justify-start">
                <Image src={LOGO_URL} alt="Kriya" width={60} height={60} className="mr-3 rotate-[-9deg] rounded-[14px] shadow-sm" priority />
                <span className="inline font-instrument font-medium italic tracking-normal text-cyan-800 md:hidden">kriya</span>
              </motion.div>
              <motion.h1 variants={item} className={`${recoleta.className} mb-4 text-[1.93rem] leading-tight text-gray-900 md:text-[2.46rem]`}>
                Get{" "}
                <RoughNotation
                  type="underline"
                  show={showAnnotation}
                  color="#F0B078"
                  strokeWidth={2.5}
                  padding={2}
                  animationDuration={1200}
                  multiline
                >
                  Spiritually Productive
                </RoughNotation>
              </motion.h1>
              <motion.p variants={item} className="mb-2 text-base leading-relaxed text-gray-600">
                <span className="font-instrument text-xl font-semibold italic tracking-normal text-cyan-800">kriya</span> is a to-do
                list with the Bhagavad Gita woven in. Every task you complete unlocks the next shloka.
              </motion.p>
              <motion.p variants={item} className="text-base leading-relaxed text-gray-600">
                Plan your day, one mindful task at a time.
              </motion.p>
              <motion.div variants={item}>
                <DownloadButtons />
              </motion.div>
              <motion.p variants={item} className="mt-1 inline-flex items-center whitespace-nowrap rounded-full border border-[#4A6484]/15 px-3 py-1 text-center font-space-mono text-[10px] tracking-wide text-gray-600 sm:text-[11px]">
                free forever · offline · no signup ·{" "}
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="ml-1 transition-colors hover:text-cyan-800">
                  open source
                </a>
              </motion.p>
            </motion.div>
            <div className="hero-video-enter mt-6 w-full max-w-[350px] flex-none md:mt-0">
              <video
                src="https://pub-4862ee5d51df47c4849ba812da5460ff.r2.dev/demovideofinal.mp4"
                poster="https://pub-4862ee5d51df47c4849ba812da5460ff.r2.dev/frame.webp"
                className="h-auto w-full rounded-xl shadow-lg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Kriya app preview: a shloka above today's task list"
              />
            </div>
          </main>
        </div>

        <a
          href="#how-it-works"
          aria-label="Scroll to how it works"
          className="kriya-bob mt-10 hidden text-[rgba(37,188,208,0.8)] md:block"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m7 6 5 5 5-5" />
            <path d="m7 13 5 5 5-5" />
          </svg>
        </a>
      </div>
    </div>
  );
}
