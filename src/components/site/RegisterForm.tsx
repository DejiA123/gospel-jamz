import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { submitRegistration } from "@/lib/register.functions";
import { Loader2, Sparkles } from "lucide-react";
import { Star } from "@/components/festive/Decor";
import { AddToCalendar } from "@/components/festive/Flyer";
import { EVENT } from "@/lib/event";

const schema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z.string().trim().max(40).optional(),
  group_name: z.string().trim().max(120).optional(),
  heard_from: z.string().trim().max(120).optional(),
  notes: z.string().trim().max(1000).optional(),
});

export function RegisterForm() {
  const [loading, setLoading] = useState(false);
  const [doneName, setDoneName] = useState<string | null>(null);
  const register = useServerFn(submitRegistration);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      full_name: String(fd.get("full_name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      group_name: String(fd.get("group_name") ?? ""),
      heard_from: String(fd.get("heard_from") ?? ""),
      notes: String(fd.get("notes") ?? ""),
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }

    setLoading(true);
    try {
      await register({
        data: {
          full_name: parsed.data.full_name,
          email: parsed.data.email,
          phone: parsed.data.phone || null,
          group_name: parsed.data.group_name || null,
          heard_from: parsed.data.heard_from || null,
          notes: parsed.data.notes || null,
          days_attending: [EVENT.registrationLabel],
        },
      });
      setDoneName(parsed.data.full_name.split(" ")[0] ?? parsed.data.full_name);
      toast.success("You're on the list. Check your email!");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (doneName) {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-primary/50 bg-wine/60 p-8 text-center sm:p-12">
        {[12, 30, 70, 88].map((x, i) => (
          <Star
            key={x}
            className="animate-twinkle absolute w-4 text-primary"
            style={{ left: `${x}%`, top: `${i % 2 ? 18 : 70}%`, animationDelay: `${i * 0.4}s` }}
          />
        ))}
        <p className="font-script text-5xl text-snow script-glow sm:text-6xl">
          You&apos;re in, {doneName}!
        </p>
        <p className="mx-auto mt-6 max-w-md text-muted-foreground">
          YouYour seat at {EVENT.name} is saved.apos;re registered for {EVENT.name}. We&apos;ll see
          you on {EVENT.weekday} {EVENT.dateLabel} at {EVENT.time}, {EVENT.venue} ({EVENT.eircode}).
          A confirmation is on its way to your inbox.
        </p>
        <AddToCalendar className="mx-auto mt-8 max-w-xs" />
      </div>
    );
  }

  const field =
    "peer w-full rounded-2xl border border-white/15 bg-wine/50 px-5 pt-6 pb-2.5 text-[15px] text-snow placeholder-transparent transition-colors focus:border-primary focus:bg-wine/70 focus:outline-hidden";
  const label =
    "pointer-events-none absolute top-2 left-5 text-[10px] font-bold uppercase tracking-[0.18em] text-primary transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-medium peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-muted-foreground peer-focus:top-2 peer-focus:text-[10px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.18em] peer-focus:text-primary";

  const Field = ({
    name,
    text,
    type = "text",
    required = false,
    autoComplete,
  }: {
    name: string;
    text: string;
    type?: string;
    required?: boolean;
    autoComplete?: string;
  }) => (
    <label className="relative block">
      <input
        name={name}
        type={type}
        placeholder={text}
        className={field}
        required={required}
        autoComplete={autoComplete}
      />
      <span className={label}>{text}</span>
    </label>
  );

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {Field({ name: "full_name", text: "Full name", required: true, autoComplete: "name" })}
        {Field({
          name: "email",
          text: "Email address",
          type: "email",
          required: true,
          autoComplete: "email",
        })}
        {Field({ name: "phone", text: "Phone (optional)", type: "tel", autoComplete: "tel" })}
        {Field({ name: "group_name", text: "Church / group (optional)" })}
      </div>
      {Field({ name: "heard_from", text: "How did you hear about the night?" })}
      <label className="relative block">
        <textarea
          name="notes"
          rows={3}
          placeholder="Bringing friends? Anything we should know?"
          className={`${field} resize-none`}
        />
        <span className={label}>Bringing friends? Anything we should know?</span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold cta-glow group mt-2 inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full px-10 font-poster text-xl uppercase tracking-wide transition-transform hover:-translate-y-0.5 disabled:opacity-70"
      >
        {loading ? (
          <Loader2 className="animate-spin" size={20} />
        ) : (
          <Sparkles size={20} className="transition-transform group-hover:rotate-12" />
        )}
        Register now
      </button>
      <p className="text-center text-xs text-muted-foreground">
        {EVENT.weekday} {EVENT.dateLabel} · {EVENT.time} · {EVENT.venue}, {EVENT.eircode}
      </p>
    </form>
  );
}
