import Image from "next/image";
import Link from "next/link";
import StoreBadges from "@/components/StoreBadges";
import Reveal from "@/components/Reveal";
import { QR_CODE_URL } from "@/lib/constants";

/** Styled after the app's welcome screen: teal field, big italic wordmark, the pill, the shimmer button. */
export default function ClosingCta() {
  return (
    <section className="px-4 pt-28 md:px-6 md:pt-36">
      <Reveal className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[36px] bg-gradient-to-b from-[#0a6b7a] via-[#0b4f5c] to-[#022026] px-6 py-20 text-center text-white md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(19,202,244,0.22),transparent)]"
        />
        <div className="relative">
          <p className="font-instrument text-[76px] italic leading-none tracking-wide [text-shadow:0_2px_12px_rgba(0,0,0,0.25)] md:text-[104px]">
            kriya
          </p>
          <p className="mt-3 font-source-serif text-[13px] tracking-[0.06em] text-white/80">ancient wisdom, modern rhythm</p>
          <p className="mx-auto mt-6 inline-block whitespace-nowrap rounded-full border border-white/40 px-3 py-2 font-space-mono text-[9px] tracking-[0.08em] sm:px-4 sm:text-[10px] sm:tracking-[0.1em] text-white/80">
            free • offline • no signup • open source
          </p>

          <div className="mt-12 md:hidden">
            <Link
              href="/download"
              className="kriya-shimmer inline-flex items-center rounded-full border border-white/30 bg-[#00434c] px-8 py-4 font-space-mono text-[13px] tracking-[0.15em] text-white shadow-[0_2px_14px_rgba(0,255,247,0.15)]"
            >
              Begin the Journey
            </Link>
          </div>

          <div className="mt-12 hidden items-center justify-center gap-8 md:flex">
            <div className="rounded-2xl bg-white p-2.5 shadow-lg shadow-black/20">
              <Image src={QR_CODE_URL} alt="Scan to download Kriya" width={112} height={112} />
            </div>
            <div className="flex flex-col items-start gap-1">
              <p className="font-space-mono text-[12px] tracking-[0.15em] text-white/80">begin the journey</p>
              <StoreBadges tone="light" className="-ml-2.5" />
            </div>
          </div>

          <p className="mt-12 text-sm text-white/65">
            Found it useful?{" "}
            <Link href="/donate" className="text-white/90 underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">
              Help keep Kriya free
            </Link>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
