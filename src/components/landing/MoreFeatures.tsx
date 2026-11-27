import { Bell, Bookmark, CalendarDays, MoonStar, Share2, ShieldCheck, Timer } from "lucide-react";
import Reveal from "@/components/Reveal";

const ITEMS = [
  { icon: Timer, title: "Focus sessions", body: "Long-press a task to start a calm 25-minute focus timer." },
  { icon: CalendarDays, title: "Calendar & insights", body: "Active days, finished tasks and focus time, at a glance." },
  { icon: Bookmark, title: "Bookmarks", body: "Keep the shlokas that stay with you." },
  { icon: Share2, title: "Share cards", body: "Send a verse as a beautifully rendered quote card." },
  { icon: Bell, title: "Gentle reminders", body: "One nudge a day to plan, at the time you choose." },
  { icon: MoonStar, title: "Light & dark", body: "Morning mist or midnight blue. Beautiful in both." },
  { icon: ShieldCheck, title: "Yours, offline", body: "Everything stays on your phone. No account, no tracking." },
];

export default function MoreFeatures() {
  return (
    <section className="px-6 pt-24 md:pt-28">
      <Reveal className="mx-auto grid max-w-[1000px] grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-[#2b4971]/10 bg-[#2b4971]/10 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex gap-4 bg-[#fbfcfe] p-5 sm:block sm:p-6">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#e9effa] text-[#7493d7]">
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-[15px] font-semibold text-[#2b4971] sm:mt-4">{title}</h3>
              <p className="mt-1 font-source-serif text-[15px] leading-relaxed text-gray-600">{body}</p>
            </div>
          </div>
        ))}
        <div className="flex flex-col justify-center bg-[#fbfcfe] p-5 sm:p-6">
          <p className="font-instrument text-[26px] italic leading-tight text-cyan-800">and more, quietly.</p>
          <p className="mt-2 font-space-mono text-[11px] tracking-wide text-gray-500">free · no ads · no upsells</p>
        </div>
      </Reveal>
    </section>
  );
}
