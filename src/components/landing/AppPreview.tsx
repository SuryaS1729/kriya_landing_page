"use client";

import { useRef, useState, type FormEvent } from "react";
import { BookOpen, CalendarDays, Check, Code, Footprints, Moon, Plus, Sun, User } from "lucide-react";
import { recoleta } from "@/fonts";
import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";

// Verbatim from the app's gita.db (text + translation_2): Adhyaya 1, Shlokas 1–7.
// One more than MAX_TASKS, so every task the demo allows has a verse to unlock.
const SHLOKAS = [
  {
    chapter: 1,
    verse: 1,
    sa: "धृतराष्ट्र उवाच\nधर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः।\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय।।",
    en: "Dhritarashtra said: O Sanjaya, after my sons and the sons of Pandu assembled in the place of pilgrimage at Kurukshetra, desiring to fight, what did they do?",
  },
  {
    chapter: 1,
    verse: 2,
    sa: "सञ्जय उवाच\nदृष्ट्वा तु पाण्डवानीकं व्यूढं दुर्योधनस्तदा।\nआचार्यमुपसङ्गम्य राजा वचनमब्रवीत्।।",
    en: "Sanjaya said: O King, after looking over the army arranged in military formation by the sons of Pandu, King Duryodhana went to his teacher and spoke the following words.",
  },
  {
    chapter: 1,
    verse: 3,
    sa: "पश्यैतां पाण्डुपुत्राणामाचार्य महतीं चमूम्।\nव्यूढां द्रुपदपुत्रेण तव शिष्येण धीमता।।",
    en: "O my teacher, behold the great army of the sons of Pandu, so expertly arranged by your intelligent disciple the son of Drupada.",
  },
  {
    chapter: 1,
    verse: 4,
    sa: "अत्र शूरा महेष्वासा भीमार्जुनसमा युधि।\nयुयुधानो विराटश्च द्रुपदश्च महारथः।।",
    en: "Here in this army are many heroic bowmen equal in fighting to Bhima and Arjuna: great fighters like Yuyudhana, Virata and Drupada.",
  },
  {
    chapter: 1,
    verse: 5,
    sa: "धृष्टकेतुश्चेकितानः काशिराजश्च वीर्यवान्।\nपुरुजित्कुन्तिभोजश्च शैब्यश्च नरपुङ्गवः।।",
    en: "There are also great, heroic, powerful fighters like Dhrishtaketu, Cekitana, Kasiraja, Purujit, Kuntibhoja and Saibya.",
  },
  {
    chapter: 1,
    verse: 6,
    sa: "युधामन्युश्च विक्रान्त उत्तमौजाश्च वीर्यवान्।\nसौभद्रो द्रौपदेयाश्च सर्व एव महारथाः।।",
    en: "There are the mighty Yudhamanyu, the very powerful Uttamauja, the son of Subhadra and the sons of Draupadi. All these warriors are great chariot fighters.",
  },
  {
    chapter: 1,
    verse: 7,
    sa: "अस्माकं तु विशिष्टा ये तान्निबोध द्विजोत्तम।\nनायका मम सैन्यस्य संज्ञार्थं तान्ब्रवीमि ते।।",
    en: "But for your information, O best of the brahmanas, let me tell you about the captains who are especially qualified to lead my military force.",
  },
];

type Task = { id: number; title: string; done: boolean };

const INITIAL_TASKS: Task[] = [
  { id: 1, title: "Morning walk", done: false },
  { id: 2, title: "Revise databases", done: false },
  { id: 3, title: "Call amma", done: false },
];

const MAX_TASKS = 6;

const STEPS = [
  { icon: Plus, text: "Add your tasks, like any to-do list" },
  { icon: BookOpen, text: "Complete a task to unlock the next shloka" },
  { icon: Footprints, text: "Small steps, every day, through all 701 verses" },
];

export default function AppPreview() {
  const [dark, setDark] = useState(false);
  const [showEnglish, setShowEnglish] = useState(false);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");
  const nextId = useRef(INITIAL_TASKS.length + 1);
  const committed = useRef(false);

  // Same rule as the app's store: today's verse = starting verse + tasks
  // completed today. Un-ticking a task steps back, just as it does there.
  const unlocked = tasks.filter((t) => t.done).length;
  const shloka = SHLOKAS[Math.min(unlocked, SHLOKAS.length - 1)];

  function toggle(id: number) {
    setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function addTask(event?: FormEvent) {
    event?.preventDefault();
    // Enter submits and then unmounts the focused input, which some browsers
    // follow with a blur; only commit once.
    if (committed.current) return;
    committed.current = true;
    const title = draft.trim();
    if (title) {
      setTasks((ts) => (ts.length >= MAX_TASKS ? ts : [...ts, { id: nextId.current++, title, done: false }]));
    }
    setDraft("");
    setAdding(false);
  }

  // Incomplete first, as in the app.
  const sorted = [...tasks].sort((a, b) => Number(a.done) - Number(b.done));

  return (
    <section id="how-it-works" className="scroll-mt-10 px-6 pt-24 md:pt-32">
      <div className="mx-auto grid max-w-[1000px] items-center gap-14 md:grid-cols-[1fr_auto] md:gap-20">
        <Reveal className="text-center md:text-left">
          <p className="mb-4 font-space-mono text-[11px] uppercase tracking-[0.22em] text-cyan-800/70">How it works</p>
          <h2 className={`${recoleta.className} text-3xl leading-tight text-gray-900 md:text-[2.5rem]`}>
            Every task you finish unlocks the next shloka.
          </h2>
          <p className="mx-auto mt-5 max-w-[440px] font-source-serif text-lg leading-relaxed text-gray-600 md:mx-0">
            Your day&apos;s work becomes your path through the Gita. No streaks to guard, no feed to scroll. Just your
            tasks, and a verse to sit with.
          </p>
          <ul className="mx-auto mt-8 max-w-[440px] space-y-4 text-left md:mx-0">
            {STEPS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 font-source-serif text-[16px] text-[#475569]">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#e9effa] text-[#7493d7]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-10 hidden font-space-mono text-[12px] tracking-wide text-gray-500 md:block">
            try it: tick a task on the phone →
          </p>
        </Reveal>

        <Reveal className="flex flex-col items-center" delay={0.1}>
          <div
            className="relative h-[640px] w-[312px] rounded-[52px] bg-gray-900 p-[10px] shadow-2xl shadow-[#2b4971]/25 ring-1 ring-black/10"
            aria-label="Interactive preview of the Kriya home screen"
            role="group"
          >
            <div
              className={cn(
                "relative flex h-full flex-col overflow-hidden rounded-[42px] transition-colors duration-500",
                dark ? "bg-gradient-to-b from-[#2e455f] to-black" : "bg-gradient-to-b from-white to-[#ced7ec]",
              )}
            >
              {/* Dynamic island */}
              <div className="absolute left-1/2 top-2.5 z-10 h-[26px] w-[88px] -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />

              {/* Shloka card */}
              <div className="flex min-h-0 flex-1 flex-col px-3 pt-12">
                <p className={cn("text-center font-alegreya text-[19px]", dark ? "text-[#eef1f4]" : "text-[#545454]")}>
                  Adhyaya {shloka.chapter}, Shloka {shloka.verse}
                </p>
                <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto px-2 py-2">
                  {showEnglish ? (
                    <p
                      key={`en-${unlocked}`}
                      className={cn(
                        "kriya-fade-in text-center font-source-serif text-[14.5px] italic leading-[1.45]",
                        dark ? "text-[#d1d5db]" : "text-[#434343]",
                      )}
                    >
                      {shloka.en}
                    </p>
                  ) : (
                    <p
                      key={`sa-${unlocked}`}
                      lang="sa"
                      className={cn(
                        "kriya-fade-in whitespace-pre-line text-center font-kalam text-[17px] font-light leading-[1.6]",
                        dark ? "text-[#eaecf1]" : "text-[#565657]",
                      )}
                    >
                      {shloka.sa}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-center gap-2 pb-3 pl-8">
                  <button
                    type="button"
                    onClick={() => setShowEnglish((v) => !v)}
                    className={cn(
                      "rounded-2xl px-3.5 py-1.5 text-[11px] font-semibold transition-transform active:scale-90",
                      dark ? "bg-[#4b5563]/40 text-[#f9fafb]" : "bg-white text-black",
                    )}
                  >
                    {showEnglish ? "View in Sanskrit" : "View in English"}
                  </button>
                  <span
                    className={cn("rounded-2xl p-1.5", dark ? "bg-[#4b5563]/40 text-[#f9fafb]" : "bg-white text-black")}
                    aria-hidden="true"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              {/* Tasks sheet */}
              <div
                className={cn(
                  "flex flex-[1.35] flex-col rounded-t-[38px] px-4 pt-5 transition-colors duration-500",
                  dark ? "bg-[#032331]/50" : "bg-white",
                )}
              >
                <div className="flex items-center justify-between">
                  <p className={cn("ml-2 flex items-center text-[15px] font-medium", dark ? "text-[#d1d5db]" : "text-[#5a6173]")}>
                    Today&apos;s Tasks
                    <Code className={cn("ml-1.5 h-4 w-4 rotate-90", dark ? "text-[#9ca3af]" : "text-[#94a3b8]")} aria-hidden="true" />
                  </p>
                  <div className="flex gap-2" aria-hidden="true">
                    {[CalendarDays, User].map((Icon, i) => (
                      <span
                        key={i}
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full",
                          dark ? "bg-[#16283d] text-[#9db5da]" : "bg-[#e9effa] text-[#7493d7]",
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="mt-1 min-h-0 flex-1 overflow-y-auto px-1">
                  {sorted.map((task) => (
                    <li key={task.id} className={cn("border-b", dark ? "border-white/5" : "border-[#f1f5f9]")}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={task.done}
                        onClick={() => toggle(task.id)}
                        className="flex w-full items-center gap-3 py-3 text-left"
                      >
                        <span
                          className={cn(
                            "flex h-[18px] w-[18px] flex-none items-center justify-center rounded-[3px] border-2 transition-colors duration-150",
                            task.done
                              ? dark
                                ? "border-[#65a25c] bg-[#65a25c]"
                                : "border-[#AADBA3] bg-[#98d590]"
                              : dark
                                ? "border-[#4b5563] bg-[#1f2937]"
                                : "border-[#e2e8f0] bg-white",
                          )}
                        >
                          {task.done ? (
                            <Check className={cn("h-3 w-3", dark ? "text-[#17481b]" : "text-white")} strokeWidth={3} aria-hidden="true" />
                          ) : null}
                        </span>
                        <span
                          className={cn(
                            "truncate font-source-serif text-[16px] font-light transition-colors",
                            task.done ? "text-[#94a3b8] line-through" : dark ? "text-[#e5e7eb]" : "text-black",
                          )}
                        >
                          {task.title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                <form
                  onSubmit={addTask}
                  className={cn(
                    "-ml-1 mb-5 mt-2 flex items-center rounded-full px-2.5 py-2.5",
                    dark ? "bg-[#1b293d]/60" : "bg-[#f9fafb]",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 flex-none items-center justify-center rounded-full",
                      dark ? "bg-[#081623] text-white" : "bg-[#E6E6E6] text-[#606060]",
                    )}
                    aria-hidden="true"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                  {adding ? (
                    <input
                      autoFocus
                      value={draft}
                      maxLength={40}
                      onChange={(e) => setDraft(e.target.value)}
                      onBlur={() => addTask()}
                      placeholder="What's next?"
                      aria-label="New task"
                      className={cn(
                        "ml-3 w-full bg-transparent font-space-mono text-[13px] outline-none placeholder:text-[#94a3b8]",
                        dark ? "text-[#e5e7eb]" : "text-[#334155]",
                      )}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        committed.current = false;
                        setAdding(true);
                      }}
                      className={cn("ml-3 w-full text-left font-space-mono text-[13px]", dark ? "text-[#9ca3af]" : "text-[#64748b]")}
                    >
                      Add a task . . .
                    </button>
                  )}
                </form>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4 font-space-mono text-[11px] tracking-wide text-gray-500">
            <span aria-live="polite">
              {unlocked} {unlocked === 1 ? "shloka" : "shlokas"} unlocked
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="inline-flex items-center gap-1.5 rounded-full border border-gray-300/70 px-2.5 py-1 transition-colors hover:border-cyan-800/40 hover:text-cyan-800"
            >
              {dark ? <Sun className="h-3 w-3" aria-hidden="true" /> : <Moon className="h-3 w-3" aria-hidden="true" />}
              {dark ? "light" : "dark"} mode
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
