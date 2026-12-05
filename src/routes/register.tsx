import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { RegisterForm } from "@/components/site/RegisterForm";
import { Countdown } from "@/components/site/RegisterCta";
import { Snowfall } from "@/components/festive/Snowfall";
import { Bokeh, StringLights } from "@/components/festive/Decor";
import { FlyerCard } from "@/components/festive/Flyer";
import { EVENT } from "@/lib/event";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: `Register now | ${EVENT.name}, ${EVENT.dateLabel}` },
      {
        name: "description",
        content: `Register now for ${EVENT.name}: ${EVENT.tagline}. ${EVENT.weekday} ${EVENT.dateLabel} at ${EVENT.time}, ${EVENT.venue} (${EVENT.eircode}).`,
      },
      { property: "og:title", content: `Register now | ${EVENT.name}` },
      {
        property: "og:description",
        content: `${EVENT.tagline}. ${EVENT.dateLabel}, ${EVENT.time}, ${EVENT.eircode}.`,
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://gospel-jamz.lovable.app/og-creatives-night-h91p3y7.jpg",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <div className="festive-bg min-h-screen overflow-x-clip">
      <Nav />
      <Snowfall />
      <main className="velvet relative overflow-hidden pt-20 pb-20 md:pb-28">
        <Bokeh />
        <StringLights />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pt-8 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="animate-rise">
            <p className="eyebrow">{EVENT.tagline}</p>
            <h1 className="mt-4 leading-[0.85]">
              <span className="block font-poster text-[clamp(3rem,8vw,5.5rem)] uppercase poster-text">
                Register now
              </span>
              <span className="-mt-3 block font-script text-[clamp(3.4rem,8vw,6rem)] leading-[1.1] script-glow">
                for the night
              </span>
            </h1>
            <ul className="mt-6 space-y-2 text-snow">
              <li className="flex items-center gap-3">
                <CalendarDays size={18} className="text-primary" /> {EVENT.weekday}{" "}
                {EVENT.dateLabel}
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-primary" /> {EVENT.time}
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-primary" /> {EVENT.venue} · {EVENT.eircode}
              </li>
            </ul>
            <Countdown className="mt-8" />
            <div className="mt-10 max-w-md">
              <FlyerCard />
            </div>
          </div>
          <div className="animate-rise rounded-[2rem] border border-primary/40 bg-linear-to-b from-card to-wine p-6 shadow-[0_50px_100px_-40px_black] [animation-delay:150ms] sm:p-10 lg:sticky lg:top-28">
            <RegisterForm />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
