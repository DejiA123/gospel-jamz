import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { RegisterLink } from "@/components/site/RegisterCta";

const links = [
  { label: "The Night", href: "/#event" },
  { label: "Voices", href: "/#voices" },
  { label: "Venue", href: "/#venue" },
  { label: "Share", href: "/#share" },
  { label: "Who We Are", href: "/#about" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid || open
          ? "border-b border-white/10 bg-wine/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="/#top" className="flex min-w-0 items-baseline gap-1.5 leading-none">
          <span className="font-poster text-lg uppercase tracking-wide text-snow sm:text-2xl">
            TPH Creatives
          </span>
          <span className="font-script text-xl text-primary sm:text-3xl">Night</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-snow/80 transition-colors hover:bg-white/10 hover:text-snow"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <RegisterLink className="btn-gold cta-glow inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-transform hover:-translate-y-0.5 sm:gap-2 sm:px-6 sm:py-3 sm:text-xs sm:tracking-widest">
            Register now <ArrowUpRight size={15} className="hidden sm:block" />
          </RegisterLink>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="shrink-0 rounded-full p-2.5 text-snow hover:bg-white/10 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 px-5 pt-4 pb-7 lg:hidden">
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 font-poster text-2xl uppercase tracking-wide text-snow"
              >
                {l.label}
              </a>
            ))}
            <RegisterLink
              onClick={() => setOpen(false)}
              className="btn-gold mt-6 rounded-full px-6 py-4 text-center text-sm font-bold uppercase tracking-widest"
            >
              Register now
            </RegisterLink>
          </div>
        </div>
      )}
    </header>
  );
}
