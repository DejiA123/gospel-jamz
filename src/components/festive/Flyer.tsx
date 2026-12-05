import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  CalendarPlus,
  Check,
  Copy,
  Download,
  Expand,
  Instagram,
  MessageCircle,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { EVENT, GOOGLE_CALENDAR, SHARE_TEXT, icsFile } from "@/lib/event";

const FLYER_ALT = `${EVENT.name} flyer: ${EVENT.time}, ${EVENT.dateLabel}, ${EVENT.eircode}. ${EVENT.tagline}.`;

// The flyer in a gilded frame that tilts towards the pointer and opens full size.
export function FlyerCard({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(px - 0.5) * 14}deg`);
    el.style.setProperty("--rx", `${(0.5 - py) * 14}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <>
      <div className={`relative [perspective:1400px] ${className}`}>
        <div
          aria-hidden="true"
          className="animate-glow-pulse absolute -inset-8 rounded-[3rem] bg-[radial-gradient(closest-side,oklch(0.65_0.24_25/80%),oklch(0.85_0.15_85/30%),transparent)] blur-2xl"
        />
        <button
          ref={ref}
          type="button"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onClick={() => setOpen(true)}
          aria-label="View the full flyer"
          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[1.75rem] p-[3px] transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d]"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.95 0.09 90), oklch(0.72 0.14 75) 30%, oklch(0.96 0.07 92) 55%, oklch(0.7 0.13 72) 80%, oklch(0.93 0.1 88))",
            boxShadow: "0 40px 90px -30px oklch(0.08 0.05 20 / 90%), 0 0 0 1px oklch(1 0 0 / 10%)",
          }}
        >
          <img
            src={EVENT.flyer}
            alt={FLYER_ALT}
            width={1254}
            height={1254}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="block aspect-square w-full rounded-[1.6rem] object-cover"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] rounded-[1.6rem] opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(circle at var(--mx,50%) var(--my,50%), oklch(1 0 0 / 75%), transparent 45%)",
            }}
          />
          <span className="glass absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-snow opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:flex">
            <Expand size={13} /> View flyer
          </span>
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[min(92vw,820px,calc(100svh-7rem))] gap-0 overflow-hidden rounded-3xl border-primary/40 bg-wine p-0 sm:rounded-3xl">
          <DialogTitle className="sr-only">{EVENT.name} flyer</DialogTitle>
          <img src={EVENT.flyer} alt={FLYER_ALT} className="block w-full" />
          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <p className="font-script text-2xl text-snow">See you there!</p>
            <a
              href={EVENT.flyer}
              download="TPH-Creatives-Night-flyer.jpg"
              className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
            >
              <Download size={15} /> Save flyer
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function AddToCalendar({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="glass inline-flex min-h-14 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-5 text-xs font-bold uppercase tracking-widest text-snow sm:text-sm transition-colors hover:border-primary/60 hover:text-primary"
      >
        <CalendarPlus size={18} /> Add to calendar
      </button>
      {open && (
        <div className="glass absolute top-full left-0 z-20 mt-2 w-full min-w-56 overflow-hidden rounded-2xl p-1.5 shadow-2xl">
          <a
            href={GOOGLE_CALENDAR}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-snow hover:bg-white/10"
          >
            Google Calendar
          </a>
          <a
            href={icsFile()}
            download="TPH-Creatives-Night.ics"
            onClick={() => setOpen(false)}
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-snow hover:bg-white/10"
          >
            Apple / Outlook (.ics)
          </a>
        </div>
      )}
    </div>
  );
}

export function ShareActions() {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.origin), []);

  const share = async () => {
    const link = window.location.origin;
    if (navigator.share) {
      try {
        await navigator.share({ title: EVENT.name, text: SHARE_TEXT, url: link });
      } catch {
        /* closed the share sheet */
      }
      return;
    }
    await copy();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${SHARE_TEXT} ${window.location.origin}`);
      setCopied(true);
      toast.success("Invite copied. Paste it anywhere!");
      setTimeout(() => setCopied(false), 2400);
    } catch {
      toast.error("Couldn't copy. Long-press the link instead.");
    }
  };

  const item =
    "glass group flex items-center gap-4 rounded-2xl px-5 py-4 text-left text-snow transition-all duration-300 hover:-translate-y-1 hover:border-primary/60";
  const icon =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground";

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button type="button" onClick={share} className={item}>
        <span className={icon}>
          <Share2 size={19} />
        </span>
        <span>
          <span className="block font-bold">Share the night</span>
          <span className="text-xs text-muted-foreground">Send it to your group chat</span>
        </span>
      </button>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={item}
      >
        <span className={icon}>
          <MessageCircle size={19} />
        </span>
        <span>
          <span className="block font-bold">WhatsApp</span>
          <span className="text-xs text-muted-foreground">Invite your people</span>
        </span>
      </a>
      <a href={EVENT.flyer} download="TPH-Creatives-Night-flyer.jpg" className={item}>
        <span className={icon}>
          <Download size={19} />
        </span>
        <span>
          <span className="block font-bold">Save the flyer</span>
          <span className="text-xs text-muted-foreground">Post it on your story</span>
        </span>
      </a>
      <button type="button" onClick={copy} className={item}>
        <span className={icon}>{copied ? <Check size={19} /> : <Copy size={19} />}</span>
        <span>
          <span className="block font-bold">{copied ? "Copied!" : "Copy invite"}</span>
          <span className="text-xs text-muted-foreground">Text with all the details</span>
        </span>
      </button>
      <a
        href={EVENT.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} sm:col-span-2`}
      >
        <span className={icon}>
          <Instagram size={19} />
        </span>
        <span>
          <span className="block font-bold">Follow @tphcreatives</span>
          <span className="text-xs text-muted-foreground">
            Behind the scenes, rehearsals and the night itself
          </span>
        </span>
      </a>
    </div>
  );
}
