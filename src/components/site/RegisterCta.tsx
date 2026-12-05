import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useCountdown } from "@/components/festive/Decor";
import { EVENT } from "@/lib/event";

// Takes the visitor to the registration section on the home page, from any page.
// The router ignores a link to the URL you're already on, so when the address
// already ends in #register we scroll there ourselves.
export function RegisterLink({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      to="/"
      hash="register"
      className={className}
      onClick={() => {
        onClick?.();
        if (window.location.pathname === "/") {
          document.getElementById("register")?.scrollIntoView();
        }
      }}
    >
      {children}
    </Link>
  );
}

// The countdown to doors opening, styled like gift tags.
export function Countdown({ className = "" }: { className?: string }) {
  const { started, units } = useCountdown();

  if (started) {
    return (
      <p
        className={`glass inline-flex rounded-full px-5 py-3 text-sm font-bold uppercase tracking-widest text-primary ${className}`}
      >
        ✦ Tonight&apos;s the night ✦
      </p>
    );
  }

  return (
    <div className={className}>
      <p className="eyebrow mb-3 text-snow/80">
        Doors open in
        <span className="sr-only">
          {" "}
          {EVENT.weekday} {EVENT.dateLabel} at {EVENT.time}
        </span>
      </p>
      <div className="flex gap-2 sm:gap-3" aria-hidden="true">
        {units.map(([value, label]) => (
          <div
            key={label}
            className="glass relative flex w-[4.6rem] flex-col items-center overflow-hidden rounded-2xl py-3 sm:w-24 sm:py-4"
          >
            <span className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
            <span
              key={value}
              className="animate-flip font-poster text-3xl leading-none tabular-nums text-snow sm:text-5xl"
            >
              {value}
            </span>
            <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// A floating "Register now" bar that follows the visitor on every screen size
// once the hero button has scrolled away, and steps aside at the form itself.
export function StickyRegisterBar() {
  const [show, setShow] = useState(false);
  const { sleeps } = useCountdown();

  useEffect(() => {
    const update = () => {
      const heroCta = document.getElementById("hero-cta");
      const register = document.getElementById("register");
      const pastHero = heroCta ? heroCta.getBoundingClientRect().bottom < 0 : window.scrollY > 400;
      const r = register?.getBoundingClientRect();
      const atForm = r
        ? r.top < window.innerHeight * 0.75 && r.bottom > window.innerHeight * 0.25
        : false;
      setShow(pastHero && !atForm);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="cta-slide-up fixed inset-x-0 bottom-0 z-40 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:bottom-6 md:left-1/2 md:right-auto md:w-[min(44rem,calc(100vw-3rem))] md:-translate-x-1/2 md:p-0">
      <div className="md:glass md:flex md:items-center md:gap-4 md:rounded-full md:p-2 md:pl-6 md:shadow-[0_25px_60px_-15px_black]">
        <p className="hidden min-w-0 flex-1 truncate text-sm text-snow md:block">
          <span className="font-script text-xl text-primary">Creatives Night</span>
          <span className="mx-2 text-snow/40">·</span>
          {EVENT.weekday} {EVENT.dateLabel}, {EVENT.time}
          {sleeps !== null && sleeps > 0 && (
            <>
              <span className="mx-2 text-snow/40">·</span>
              <strong className="text-primary">
                {sleeps === 1 ? "1 sleep" : `${sleeps} sleeps`} to go
              </strong>
            </>
          )}
        </p>
        <RegisterLink className="btn-gold cta-glow flex min-h-14 items-center justify-between gap-4 rounded-full px-6 md:shrink-0 md:justify-center md:px-8">
          <span className="font-poster text-xl uppercase tracking-wide">Register now</span>
          <span className="flex items-center gap-2 text-xs font-bold uppercase md:hidden">
            {EVENT.dateShort} · {EVENT.time} <ArrowUpRight size={20} className="cta-nudge" />
          </span>
          <ArrowUpRight size={20} className="cta-nudge hidden md:block" />
        </RegisterLink>
      </div>
    </div>
  );
}
