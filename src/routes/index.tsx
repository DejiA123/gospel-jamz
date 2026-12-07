import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Heart,
  MapPin,
  Mic2,
  Music,
  Palette,
  Snowflake,
} from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { RegisterForm } from "@/components/site/RegisterForm";
import { Countdown, RegisterLink, StickyRegisterBar } from "@/components/site/RegisterCta";
import { Snowfall } from "@/components/festive/Snowfall";
import {
  Bokeh,
  Sparkles,
  Star,
  StringLights,
  useCountdown,
  useReveal,
} from "@/components/festive/Decor";
import { AddToCalendar, FlyerCard, ShareActions } from "@/components/festive/Flyer";
import { DIRECTIONS, EVENT, MAP_EMBED } from "@/lib/event";
import pineTopLeft from "@/assets/creatives/pine-top-left.webp";
import pineBottomRight from "@/assets/creatives/pine-bottom-right.webp";
import bauble from "@/assets/creatives/bauble.webp";
import voice1 from "@/assets/creatives/voice-1.webp";
import voice2 from "@/assets/creatives/voice-2.webp";
import voice3 from "@/assets/creatives/voice-3.webp";
import voice4 from "@/assets/creatives/voice-4.webp";
import voice5 from "@/assets/creatives/voice-5.webp";
import worship from "@/assets/worship.jpg";
import heroPoster from "@/assets/hero-poster.jpg";
import nightWhen from "@/assets/night/night-when.webp";
import nightTime from "@/assets/night/night-time.webp";
import nightWhere from "@/assets/night/night-where.webp";

const TITLE = `${EVENT.name} | ${EVENT.weekday} ${EVENT.dateLabel}, ${EVENT.time} · ${EVENT.tagline}`;
const DESCRIPTION = `${EVENT.name}: ${EVENT.tagline}. ${EVENT.weekday} ${EVENT.dateLabel} at ${EVENT.time}, ${EVENT.venue} (${EVENT.eircode}). Register now.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${EVENT.name}: ${EVENT.tagline}` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://gospel-jamz.lovable.app/og-creatives-night-h91p3y7.jpg",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "1200" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://gospel-jamz.lovable.app/og-creatives-night-h91p3y7.jpg",
      },
    ],
  }),
  component: Home,
});

const ticker = [
  EVENT.name,
  `${EVENT.weekday} ${EVENT.dateLabel}`,
  `Doors ${EVENT.time}`,
  "Music & Arts",
  EVENT.venue,
  EVENT.eircode,
  "Bring a friend",
  "Come as you are",
];

const voices = [
  { src: voice1, word: "Soul", tilt: -6 },
  { src: voice2, word: "Joy", tilt: 4 },
  { src: voice3, word: "Fire", tilt: -3 },
  { src: voice4, word: "Praise", tilt: 5 },
  { src: voice5, word: "Grace", tilt: -4 },
];

const expect = [
  {
    icon: Music,
    t: "Live music",
    d: "Voices, keys and bands carrying the sound of the season, from carols you know to songs you'll leave humming.",
  },
  {
    icon: Mic2,
    t: "Spoken word",
    d: "Poetry and stories that land where you actually live, with the Christmas story at the centre.",
  },
  {
    icon: Palette,
    t: "Art & expression",
    d: "Creativity in every form: the whole gift offered back to the One who gave it.",
  },
  {
    icon: Heart,
    t: "Festive fellowship",
    d: "Warm company, good cheer and a room full of family. Nobody stands at the edge of this room.",
  },
];

const values = [
  {
    t: "Worship & true fellowship",
    d: "Worship is the heartbeat. We're after authentic moments with God, not performance.",
  },
  {
    t: "Creative arts",
    d: "Music, dance, spoken word, film and design: the whole gift given back to God.",
  },
  { t: "People, community & family", d: "You arrive a guest and leave family." },
  { t: "Honour & humility", d: "We serve each other, we honour the house, we stay teachable." },
];

function DetailsLine({ className = "" }: { className?: string }) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-4 gap-y-1 font-poster uppercase tracking-wide text-snow sm:gap-x-6 ${className}`}
    >
      <span>{EVENT.time}</span>
      <span className="text-primary">||</span>
      <span>{EVENT.dateLabel}</span>
      <span className="text-primary">||</span>
      <span>{EVENT.eircode}</span>
    </p>
  );
}

function SectionTitle({
  eyebrow,
  title,
  script,
  className = "",
}: {
  eyebrow: string;
  title: string;
  script: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 leading-[0.85]">
        <span className="block font-poster text-[clamp(2.8rem,7vw,5.5rem)] uppercase poster-text">
          {title}
        </span>
        <span className="-mt-2 block font-script text-[clamp(3rem,7.5vw,6rem)] leading-[1.1] script-glow sm:-mt-4">
          {script}
        </span>
      </h2>
    </div>
  );
}

function Home() {
  const [snow, setSnow] = useState(true);
  const { sleeps, started } = useCountdown();
  useReveal();

  return (
    <div id="top" className="festive-bg min-h-screen overflow-x-clip">
      <Nav />
      <Snowfall enabled={snow} />

      {/* ───────── HERO ───────── */}
      <header className="velvet relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20">
        <div
          aria-hidden="true"
          className="grain absolute inset-0 -z-10 opacity-[0.06] mix-blend-overlay"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 scale-125 bg-cover bg-center opacity-25 blur-3xl"
          style={{ backgroundImage: `url(${EVENT.flyer})` }}
        />
        <Bokeh className="-z-10" />
        <StringLights className="relative z-10" />

        <img
          src={pineTopLeft}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-0 -z-10 w-40 [mask-image:radial-gradient(ellipse_farthest-side_at_0%_0%,black_45%,transparent_98%)] sm:w-64 lg:w-80"
        />
        <img
          src={pineBottomRight}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 -z-10 w-36 [mask-image:radial-gradient(ellipse_farthest-side_at_100%_100%,black_45%,transparent_98%)] sm:w-56 lg:w-72"
        />
        <img
          src={bauble}
          alt=""
          aria-hidden="true"
          className="animate-sway pointer-events-none absolute top-24 right-2 -z-10 w-24 [mask-image:radial-gradient(ellipse_closest-side,black_55%,transparent_100%)] sm:right-6 sm:w-32 lg:top-28 lg:right-10 lg:w-40"
        />

        <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 pt-6 pb-16 md:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pb-24">
          <div className="animate-rise">
            <DetailsLine className="text-base sm:text-2xl" />

            <h1 className="mt-6 leading-[0.8]">
              <span className="block -skew-x-6 font-poster text-[min(16vw,8rem)] whitespace-nowrap uppercase poster-text lg:text-[min(7.4vw,8rem)]">
                TPH Creatives
              </span>
              <span className="-mt-[0.12em] block pl-[14%] font-script text-[min(24vw,10rem)] leading-[1.2] script-glow lg:text-[min(11vw,10rem)]">
                Night
              </span>
            </h1>

            <p className="eyebrow mt-5 text-sm tracking-[0.2em] text-snow sm:text-base sm:tracking-[0.28em]">
              {EVENT.tagline}
            </p>

            <Countdown className="mt-9" />

            <div id="hero-cta" className="mt-9 grid max-w-xl gap-3 sm:grid-cols-[1.2fr_1fr]">
              <RegisterLink className="btn-gold cta-glow group inline-flex min-h-16 items-center justify-center gap-3 rounded-full px-8 font-poster text-2xl uppercase tracking-wide transition-transform hover:-translate-y-1 hover:scale-[1.02]">
                Register now <ArrowUpRight size={22} className="cta-nudge" />
              </RegisterLink>
              <AddToCalendar />
            </div>
          </div>

          <div className="animate-rise mx-auto w-full max-w-[34rem] [animation-delay:200ms] lg:animate-float">
            <FlyerCard priority />
          </div>
        </div>

        <a
          href="#event"
          aria-label="Scroll to the details"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-snow/70 hover:text-snow lg:flex"
        >
          Scroll
          <span className="h-10 w-px animate-pulse bg-linear-to-b from-primary to-transparent" />
        </a>
      </header>

      {/* ───────── RIBBON TICKER ───────── */}
      <div className="relative z-10 -mt-6 overflow-hidden py-6">
        <div className="-mx-4 -rotate-2 bg-linear-to-r from-crimson via-[oklch(0.62_0.23_25)] to-crimson py-4 shadow-[0_20px_50px_-20px_black] ring-1 ring-primary/40">
          <div className="marquee-track flex w-max whitespace-nowrap">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {ticker.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="flex items-center font-poster text-xl uppercase tracking-wide text-snow sm:text-2xl"
                  >
                    <Star className="mx-7 w-5 text-primary" />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ───────── THE NIGHT ───────── */}
      <section id="event" className="relative scroll-mt-20 py-24 md:py-32">
        <Sparkles className="opacity-60" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-end">
            <SectionTitle
              className="reveal"
              eyebrow="The night"
              title="An evening to"
              script="dwell in"
            />
            <p className="reveal max-w-xl text-lg leading-relaxed text-muted-foreground [--d:120ms] lg:pb-6">
              Lights low, voices high. {EVENT.name} gathers the singers, musicians, poets and
              artists of The Power House for one festive evening of music and arts, celebrating the
              season and the One it&apos;s all about. Come early, bring a friend, stay late.
            </p>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: CalendarDays,
                k: "When",
                v: `${EVENT.weekday}`,
                s: EVENT.dateLabel,
                img: nightWhen,
                alt: "Friends smiling together in the crowd at Gospel JAMZ",
              },
              {
                icon: Clock,
                k: "Time",
                v: EVENT.time,
                s: "Doors open, come early",
                img: nightTime,
                alt: "A speaker sharing on stage at Gospel JAMZ",
              },
              {
                icon: MapPin,
                k: "Where",
                v: EVENT.venue,
                s: `Eircode ${EVENT.eircode}`,
                img: nightWhere,
                alt: "Young people in the audience at The Power House",
              },
            ].map(({ icon: Icon, k, v, s, img, alt }, i) => (
              <div
                key={k}
                className="reveal group panel relative flex min-h-[22rem] flex-col overflow-hidden p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/50"
                style={{ ["--d" as string]: `${i * 120}ms` }}
              >
                <img
                  src={img}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-wine from-20% via-wine/70 via-50% to-transparent transition-opacity duration-500 group-hover:opacity-85"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-crimson/10 mix-blend-multiply"
                />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-wine/60 text-primary ring-1 ring-primary/50 backdrop-blur-sm transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon size={24} />
                </span>
                <p className="eyebrow relative mt-auto pt-8">{k}</p>
                <p className="relative mt-3 font-poster text-4xl uppercase leading-none text-snow">
                  {v}
                </p>
                <p className="relative mt-3 text-muted-foreground">{s}</p>
              </div>
            ))}
          </div>

          {/* Sleeps to go */}
          <div className="reveal relative mt-5 overflow-hidden rounded-[2rem] border border-primary/30 bg-linear-to-br from-crimson/70 via-card to-wine p-8 sm:p-12">
            <Bokeh className="opacity-70" />
            <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
              <div className="flex items-center gap-6">
                <span className="font-poster text-[clamp(5rem,14vw,9rem)] leading-none gold-text tabular-nums">
                  {sleeps === null ? "··" : started ? "0" : sleeps}
                </span>
                <span className="font-script text-4xl leading-tight text-snow sm:text-5xl">
                  {started ? (
                    <>
                      It&apos;s
                      <br />
                      tonight!
                    </>
                  ) : (
                    <>
                      {sleeps === 1 ? "sleep" : "sleeps"}
                      <br />
                      to go
                    </>
                  )}
                </span>
              </div>
              <div className="max-w-sm">
                <p className="text-muted-foreground">
                  Register now so we can make room for you, then share the flyer with someone who
                  needs a night like this.
                </p>
                <RegisterLink className="btn-gold mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-widest transition-transform hover:-translate-y-0.5">
                  Register now <ArrowUpRight size={16} />
                </RegisterLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── VOICES ───────── */}
      <section id="voices" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
        <div
          aria-hidden="true"
          className="velvet absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
        />
        <div className="relative mx-auto max-w-7xl px-5 text-center md:px-8">
          <SectionTitle
            className="reveal"
            eyebrow="TPH Creatives"
            title="The voices"
            script="of the night"
          />
        </div>

        <div className="relative mt-14">
          <StringLights count={18} className="absolute inset-x-0 top-0" />
          <p className="sr-only">Swipe to see every performer.</p>
          <div className="mx-auto flex max-w-7xl snap-x snap-mandatory gap-6 overflow-x-auto px-6 pt-10 pb-10 [scrollbar-width:none] md:justify-center md:gap-4 md:overflow-visible lg:gap-8 [&::-webkit-scrollbar]:hidden">
            {voices.map((v, i) => (
              <figure
                key={v.word}
                className="reveal relative w-52 shrink-0 snap-center md:w-[17%] md:min-w-0"
                style={{ ["--d" as string]: `${i * 110}ms` }}
              >
                <div
                  className="animate-sway"
                  style={{ animationDelay: `${i * 0.7}s`, animationDuration: `${5 + (i % 3)}s` }}
                >
                  <span
                    aria-hidden="true"
                    className="mx-auto block h-4 w-3 rounded-sm bg-linear-to-b from-[oklch(0.85_0.06_70)] to-[oklch(0.6_0.06_60)] shadow"
                  />
                  <div
                    className="group bg-[oklch(0.97_0.01_80)] p-2.5 pb-12 shadow-[0_25px_50px_-15px_black] transition-transform duration-500 hover:z-10 hover:scale-110 hover:rotate-0"
                    style={{ transform: `rotate(${v.tilt}deg)` }}
                  >
                    <div className="overflow-hidden">
                      <img
                        src={v.src}
                        alt={`TPH Creatives performer on the ${EVENT.name} flyer`}
                        loading="lazy"
                        width={250}
                        height={312}
                        className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-2 text-center font-script text-3xl text-[oklch(0.4_0.16_25)]">
                      {v.word}
                    </figcaption>
                  </div>
                </div>
              </figure>
            ))}
          </div>
        </div>
        <p className="reveal relative mx-auto mt-6 max-w-xl px-5 text-center text-muted-foreground">
          Singers, musicians and artists from the TPH Creatives family, giving it everything on one
          stage.
        </p>
      </section>

      {/* ───────── WHAT TO EXPECT ───────── */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionTitle
            className="reveal"
            eyebrow="What to expect"
            title="Music, arts &"
            script="pure joy"
          />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {expect.map(({ icon: Icon, t, d }, i) => (
              <div
                key={t}
                className="reveal group panel relative overflow-hidden p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/50"
                style={{ ["--d" as string]: `${i * 100}ms` }}
              >
                {/* gift ribbon */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 right-8 w-2 bg-linear-to-b from-primary/70 to-primary/10"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-8 inset-x-0 h-2 bg-linear-to-r from-primary/10 via-primary/60 to-primary/10"
                />
                <span className="relative mt-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-crimson text-snow shadow-[0_10px_30px_-10px_var(--crimson)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={26} />
                </span>
                <h3 className="relative mt-6 text-2xl uppercase tracking-wide">{t}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── SHARE ───────── */}
      <section id="share" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_50%,oklch(0.45_0.2_25/50%),transparent_70%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          <div className="reveal mx-auto w-full max-w-lg">
            <FlyerCard />
          </div>
          <div>
            <SectionTitle
              className="reveal"
              eyebrow="Spread the joy"
              title="Bring someone"
              script="with you"
            />
            <p className="reveal mt-6 max-w-lg text-lg text-muted-foreground">
              The best nights are shared. Send the flyer to your group chat, post it on your story
              and bring a friend who&apos;s never been.
            </p>
            <div className="reveal mt-10 [--d:150ms]">
              <ShareActions />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── VENUE ───────── */}
      <section id="venue" className="relative scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="reveal overflow-hidden rounded-[2rem] border border-white/10 bg-card shadow-[0_40px_80px_-40px_black] lg:grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative flex flex-col justify-between gap-10 overflow-hidden p-8 md:p-12">
              <Sparkles className="opacity-50" />
              <div className="relative">
                <p className="eyebrow">Find us</p>
                <h2 className="mt-4 font-poster text-5xl uppercase leading-none poster-text md:text-6xl">
                  {EVENT.venue}
                </h2>
                <p className="mt-6 flex items-center gap-3 text-lg text-snow">
                  <MapPin className="shrink-0 text-primary" size={22} /> Eircode{" "}
                  <strong className="font-poster tracking-wide">{EVENT.eircode}</strong>
                </p>
                <p className="mt-3 flex items-center gap-3 text-lg text-snow">
                  <Clock className="shrink-0 text-primary" size={22} /> {EVENT.weekday}{" "}
                  {EVENT.dateLabel} · {EVENT.time}
                </p>
              </div>
              <div className="relative grid gap-3 sm:grid-cols-2">
                <a
                  href={DIRECTIONS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold uppercase tracking-widest transition-transform hover:-translate-y-0.5"
                >
                  Get directions <ArrowUpRight size={17} />
                </a>
                <AddToCalendar />
              </div>
            </div>
            <iframe
              title={`Map of ${EVENT.venue} (${EVENT.eircode})`}
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[380px] w-full border-0 bg-white [filter:invert(0.92)_hue-rotate(180deg)_sepia(0.35)_hue-rotate(-28deg)_saturate(1.8)] md:h-[480px] lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* ───────── WHO WE ARE ───────── */}
      <section id="about" className="relative scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
          <div className="reveal relative mx-auto h-[460px] w-full max-w-xl sm:h-[540px]">
            <div className="absolute top-0 left-0 w-[72%] rotate-[-4deg] overflow-hidden rounded-[1.75rem] border-4 border-[oklch(0.97_0.01_80)] shadow-[0_30px_60px_-20px_black]">
              <img
                src={worship}
                alt="Young people worshipping together at The Power House"
                loading="lazy"
                width={1600}
                height={1000}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute right-0 bottom-0 w-[60%] rotate-[5deg] overflow-hidden rounded-[1.75rem] border-4 border-[oklch(0.97_0.01_80)] shadow-[0_30px_60px_-20px_black]">
              <img
                src={heroPoster}
                alt="A packed room under stage lights at a TPH Creatives event"
                loading="lazy"
                width={1920}
                height={1088}
                className="aspect-square w-full object-cover"
              />
            </div>
            <span className="glass absolute bottom-16 left-4 rotate-[-6deg] rounded-full px-5 py-2 font-script text-2xl text-snow sm:left-10">
              Where iron sharpens iron
            </span>
          </div>

          <div>
            <SectionTitle className="reveal" eyebrow="Who we are" title="TPH" script="Creatives" />
            <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A space for young people who love God. We exist to impact, transform and develop
              people through the revelation of Jesus Christ in every sphere of influence: music,
              media, business, the arts and the campus.
            </p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {values.map((v, i) => (
                <div
                  key={v.t}
                  className="reveal glass rounded-2xl p-5"
                  style={{ ["--d" as string]: `${i * 90}ms` }}
                >
                  <p className="flex items-center gap-2 font-bold text-snow">
                    <Snowflake size={15} className="text-primary" /> {v.t}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-20 grid max-w-7xl grid-cols-2 gap-4 px-5 md:grid-cols-4 md:px-8">
          {[
            ["40+", "Team"],
            ["100+", "People"],
            ["4+", "Years"],
            ["15+", "Events"],
          ].map(([n, l], i) => (
            <div
              key={l}
              className="reveal glass rounded-3xl p-6 text-center"
              style={{ ["--d" as string]: `${i * 90}ms` }}
            >
              <p className="font-poster text-5xl gold-text md:text-6xl">{n}</p>
              <p className="eyebrow mt-2 text-snow/80">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── REGISTER ───────── */}
      <section id="register" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_40%,oklch(0.5_0.22_25/45%),transparent_70%)]"
        />
        <Sparkles />
        <div className="relative mx-auto max-w-3xl px-5 md:px-8">
          <SectionTitle
            className="reveal text-center"
            eyebrow={`${EVENT.weekday} ${EVENT.dateLabel} · ${EVENT.time}`}
            title="Register now"
            script="for the night"
          />

          {/* The form, wrapped like a present */}
          <div className="reveal relative mt-14 [--d:120ms]">
            <img
              src={bauble}
              alt=""
              aria-hidden="true"
              className="animate-sway pointer-events-none absolute -top-16 -right-4 z-10 w-28 [mask-image:radial-gradient(ellipse_closest-side,black_55%,transparent_100%)] sm:-right-10 sm:w-36"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-primary/40 bg-linear-to-b from-card to-wine p-6 shadow-[0_50px_100px_-40px_black] sm:p-10">
              <span
                aria-hidden="true"
                className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent"
              />
              <div className="relative">
                <RegisterForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <button
        type="button"
        onClick={() => setSnow((s) => !s)}
        aria-pressed={snow}
        aria-label={snow ? "Turn snow off" : "Turn snow on"}
        className="glass fixed right-3 bottom-[5.5rem] z-40 flex h-10 w-10 items-center justify-center rounded-full text-snow/80 transition-colors hover:text-primary md:right-auto md:bottom-6 md:left-6 md:h-11 md:w-11"
      >
        <Snowflake size={18} className={snow ? "" : "opacity-40"} />
      </button>

      <StickyRegisterBar />
    </div>
  );
}
