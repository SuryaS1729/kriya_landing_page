"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { recoleta } from "@/fonts";
import { ADD_TASKS_VIDEO_URL, COMPLETE_TASKS_VIDEO_URL, VOICE_VIDEO_URL } from "@/lib/constants";
import Reveal from "@/components/Reveal";

const FEATURES = [
  {
    title: "Add your tasks",
    body: "Create your daily to-do list just like any other task app. Separate tasks with a full stop to add several at once.",
    video: ADD_TASKS_VIDEO_URL,
    label: "Adding tasks in Kriya",
  },
  {
    title: "Complete them, unlock wisdom",
    body: "Tick a task and the next shloka appears. Flip between Sanskrit and English, or open the full commentary.",
    video: COMPLETE_TASKS_VIDEO_URL,
    label: "Completing a task unlocks the next shloka",
  },
  {
    title: "Hear every shloka",
    body: "Natural Sanskrit recitation for each verse, so you can listen while you follow along with the translation.",
    video: VOICE_VIDEO_URL,
    label: "Listening to a shloka's Sanskrit audio",
    poweredBy: true,
  },
];

/**
 * Plays only while on screen, and only fetches once it's near the viewport —
 * these clips are 3–6 MB each and sit well below the fold.
 */
function LazyVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) {
            video.src = src;
            if (reduced) video.preload = "metadata";
          }
          if (!reduced) void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      controls={false}
      aria-label={label}
      className="aspect-square w-full bg-[#e9effa] object-cover"
    />
  );
}

export default function FeatureVideos() {
  return (
    <section className="px-6 pt-28 md:pt-36">
      <div className="mx-auto max-w-[1100px]">
        <Reveal className="mx-auto max-w-[560px] text-center">
          <p className="mb-4 font-space-mono text-[11px] uppercase tracking-[0.22em] text-cyan-800/70">Inside the app</p>
          <h2 className={`${recoleta.className} text-3xl leading-tight text-gray-900 md:text-[2.5rem]`}>
            A to-do list that reads with you.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.08} className="flex flex-col">
              <div className="overflow-hidden rounded-[28px] border border-[#2b4971]/10 bg-white shadow-xl shadow-[#2b4971]/10">
                <LazyVideo src={feature.video} label={feature.label} />
              </div>
              <h3 className="mt-6 text-center font-instrument text-[28px] italic text-[#2b4971]">{feature.title}</h3>
              {feature.poweredBy ? (
                <p className="mt-1 flex items-center justify-center gap-1.5 font-source-serif text-[13px] text-[#2b4971]/70">
                  powered by
                  <a href="https://www.sarvam.ai/" target="_blank" rel="noopener noreferrer" aria-label="Sarvam" className="opacity-70 transition-opacity hover:opacity-100">
                    <Image src="/assets/sarvam.svg" alt="Sarvam" width={76} height={12} className="h-[12px] w-auto translate-y-[1px] brightness-0" />
                  </a>
                  and
                  <a href="https://prathosh.in/vagdhenu/" target="_blank" rel="noopener noreferrer" className="font-semibold transition-colors hover:text-[#2b4971]">
                    vagdhenu
                  </a>
                </p>
              ) : null}
              <p className="mx-auto mt-3 max-w-[320px] text-center font-source-serif text-[16px] leading-relaxed text-gray-600">
                {feature.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
