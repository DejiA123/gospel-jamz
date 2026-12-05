import { useEffect, useState, type CSSProperties } from "react";
import { EVENT_START } from "@/lib/event";

const BULB_COLOURS = [
  "oklch(0.9 0.15 88)", // gold
  "oklch(0.65 0.25 25)", // crimson
  "oklch(0.72 0.17 150)", // pine
  "oklch(0.97 0.03 80)", // warm white
];

// A wire of glowing Christmas bulbs that sags between each light.
export function StringLights({
  count = 22,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const seg = 60;
  const path = Array.from({ length: count }, (_, i) => {
    const x0 = i * seg;
    return `${i === 0 ? `M${x0},4` : ""} Q${x0 + seg / 2},28 ${x0 + seg},4`;
  }).join(" ");

  return (
    <div aria-hidden="true" className={`pointer-events-none relative h-12 w-full ${className}`}>
      <svg
        viewBox={`0 0 ${count * seg} 40`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path d={path} fill="none" stroke="oklch(0.25 0.06 150)" strokeWidth="2" />
      </svg>
      {Array.from({ length: count }, (_, i) => {
        const colour = BULB_COLOURS[i % BULB_COLOURS.length];
        return (
          <span
            key={i}
            className="absolute flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${((i + 0.5) / count) * 100}%`, top: "38%" }}
          >
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[oklch(0.3_0.06_150)]" />
            <span
              className="animate-bulb h-3.5 w-2.5 rounded-full"
              style={{
                background: colour,
                boxShadow: `0 0 8px 2px ${colour}, 0 0 22px 4px ${colour}`,
                animationDelay: `${(i % 5) * 0.32}s`,
              }}
            />
          </span>
        );
      })}
    </div>
  );
}

// Soft out-of-focus party lights, laid out by hand so server and client agree.
const BOKEH = [
  { x: 6, y: 18, s: 90, c: 0, d: 0 },
  { x: 18, y: 70, s: 140, c: 1, d: 1.2 },
  { x: 32, y: 30, s: 60, c: 3, d: 0.6 },
  { x: 46, y: 82, s: 110, c: 0, d: 2.1 },
  { x: 58, y: 12, s: 70, c: 1, d: 1.6 },
  { x: 70, y: 56, s: 160, c: 0, d: 0.3 },
  { x: 84, y: 22, s: 80, c: 3, d: 2.4 },
  { x: 92, y: 74, s: 120, c: 1, d: 0.9 },
  { x: 40, y: 50, s: 50, c: 2, d: 1.8 },
  { x: 76, y: 90, s: 60, c: 3, d: 2.8 },
  { x: 12, y: 44, s: 46, c: 3, d: 3.1 },
  { x: 62, y: 36, s: 40, c: 0, d: 0.4 },
];
const BOKEH_COLOURS = [
  "oklch(0.9 0.14 85 / 45%)",
  "oklch(0.65 0.24 25 / 50%)",
  "oklch(0.72 0.15 150 / 35%)",
  "oklch(1 0 0 / 30%)",
];

export function Bokeh({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {BOKEH.map((b, i) => (
        <span
          key={i}
          className="animate-twinkle absolute rounded-full blur-[2px]"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: b.s,
            height: b.s,
            background: `radial-gradient(circle, ${BOKEH_COLOURS[b.c]} 0%, transparent 70%)`,
            animationDelay: `${b.d}s`,
            animationDuration: `${3 + (i % 4)}s`,
          }}
        />
      ))}
    </div>
  );
}

// Tiny four-point sparkles scattered over a section.
const SPARKS = [
  [8, 12],
  [22, 80],
  [35, 20],
  [48, 64],
  [61, 8],
  [73, 88],
  [86, 30],
  [94, 58],
  [15, 52],
  [55, 40],
  [80, 70],
  [28, 92],
];

export function Sparkles({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {SPARKS.map(([x, y], i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="animate-twinkle absolute text-primary"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: 8 + (i % 4) * 5,
            animationDelay: `${(i * 0.37) % 3}s`,
          }}
        >
          <path
            fill="currentColor"
            d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"
          />
        </svg>
      ))}
    </div>
  );
}

export function Star({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} style={style}>
      <path
        fill="currentColor"
        d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"
      />
    </svg>
  );
}

const EVENT_DATE = new Date(EVENT_START);

const pad = (n: number) => String(n).padStart(2, "0");

// Seconds until the doors open; null before the page has mounted so the
// server render and the first client render match.
export function useCountdown(target = EVENT_START) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const seconds = now === null ? null : Math.max(0, Math.floor((target - now) / 1000));
  const unit = (value: (s: number) => number) => (seconds === null ? "--" : pad(value(seconds)));

  return {
    ready: seconds !== null,
    started: seconds === 0,
    // Nights left: calendar days between today and the event date.
    sleeps:
      now === null
        ? null
        : Math.max(
            0,
            Math.round(
              (Date.UTC(
                EVENT_DATE.getUTCFullYear(),
                EVENT_DATE.getUTCMonth(),
                EVENT_DATE.getUTCDate(),
              ) -
                Date.UTC(
                  new Date(now).getFullYear(),
                  new Date(now).getMonth(),
                  new Date(now).getDate(),
                )) /
                86400000,
            ),
          ),
    units: [
      [unit((s) => Math.floor(s / 86400)), "Days"],
      [unit((s) => Math.floor((s % 86400) / 3600)), "Hours"],
      [unit((s) => Math.floor((s % 3600) / 60)), "Mins"],
      [unit((s) => s % 60), "Secs"],
    ] as [string, string][],
  };
}

// Fades sections in as they scroll into view. Content stays visible without
// JavaScript: the hidden state only applies once this has run.
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-visible");
      else io.observe(el);
    }
    root.classList.add("js-reveal");
    return () => {
      io.disconnect();
      root.classList.remove("js-reveal");
    };
  }, []);
}
