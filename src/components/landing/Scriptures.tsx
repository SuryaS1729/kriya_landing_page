import Image from "next/image";
import { Lock } from "lucide-react";
import { recoleta } from "@/fonts";
import Reveal from "@/components/Reveal";

// Mirrors the scripture library in the app's history screen.
const SCRIPTURES = [
  { slug: "gita", title: "Bhagavad Gita", subtitle: "Krishna & Arjuna", verses: "701 verses", unlocked: true },
  { slug: "nachiketa", title: "Nachiketa Upanishad", subtitle: "Yama & Nachiketa", verses: "108 verses", unlock: "Complete the Gita" },
  { slug: "ashtavakra", title: "Ashtavakra Gita", subtitle: "Janaka & Ashtavakra", verses: "298 verses", unlock: "Complete Nachiketa" },
  { slug: "shankara", title: "Advaita Vedanta", subtitle: "Shankaracharya", verses: "", unlock: "Complete Ashtavakra" },
];

export default function Scriptures() {
  return (
    <section className="px-6 pt-28 md:pt-36">
      <div className="mx-auto max-w-[1000px]">
        <Reveal className="mx-auto max-w-[560px] text-center">
          <p className="mb-4 font-space-mono text-[11px] uppercase tracking-[0.22em] text-cyan-800/70">The library</p>
          <h2 className={`${recoleta.className} text-3xl leading-tight text-gray-900 md:text-[2.5rem]`}>
            Begin with the Gita. Keep going.
          </h2>
          <p className="mt-5 font-source-serif text-lg leading-relaxed text-gray-600">
            Finish all eighteen chapters and the next dialogue opens: Upanishads, the Ashtavakra Gita, and onward into
            Advaita.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {SCRIPTURES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08} className="flex flex-col items-center text-center">
              <div className="relative">
                <Image
                  src={`/assets/scriptures/${s.slug}-light.webp`}
                  alt={`${s.title}: ${s.subtitle}`}
                  width={200}
                  height={200}
                  className={
                    s.unlocked
                      ? "h-36 w-36 rounded-full bg-white shadow-lg shadow-[#2b4971]/15 ring-1 ring-[#2b4971]/10 md:h-44 md:w-44"
                      : "h-36 w-36 rounded-full bg-white opacity-55 grayscale ring-1 ring-[#2b4971]/10 md:h-44 md:w-44"
                  }
                />
                {!s.unlocked ? (
                  <span className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#7493d7] shadow-sm ring-1 ring-[#2b4971]/10">
                    <Lock className="h-3.5 w-3.5" aria-label="Locked" />
                  </span>
                ) : null}
              </div>
              <h3 className="mt-5 font-source-serif text-[17px] font-semibold text-[#2b4971]">{s.title}</h3>
              <p className="font-source-serif text-[14px] italic text-gray-500">{s.subtitle}</p>
              <p className="mt-2 font-space-mono text-[10.5px] tracking-wide text-cyan-800/70">
                {s.unlocked ? `${s.verses} · open now` : s.unlock}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
